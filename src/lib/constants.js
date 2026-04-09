/** Design style definitions with prompt templates */
export const DESIGN_STYLES = [
  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    description: 'Clean lines, neutral palette, functional elegance',
    colors: ['#f5f5f5', '#2d2d2d', '#e0e0e0'],
    prompt: 'modern minimalist interior design, clean lines, neutral colors, open spaces, natural light, simple furniture, white walls, wooden accents',
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Light woods, soft textiles, cozy hygge aesthetic',
    colors: ['#faf9f6', '#d4c5a9', '#8b7e6a'],
    prompt: 'scandinavian interior design, light wood floors, white walls, soft textiles, hygge atmosphere, natural materials, minimalist furniture, warm lighting',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Exposed brick, metal accents, raw urban character',
    colors: ['#3d3d3d', '#8b4513', '#708090'],
    prompt: 'industrial interior design, exposed brick walls, metal pipes, concrete floors, Edison bulbs, reclaimed wood, factory-style windows, raw materials',
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    description: 'Eclectic patterns, rich textures, vibrant personality',
    colors: ['#c2185b', '#ff8f00', '#00897b'],
    prompt: 'bohemian interior design, colorful textiles, macrame, plants, layered rugs, eclectic furniture, warm earthy tones, artistic decor',
  },
  {
    id: 'mid-century-modern',
    name: 'Mid-Century Modern',
    description: 'Organic curves, retro charm, timeless sophistication',
    colors: ['#f4a460', '#2f4f4f', '#daa520'],
    prompt: 'mid-century modern interior design, organic shapes, teak furniture, bold geometric patterns, statement lighting, retro color palette, clean silhouettes',
  },
  {
    id: 'japanese-zen',
    name: 'Japanese Zen',
    description: 'Wabi-sabi simplicity, natural harmony, mindful spaces',
    colors: ['#f5f0e8', '#7a6c5d', '#4a5d23'],
    prompt: 'japanese zen interior design, tatami mats, shoji screens, natural wood, minimalist, bamboo accents, stone elements, serene atmosphere, wabi-sabi',
  },
  {
    id: 'art-deco',
    name: 'Art Deco',
    description: 'Bold geometry, luxurious materials, glamorous opulence',
    colors: ['#1a1a2e', '#c9a96e', '#16213e'],
    prompt: 'art deco interior design, geometric patterns, gold accents, velvet furniture, marble floors, dramatic lighting, luxurious materials, 1920s glamour',
  },
  {
    id: 'rustic-farmhouse',
    name: 'Rustic Farmhouse',
    description: 'Weathered wood, vintage charm, country warmth',
    colors: ['#f5f5dc', '#8b6914', '#2e4a2e'],
    prompt: 'rustic farmhouse interior design, reclaimed wood beams, vintage furniture, mason jars, farmhouse sink, shiplap walls, warm cozy atmosphere, country style',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    description: 'Current trends, sophisticated palette, curated comfort',
    colors: ['#36454f', '#c0c0c0', '#708090'],
    prompt: 'contemporary interior design, current design trends, sophisticated color palette, mixed materials, statement artwork, comfortable yet stylish furniture',
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    description: 'Terracotta warmth, arched details, coastal elegance',
    colors: ['#cc5500', '#f0e68c', '#1e90ff'],
    prompt: 'mediterranean interior design, terracotta tiles, arched doorways, wrought iron details, blue accents, warm earth tones, olive wood, coastal views',
  },
];

/** Room types for floor plan analysis */
export const ROOM_TYPES = [
  'living-room', 'bedroom', 'kitchen', 'bathroom',
  'dining-room', 'office', 'hallway', 'balcony',
];

/** Max file size for uploads (10MB) */
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

/** Accepted image formats */
export const ACCEPTED_FORMATS = ['image/png', 'image/jpeg', 'image/webp'];

/** Free plan design limit */
export const FREE_DESIGN_LIMIT = 1;

/** Furniture density options */
export const DENSITY_OPTIONS = [
  { id: 'minimal', label: 'Minimal', value: 0.3 },
  { id: 'balanced', label: 'Balanced', value: 0.6 },
  { id: 'cozy', label: 'Cozy', value: 0.9 },
];

/** Lighting mood options */
export const LIGHTING_MOODS = [
  { id: 'natural', label: 'Natural Light', prompt: 'bright natural sunlight streaming through windows' },
  { id: 'warm', label: 'Warm & Cozy', prompt: 'warm ambient lighting, table lamps, golden hour glow' },
  { id: 'dramatic', label: 'Dramatic', prompt: 'dramatic lighting, strong shadows, accent spotlights' },
  { id: 'soft', label: 'Soft & Diffused', prompt: 'soft diffused lighting, gentle shadows, even illumination' },
];

/** Material preference options */
export const MATERIAL_PREFS = [
  { id: 'wood', label: 'Natural Wood' },
  { id: 'marble', label: 'Marble & Stone' },
  { id: 'metal', label: 'Metal & Glass' },
  { id: 'fabric', label: 'Rich Textiles' },
  { id: 'mixed', label: 'Mixed Materials' },
];
