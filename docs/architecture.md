# Architecture — System Design

## Overview
A Next.js 15 application using the App Router pattern. Server-first architecture with client islands for interactive features (2D canvas, 3D viewer).

## Data Flow
```
User → Landing Page → Sign In (Google SSO)
  → Dashboard (view projects)
  → Editor (upload/edit floor plan)
  → Design (AI generation + customization)
  → Viewer (3D visualization + VR export)
```

## Layer Architecture
```
┌─────────────────────────────────────────┐
│           Presentation Layer            │
│  Pages, Components, CSS Modules         │
├─────────────────────────────────────────┤
│           State Layer (Zustand)         │
│  useEditorStore, useDesignStore,        │
│  useViewerStore                         │
├─────────────────────────────────────────┤
│           API Layer (Route Handlers)    │
│  /api/generate, /api/analyze,           │
│  /api/export, /api/auth                 │
├─────────────────────────────────────────┤
│           Service Layer                 │
│  OpenAI client, Prisma ORM,            │
│  GLTF exporter, Floor plan parser      │
├─────────────────────────────────────────┤
│           Data Layer                    │
│  Supabase PostgreSQL (Prisma)           │
│  OpenAI API, File storage               │
└─────────────────────────────────────────┘
```

## Authentication Flow
1. User clicks "Sign in with Google"
2. NextAuth v5 handles OAuth flow
3. User record created/updated in Prisma DB
4. Session cookie set; middleware protects routes
5. `auth()` function checks session in server components

## AI Generation Pipeline
1. User uploads floor plan image
2. GPT-4o Vision analyzes layout (rooms, dimensions)
3. User selects design style + customizations
4. GPT Image 1 generates interior design images
5. Results cached in Design table

## Freemium Logic
- `User.designsUsed` tracked in DB
- FREE plan: 1 design generation
- PRO: unlimited designs + VR export
- Check limit in `/api/generate` before processing

## 3D Pipeline
1. 2D room data (from editor store) → `roomTo3D.js`
2. Three.js geometries for walls, floor, ceiling
3. Procedural furniture placement
4. GLTFExporter for VR-ready export (GLB format)

## Key Dependencies
| Package | Version | Purpose |
|:---|:---|:---|
| next | 15.x | Framework |
| next-auth | 5.x (beta) | Authentication |
| @prisma/client | 5.x | Database ORM |
| zustand | 5.x | State management |
| openai | latest | AI image generation |
| konva + react-konva | latest | 2D canvas editor |
| three + @react-three/fiber | latest | 3D rendering |
| @react-three/xr | latest | WebXR/VR support |
