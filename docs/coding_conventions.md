# Coding Conventions — Style Guide

## JavaScript
- ES Modules (`import/export`)
- `const` by default, `let` when reassignment needed, never `var`
- Arrow functions for callbacks, declarations for components
- Optional chaining (`?.`) and nullish coalescing (`??`) preferred
- Async/await over `.then()` chains

## Component Patterns
```javascript
// Client component with props
'use client';
import styles from './Component.module.css';

export default function ComponentName({ prop1, prop2 }) {
  return <div className={styles.wrapper}>{/* content */}</div>;
}
```

```javascript
// Server component (default)
import { auth } from '@/auth';

export default async function PageName() {
  const session = await auth();
  return <main>{/* content */}</main>;
}
```

## Naming
| Type | Convention | Example |
|:---|:---|:---|
| Components | PascalCase | `FloorPlanUpload.js` |
| Hooks | camelCase + `use` | `useAIDesign.js` |
| Stores | camelCase + `use` | `useEditorStore.js` |
| Utils/libs | camelCase | `floorPlanParser.js` |
| CSS Modules | PascalCase match | `Editor.module.css` |
| API routes | lowercase | `api/generate/route.js` |
| Constants | UPPER_SNAKE_CASE | `MAX_FILE_SIZE` |

## CSS Modules
- Class names: camelCase (`.floorPlanCanvas`)
- CSS custom properties in `globals.css` for design tokens
- No `!important` unless overriding third-party
- Mobile-first responsive design

## Imports Order
1. React/Next.js
2. Third-party packages
3. Internal components
4. Internal utilities/hooks/stores
5. Styles

## Error Handling
```javascript
try {
  const result = await apiCall();
  return { data: result, error: null };
} catch (err) {
  console.error('Context:', err);
  return { data: null, error: err.message };
}
```

## API Response Format
```javascript
// Success
return Response.json({ data: result });

// Error
return Response.json({ error: 'Message' }, { status: 400 });
```
