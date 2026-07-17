# Vision Frontend

Next.js frontend for the Vision AI experience.

## Development

Use Node.js `^18.18.0 || ^19.8.0 || >=20.0.0`, matching the Next.js runtime requirement in this project.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## CSS Workflow

Global CSS, Tailwind imports, theme tokens, and base styles live in `app/globals.css`. Component styles are primarily Tailwind utility classes in the relevant React components.

## CSS Update Requirements

- Keep global Tailwind imports, shared design tokens, dark-mode tokens, and base element styles in `app/globals.css`.
- Add page- or component-specific styling as Tailwind utilities in the owning `.tsx` file unless the style must be reused across routes.
- When changing theme colors, spacing, radii, or semantic tokens, update both `:root` and `.dark` values in `app/globals.css` so light and dark variants remain defined.
- Preserve the existing import order in `app/globals.css`: Tailwind first, animation utilities second, third-party package CSS after that.
- Verify CSS changes with `npm run check` before review.

Before opening a pull request for CSS changes, run:

```bash
npm run check
```

For faster iteration, use the individual checks:

```bash
npm run lint
npm run typecheck
npm run build
```
