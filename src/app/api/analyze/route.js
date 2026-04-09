import { auth } from '@/auth';
import { analyzeFloorPlan } from '@/lib/openai';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const { image, dimensions } = body;

    if (!image) {
      return Response.json({ error: 'Image is required' }, { status: 400 });
    }

    // Extract base64 data (remove data URL prefix)
    const base64 = image.replace(/^data:image\/\w+;base64,/, '');

    const result = await analyzeFloorPlan(base64, dimensions);

    // Log activity
    await supabaseAdmin
      .from('activities')
      .insert({
        action: 'analyze',
        metadata: { roomCount: result.rooms?.length || 0 },
        user_id: session.user.id,
      });

    return Response.json({ data: result });
  } catch (err) {
    console.error('Analyze error:', err);
    return Response.json({ error: 'Failed to analyze floor plan' }, { status: 500 });
  }
}
