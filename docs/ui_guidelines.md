# UI Guidelines — Frontend Patterns

## Design Philosophy
- **Dark-first**: Rich dark theme with luminous accents
- **Glassmorphism**: Frosted glass panels for depth
- **Micro-animations**: Subtle motion for premium feel
- **Generous spacing**: Content breathes, never cramped

## Color Palette
```css
/* Primary */
--primary: #7c3aed;        /* Violet */
--primary-light: #a78bfa;
--primary-dark: #5b21b6;

/* Background */
--bg-primary: #0a0a0f;     /* Near black */
--bg-secondary: #13131a;
--bg-tertiary: #1a1a25;
--bg-glass: rgba(255, 255, 255, 0.05);

/* Text */
--text-primary: #f1f1f3;
--text-secondary: #9ca3af;
--text-muted: #6b7280;

/* Accents */
--accent-cyan: #06b6d4;
--accent-amber: #f59e0b;
--accent-rose: #f43f5e;
--accent-emerald: #10b981;

/* Borders */
--border-subtle: rgba(255, 255, 255, 0.08);
--border-glass: rgba(255, 255, 255, 0.12);
```

## Typography
- **Headings**: Outfit (600-700 weight)
- **Body**: Inter (400-500 weight)
- **Code/mono**: system monospace

| Element | Size | Weight | Font |
|:---|:---|:---|:---|
| h1 | 3rem | 700 | Outfit |
| h2 | 2rem | 600 | Outfit |
| h3 | 1.5rem | 600 | Outfit |
| body | 1rem | 400 | Inter |
| small | 0.875rem | 400 | Inter |
| caption | 0.75rem | 500 | Inter |

## Spacing Scale
```
--space-1: 0.25rem (4px)
--space-2: 0.5rem  (8px)
--space-3: 0.75rem (12px)
--space-4: 1rem    (16px)
--space-5: 1.5rem  (24px)
--space-6: 2rem    (32px)
--space-8: 3rem    (48px)
--space-10: 4rem   (64px)
--space-12: 6rem   (96px)
```

## Border Radius
```
--radius-sm: 0.375rem (6px)
--radius-md: 0.75rem  (12px)
--radius-lg: 1rem     (16px)
--radius-xl: 1.5rem   (24px)
--radius-full: 9999px
```

## Glassmorphism Recipe
```css
.glass {
  background: var(--bg-glass);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-lg);
}
```

## Animations
- **Duration**: 200ms (micro), 400ms (standard), 600ms (dramatic)
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` for most transitions
- **Hover**: Scale 1.02-1.05, brightness shift
- **Page transitions**: Fade + subtle upward slide

## Component Patterns
- Cards: Glass background, subtle border, hover glow
- Buttons: Gradient primary, ghost secondary, icon-only tertiary
- Inputs: Dark bg, subtle border, focus ring in primary color
- Modals: Centered, glass backdrop blur, scale-in animation

## Responsive Breakpoints
```
--mobile: 640px
--tablet: 768px
--desktop: 1024px
--wide: 1280px
```
