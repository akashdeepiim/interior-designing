import { auth } from '@/auth';
import { generateWalkthroughImages } from '@/lib/openai';
import { DESIGN_STYLES } from '@/lib/constants';

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const { styleId, roomTypes } = body;

    const style = DESIGN_STYLES.find((s) => s.id === styleId);
    if (!style) {
      return Response.json({ error: 'Invalid design style' }, { status: 400 });
    }

    if (!roomTypes || roomTypes.length === 0) {
      return Response.json({ error: 'At least one room type is required' }, { status: 400 });
    }

    // Limit to 4 rooms per request
    const limitedRooms = roomTypes.slice(0, 4);
    const images = await generateWalkthroughImages(style.name, limitedRooms);

    return Response.json({ data: images });
  } catch (err) {
    console.error('Walkthrough error:', err);
    return Response.json({ error: 'Failed to generate walkthrough images' }, { status: 500 });
  }
}
