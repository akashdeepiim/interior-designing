# AGENTS.md — Universal Rules

## Code Quality
1. **Minimal code** — No unnecessary abstractions. Every line must serve a purpose.
2. **No placeholder content** — Use real data, real images, real functionality.
3. **DRY** — Extract repeated logic into shared utilities or components.
4. **Error handling** — All API calls must have try/catch with user-friendly messages.

## Component Rules
1. Server Components by default. Add `'use client'` only when using hooks, event handlers, or browser APIs.
2. One component per file. Keep files under 200 lines.
3. Props destructured in function signature.
4. CSS Modules for styling — no inline styles except dynamic values.

## State Management
1. Zustand stores in `src/store/` — one store per feature area.
2. Never call `setState` inside render or animation loops.
3. Use selectors to minimize re-renders.

## API Routes
1. Always validate request body.
2. Check auth session before processing.
3. Check usage limits before AI generation.
4. Return consistent JSON: `{ data, error }`.

## Security
1. Never expose API keys client-side.
2. All AI calls go through server API routes.
3. Validate file uploads (type, size).
4. Use NextAuth middleware for route protection.

## Git
1. Meaningful commit messages: `feat:`, `fix:`, `docs:`, `refactor:`.
2. Don't commit `.env.local`, `node_modules/`, `.next/`.

## Documentation
1. Update `CLAUDE.md` when architecture decisions change.
2. Update `docs/` files when conventions evolve.
3. JSDoc for exported utilities and hooks.
