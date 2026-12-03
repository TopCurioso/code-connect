# CLAUDE.md

Frontend (`apps/web`): React 19 + Vite + TypeScript, Tailwind v4, Vitest + Testing Library, react-router, linted with oxlint. Global rules (commands, git) are in the root `CLAUDE.md`.

## Rules

- Structure components with **Atomic Design**: atoms → molecules → organisms → templates → pages.
- Style with **Tailwind** (utility classes), not ad-hoc CSS files.
- **Every component must ship with a test** covering its essential usage (renders, key props/states, main interaction). Components with router links render via `renderWithRouter` (`src/test/renderWithRouter.tsx`).

## Colors

- The palette lives in the `@theme` block of `src/index.css` and **extends** Tailwind's default theme. Its tokens are named after the Figma color styles: `grafite`, `cinza-escuro`, `cinza-medio`, `verde-destaque`, `verde-petroleo`, `offwhite`.
- In components, prefer the semantic aliases mapped onto that palette: `page`, `surface`, `field`, `primary`, `primary-dark`, `offwhite` (e.g. `bg-surface`, `text-primary`).
- **Never** write hex values in classes (`bg-[#171d1f]`) or inline styles. A new color from the design goes into the palette first (named after its Figma style), then gets a semantic alias if components need one.

## Sizes

- Font sizes: use Tailwind's default type scale (`text-xs` … `text-3xl`) and pick the **closest** step to the Figma value. Do not add custom font-size tokens. On a tie, take the smaller step. Current mapping: 31px → `text-3xl`, 22px → `text-xl`, 18px → `text-lg`, 15px → `text-sm`, 12.5px → `text-xs`.
- Widths, heights, spacing and positions: use the spacing scale (1 unit = 4px, fractional steps allowed, e.g. 486px → `h-121.5`, 78px → `px-19.5`) and the default ratios (`aspect-6/5`) instead of arbitrary values like `w-[407px]`.
- Arbitrary values are acceptable only when no scale step can express them, e.g. the percentage insets that position the parts of Figma-exported SVG assets (`Logo`, background symbols).

## Accessibility (WCAG 2.2 AA)

- `pnpm test:a11y` (root or `apps/web`) runs both layers:
  - `src/a11y.test.tsx` — axe-core per component in jsdom (Vitest). Add each new component here.
  - `e2e/a11y/` — Playwright in Chromium (desktop + mobile): full axe scan incl. contrast, plus keyboard reach, focus visible/not obscured, reflow at 320px, 200% text, text spacing and 24px targets. New routes go in `e2e/a11y/pages.ts`.
- First run: `pnpm web exec playwright install chromium`. Reports land in `playwright-report/` (gitignored).

## Performance (Lighthouse)

- Measure against the production build, not the dev server: `pnpm build:web && pnpm preview:web` (http://localhost:4173), in an incognito window without extensions. The dev server serves unminified React and extension scripts pollute the results.
- Raster images go in `public/` as WebP, with a smaller variant for `srcset` (e.g. `banner-login-816.webp`). Give every `<img>` its intrinsic `width`/`height`, and the LCP image `fetchPriority="high"`.
