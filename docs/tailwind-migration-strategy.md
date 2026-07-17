# Tailwind Migration Strategy and Scope

This project already runs Tailwind CSS v4 through the CSS-first workflow:

- Tailwind is imported from `app/globals.css`.
- PostCSS uses `@tailwindcss/postcss`.
- Theme tokens are declared with `@theme inline` and CSS variables.
- shadcn-style component metadata points at `app/globals.css` and does not use a separate `tailwind.config` file.
- Component styling is primarily applied through utility classes in React components.

The migration strategy is therefore a controlled consolidation around the existing Tailwind v4 setup, not a reinstall or downgrade to the Tailwind v3 configuration model.

## Goals

- Keep Tailwind v4 as the styling foundation for all new UI work.
- Centralize design tokens in `app/globals.css` so colors, radii, fonts, borders, and dark-mode values stay consistent.
- Prefer reusable React components and variant helpers for repeated interaction patterns.
- Keep one-off page composition in Tailwind utilities when the classes are local to that page.
- Preserve existing app behavior while converting styling incrementally.
- Make each migration PR small enough to review visually and technically.

## Non-goals

- Do not introduce a `tailwind.config.ts` unless a specific Tailwind plugin or build-time extension requires it.
- Do not migrate to Tailwind v3 syntax or package layout.
- Do not rewrite the application design system in the same PR as a styling migration.
- Do not replace third-party CSS that must be imported globally, such as Leaflet styles.
- Do not convert every repeated class into a component automatically; extract only when reuse or variant complexity justifies it.

## Current Styling Inventory

| Area | Current state | Migration action |
| --- | --- | --- |
| Global CSS | `app/globals.css` owns Tailwind imports, theme variables, dark-mode tokens, and base styles. | Keep as the single global styling entry point. |
| PostCSS | `postcss.config.mjs` uses `@tailwindcss/postcss`. | Keep unchanged for Tailwind v4. |
| UI primitives | `components/ui/button.tsx` uses `class-variance-authority`, `cn`, and Tailwind utilities. | Use this as the pattern for additional shared primitives. |
| Landing page | `app/page.tsx` uses local utility classes for layout, gradients, cards, and CTA styling. | Leave page-specific composition in place; extract only repeated UI patterns. |
| Dashboard page | `app/dash/page.tsx` uses Tailwind utilities for stream and transcript layout. | Normalize custom sizing and extract reusable transcript or panel primitives only when the dashboard grows. |
| Third-party styles | Leaflet CSS is imported globally. | Keep global import unless map rendering is isolated behind a route-level stylesheet later. |

## Migration Phases

### Phase 1: Foundation

Status: complete in the current codebase.

- Tailwind v4 packages are present.
- PostCSS is configured.
- Global CSS imports Tailwind.
- Theme tokens are available as CSS variables.
- Shared `cn` and `buttonVariants` patterns are available.

Acceptance criteria:

- `npm run lint` passes.
- `npm run typecheck` passes.
- `npm run build` passes.

### Phase 2: Token Alignment

Scope:

- Replace hard-coded semantic colors in reusable components with token-backed classes such as `bg-background`, `text-foreground`, `border-border`, `bg-card`, `text-muted-foreground`, and `text-primary`.
- Keep brand or marketing gradients local when they are intentionally page-specific.
- Add new CSS variables in `app/globals.css` only for values that need to be shared across components or themes.

Acceptance criteria:

- Shared components do not rely on page-specific colors.
- Dark-mode tokens remain defined for every shared token.
- Visual changes are documented in the PR description.

### Phase 3: Component Consolidation

Scope:

- Extract repeated interactive patterns into `components/ui/*` with variant helpers.
- Use `class-variance-authority` for components with meaningful variants or sizes.
- Keep single-use layout wrappers inline in pages.
- Use `cn` for class composition instead of string concatenation when classes are conditional.

Good candidates:

- Repeated panels or cards.
- Repeated avatars or badges.
- Repeated stream/transcript message presentation.
- Repeated CTA button variants beyond the base `Button`.

Acceptance criteria:

- New shared components include typed props.
- Variants have sensible defaults.
- Existing screens render the same or have an intentional visual diff.

### Phase 4: Page-by-page Cleanup

Scope:

- Migrate one route or component cluster per PR.
- Remove obsolete CSS only after all consumers are migrated.
- Prefer responsive utilities over ad hoc fixed widths unless the interface requires fixed dimensions.
- Replace unsupported or accidental utility values with valid Tailwind v4 classes or tokenized values.

Acceptance criteria:

- Each PR identifies the route or component cluster it migrates.
- No unrelated layout redesigns are bundled with migration work.
- Build output is clean.

### Phase 5: Governance

Scope:

- Keep this document updated when migration boundaries change.
- Add reusable component examples to the README or component documentation only when they become stable patterns.
- Review new CSS for token usage, responsive behavior, dark-mode behavior, and unnecessary global rules.

Acceptance criteria:

- New global CSS has a clear shared purpose.
- New components follow existing `components/ui` conventions.
- Pull requests include the checks run locally.

## Review Checklist

Use this checklist for migration PRs:

- The change keeps Tailwind v4 and the CSS-first configuration intact.
- Shared components use theme tokens where possible.
- Page-specific visual treatments stay local to the page.
- Conditional classes use `cn`.
- Repeated variant-heavy styles are expressed with `class-variance-authority`.
- The PR avoids unrelated redesigns.
- `npm run lint`, `npm run typecheck`, and `npm run build` pass, or the PR explains why a check could not run.

## Testing Strategy

Styling-only migration work should use the existing local checks:

```bash
npm run lint
npm run typecheck
npm run build
```

Add targeted tests when migration work introduces meaningful behavior risk, such as component state logic, conditional rendering, data transforms, or accessibility behavior. Do not add tests for documentation-only changes.
