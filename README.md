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

Before opening a pull request for CSS changes, run:

```bash
npm run check
```

For faster iteration, use the individual checks:

```bash
npm run lint
npm run typecheck
npm run test:visual
npm run build
```

## Visual Regression Baseline

The visual regression check snapshots the global CSS tokens and Tailwind class
surfaces that define the landing and dashboard routes. When an intentional CSS
or UI styling change is made, review the app locally and refresh the baseline:

```bash
npm run test:visual:update
```
