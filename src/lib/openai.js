import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Generate an interior design image using OpenAI
 */
export async function generateDesignImage(prompt, size = '1024x1024') {
  const response = await openai.images.generate({
    model: 'gpt-image-1',
    prompt,
    n: 1,
    size,
    quality: 'medium',
  });

  const b64 = response.data[0].b64_json;
  if (b64) return { url: `data:image/png;base64,${b64}` };
  return { url: response.data[0].url };
}

/**
 * Generate multiple room walkthrough images
 */
export async function generateWalkthroughImages(style, roomTypes) {
  const results = await Promise.all(
    roomTypes.slice(0, 4).map(async (room) => {
      try {
        const prompt = `Professional interior design photograph of a ${room.replace(/-/g, ' ')}, ${style} style, photorealistic, warm lighting, 8k, architectural digest, wide angle`;
        const res = await generateDesignImage(prompt, '1536x1024');
        return { room, url: res.url };
      } catch (err) {
        console.error(`Failed to generate ${room}:`, err.message);
        return null;
      }
    })
  );
  return results.filter(Boolean);
}

/**
 * Analyze a floor plan image using GPT-4o Vision
 * Returns polygon-based room shapes with doors and windows
 */
export async function analyzeFloorPlan(imageBase64, imageDimensions = { width: 800, height: 600 }) {
  const canvasW = imageDimensions.width || 800;
  const canvasH = imageDimensions.height || 600;

  const response = await openai.responses.create({
    model: 'gpt-4o',
    input: [
      {
        role: 'system',
        content: `You are an expert architectural floor plan analyzer. You visually analyze floor plan images with extreme precision.

## YOUR APPROACH
1. First, identify the FLOOR PLAN BOUNDARY — the outer walls of the apartment/house, ignoring title blocks, legends, site maps
2. Then trace EVERY room shape by following the wall lines precisely
3. Rooms are NOT always rectangles — many rooms are L-shaped, T-shaped, or irregular. Trace the ACTUAL wall outline.

## ROOM SHAPE RULES
- Each room is defined by a POLYGON — an array of [x%, y%] vertices tracing the room outline clockwise
- Coordinates are PERCENTAGES (0-100) relative to the floor plan boundary
- For rectangular rooms: 4 vertices (top-left, top-right, bottom-right, bottom-left)
- For L-shaped rooms: 6 vertices tracing the L outline
- For other irregular shapes: as many vertices as needed to trace the walls
- Vertices should follow walls PRECISELY — don't approximate an L-shape as a rectangle!

## MERGED / OPEN SPACES
- If a living room and dining room share an open space with no wall between them, they can be:
  - One large room with an L-shape or rectangle, labeled "Living + Dining"
  - OR two separate rooms if there IS a partial wall or column separating them
- Open kitchens connected to dining/living should reflect the actual wall layout

## DOORS
- Each door belongs to a specific room
- Position: percentage along the wall where the door is (0-100, along the wall segment)
- wallIndex: which wall segment of the polygon (0 = first edge, 1 = second edge, etc.)
- An edge goes from vertex[wallIndex] to vertex[(wallIndex+1) % numVertices]

## WINDOWS
- Same format as doors — along which wall segment, at what position
- Windows are typically on exterior walls (the outermost walls of the floor plan)

## ROOM TYPES TO IDENTIFY
living-room, bedroom, kitchen, bathroom, dining-room, hallway, foyer, balcony, utility, study, pooja, servant, wash, closet, terrace, passage

## OUTPUT FORMAT
{
  "planBounds": {
    "left": <% from image left edge>,
    "top": <% from image top edge>,
    "width": <% of image width>,
    "height": <% of image height>
  },
  "rooms": [
    {
      "id": 1,
      "type": "living-room",
      "label": "Living + Dining",
      "points": [[10, 5], [60, 5], [60, 35], [40, 35], [40, 50], [10, 50]],
      "doors": [
        {"wallIndex": 2, "position": 50, "width": 8}
      ],
      "windows": [
        {"wallIndex": 0, "position": 30, "width": 15}
      ]
    },
    {
      "id": 2,
      "type": "bedroom",
      "label": "Master Bedroom",
      "points": [[60, 5], [90, 5], [90, 40], [60, 40]],
      "doors": [{"wallIndex": 3, "position": 60, "width": 8}],
      "windows": [{"wallIndex": 1, "position": 50, "width": 12}]
    }
  ]
}

## CRITICAL
1. Trace actual wall shapes — DO NOT force everything into rectangles
2. L-shaped rooms MUST be 6-point polygons, not overlapping rectangles
3. Every space must be accounted for — no gaps between rooms
4. Adjacent rooms should share wall edges (vertices should align)
5. Identify 10-20 spaces for a typical apartment
6. ALL doors and windows must be marked
7. Return ONLY valid JSON, no markdown, no text.`,
      },
      {
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: `Analyze this floor plan image (${canvasW}x${canvasH}px). The floor plan shows an apartment layout. Trace each room's EXACT wall outline as a polygon — do NOT use rectangles for L-shaped or irregular rooms. Identify ALL doors and windows. Mark merged/open spaces correctly. Be extremely precise with the wall positions.`,
          },
          {
            type: 'input_image',
            image_url: `data:image/png;base64,${imageBase64}`,
            detail: 'high',
          },
        ],
      },
    ],
    text: { format: { type: 'json_object' } },
  });

  const content = response.output_text;

  try {
    const parsed = JSON.parse(content);
    return convertToPixels(parsed, canvasW, canvasH);
  } catch {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return convertToPixels(JSON.parse(jsonMatch[0]), canvasW, canvasH);
      } catch {}
    }
    return { rooms: [], walls: [], doors: [], windows: [], raw: content };
  }
}

