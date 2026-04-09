# CLAUDE.md — Core Memory

## Project: Interior Design AI Platform
An AI-powered interior design platform inspired by Planner 5D. Users upload floor plans, generate AI interior designs in various styles, customize layouts, view 3D renderings, and export for VR headsets.

## Tech Stack
- **Framework**: Next.js 16 (App Router, `src/` directory)
- **Auth**: NextAuth v5 (Auth.js) + Google SSO
- **Database**: Prisma v5 ORM + Supabase PostgreSQL
- **2D Editor**: Konva.js + react-konva
- **3D Viewer**: React Three Fiber + @react-three/drei
- **VR**: @react-three/xr + GLTFExporter (Meta Quest compatible)
- **AI**: OpenAI API (GPT Image 1 for generation, GPT-4o for analysis)
- **State**: Zustand
- **Styling**: Vanilla CSS (CSS Modules), dark theme
- **Fonts**: Inter (body) + Outfit (headings) via Google Fonts

## Key Decisions
- Freemium model: 1 free design, then paid upgrade
- 3D exports as GLTF/GLB for Quest VR headset viewing
- Supabase for managed PostgreSQL (free tier: 500MB, 50k MAU)
- Vercel deployment target
- JavaScript (not TypeScript) for simplicity

## File Conventions
- Components: PascalCase (`FloorPlanUpload.js`)
- Hooks: camelCase with `use` prefix (`useAIDesign.js`)
- Stores: camelCase with `use` prefix (`useEditorStore.js`)
- CSS: Modules (`Component.module.css`)
- API routes: `src/app/api/<resource>/route.js`

## Architecture
- Server Components default, `'use client'` only when needed
- Zustand for cross-component state (editor, design, viewer)
- API routes proxy AI calls (never expose keys client-side)
- Prisma singleton in `src/lib/prisma.js`

## Important Paths
- Auth config: `src/auth.js`
- Prisma schema: `prisma/schema.prisma`
- Design tokens: `src/app/globals.css`
- API routes: `src/app/api/`
