import { auth } from '@/auth';
import { generateDesignImage } from '@/lib/openai';
import { DESIGN_STYLES, LIGHTING_MOODS, DENSITY_OPTIONS, FREE_DESIGN_LIMIT } from '@/lib/constants';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: 'Authentication required' }, { status: 401 });
    }

    // Check usage limits
    const { data: user } = await supabaseAdmin
      .from('profiles')
      .select('plan, designs_used')
      .eq('id', session.user.id)
      .single();

    if (user?.plan === 'FREE' && user.designs_used >= FREE_DESIGN_LIMIT) {
      return Response.json({ error: 'Free design limit reached. Please upgrade.', code: 'LIMIT_REACHED' }, { status: 403 });
    }

    const body = await request.json();
    const { styleId, lighting, density, materials, customPrompt, projectId } = body;

    const style = DESIGN_STYLES.find((s) => s.id === styleId);
    if (!style) {
      return Response.json({ error: 'Invalid design style' }, { status: 400 });
    }

    // Build prompt
    const lightingMood = LIGHTING_MOODS.find((m) => m.id === lighting);
    const densityOpt = DENSITY_OPTIONS.find((d) => d.id === density);

    const prompt = [
      `Professional interior design photograph of a room,`,
      style.prompt,
      lightingMood ? lightingMood.prompt : '',
      densityOpt?.id === 'minimal' ? 'minimal furniture, spacious feel' : '',
      densityOpt?.id === 'cozy' ? 'well-furnished, cozy atmosphere, many decorative elements' : '',
      materials?.length ? `featuring ${materials.join(', ')} materials` : '',
      customPrompt || '',
      'photorealistic, professional interior photography, high quality, 8k resolution, architectural digest style',
    ].filter(Boolean).join(', ');

    // Generate image
    const result = await generateDesignImage(prompt);

    // Ensure project exists
    let finalProjectId = projectId;
    if (!finalProjectId) {
      const { data: project } = await supabaseAdmin
        .from('projects')
        .insert({ name: `${style.name} Design`, user_id: session.user.id })
        .select('id')
        .single();
      finalProjectId = project.id;
    }

    // Save design
    const { data: design } = await supabaseAdmin
      .from('designs')
      .insert({
        style: style.name,
        image_url: result.url,
        settings: { styleId, lighting, density, materials, customPrompt },
        project_id: finalProjectId,
      })
      .select('id, created_at')
      .single();

    // Increment usage
    await supabaseAdmin
      .from('profiles')
      .update({ designs_used: (user?.designs_used || 0) + 1 })
      .eq('id', session.user.id);

    // Log activity
    await supabaseAdmin
      .from('activities')
      .insert({
        action: 'generate',
        metadata: { styleId, designId: design.id },
        user_id: session.user.id,
      });

    return Response.json({ data: { id: design.id, imageUrl: result.url, style: style.name, createdAt: design.created_at } });
  } catch (err) {
    console.error('Generate error:', err);
    return Response.json({ error: 'Failed to generate design' }, { status: 500 });
  }
}