/**
 * Convert percentage-based polygon rooms to pixel coordinates
 */
function convertToPixels(data, imageW, imageH) {
  const b = data.planBounds || { left: 5, top: 5, width: 90, height: 85 };
  const planX = (b.left / 100) * imageW;
  const planY = (b.top / 100) * imageH;
  const planW = (b.width / 100) * imageW;
  const planH = (b.height / 100) * imageH;

  const rooms = (data.rooms || []).map((room, i) => {
    // Convert polygon points from percentages to pixels
    const points = (room.points || []).map(([px, py]) => ({
      x: Math.round(planX + (px / 100) * planW),
      y: Math.round(planY + (py / 100) * planH),
    }));

    // Calculate bounding box for backwards compatibility
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const minX = Math.min(...xs);
    const minY = Math.min(...ys);
    const maxX = Math.max(...xs);
    const maxY = Math.max(...ys);

    // Convert doors positions to pixel coords along their wall segments
    const doors = (room.doors || []).map((door) => {
      const wi = door.wallIndex || 0;
      const p1 = points[wi % points.length];
      const p2 = points[(wi + 1) % points.length];
      const t = (door.position || 50) / 100;
      return {
        x: Math.round(p1.x + (p2.x - p1.x) * t),
        y: Math.round(p1.y + (p2.y - p1.y) * t),
        width: Math.round(((door.width || 8) / 100) * Math.max(planW, planH) * 0.3),
        wallIndex: wi,
      };
    });

    const windows = (room.windows || []).map((win) => {
      const wi = win.wallIndex || 0;
      const p1 = points[wi % points.length];
      const p2 = points[(wi + 1) % points.length];
      const t = (win.position || 50) / 100;
      return {
        x: Math.round(p1.x + (p2.x - p1.x) * t),
        y: Math.round(p1.y + (p2.y - p1.y) * t),
        width: Math.round(((win.width || 12) / 100) * Math.max(planW, planH) * 0.3),
        wallIndex: wi,
      };
    });

    return {
      id: room.id || i + 1,
      type: room.type || 'room',
      label: room.label || `Room ${i + 1}`,
      points,
      // Bounding box for backwards compat (3D, sidebar)
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY,
      doors,
      windows,
    };
  });

  return { rooms };
}

export default openai;
