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
│  OpenAI client, Polygon/Shape Engine,  │
│  GLTF exporter, Floor plan parser      │
├─────────────────────────────────────────┤
│           Data Layer                    │
│  Supabase PostgreSQL (Native SQL)       │
│  OpenAI API, File storage               │
└─────────────────────────────────────────┘
```

## Authentication Flow
1. User clicks "Sign in with Google"
2. NextAuth v5 handles OAuth flow
3. User record mapped/upserted to Supabase Auth -> `profiles` table
4. Session cookie set; custom middleware protects /editor and /design
5. `auth()` function checks session payload

## AI Generation Pipeline
1. User uploads floor plan image
2. GPT-4o Vision analyzes layout mapping true polygons (irregular boundaries), doors, and windows
3. User selects design style + customizations
4. GPT Image 1 generates highly detailed interior design walk-through images
5. Results saved to `designs` Supabase table

## 2D & 3D Polygon Editing Pipeline
1. `useEditorStore` receives n-gon shapes and boundary nodes.
2. Users can dynamically add new polygon vertices (mid-points), insert doors (which snap to specific wall indices), and windows.
3. 2D boundaries are ingested by `PolygonWall` in `<Room />` (React Three Fiber) to cut dynamic gaps for hardware.

## Key Dependencies
| Package | Version | Purpose |
|:---|:---|:---|
| next | 16.x | Framework |
| next-auth | 5.x (beta) | Authentication |
| @supabase/supabase-js | 2.x | Database connection |
| zustand | 5.x | State management |
| openai | latest | AI image generation |
| konva + react-konva | latest | 2D canvas editor |
| three + @react-three/fiber | latest | 3D rendering |
| @react-three/xr | latest | WebXR/VR support |
