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

## Running the app

| Server | Command (repo root) | URL | Use for |
|---|---|---|---|
| Dev | `pnpm dev:web` | http://localhost:5173 | Day-to-day work and manual testing (HMR) |
| Preview | `pnpm build:web && pnpm preview:web` | http://localhost:4173 | Lighthouse and anything performance-related |

- The dev server picks up code changes automatically. Restart it after changing `vite.config.ts`, adding dependencies or adding/removing files in `public/`.
- The preview serves `dist/` as it was built: **rebuild** (`pnpm build:web`) before re-measuring, or it shows stale code.
- Port 4173 is also used by the Playwright tests (`pnpm test:a11y` starts its own server there): stop the preview before running them, or Playwright reuses it.

## Performance (Lighthouse)

- Measure against the preview, never the dev server, in an incognito window without extensions. The dev server serves unminified, development React (Lighthouse reports MBs of "unminified/unused JavaScript"), and extensions add console errors, deprecations and third-party scripts that are not ours.
- HSTS and HTTPS can only be fixed on the production server/CDN; ignore them locally.
- Rules applied from the last report (keep them for new pages):
  - Raster images go in `public/` as WebP, with a smaller variant for `srcset` (e.g. `banner-login-816.webp` + `banner-login.webp`). Pass both to `AuthLayout` via `bannerSrc`/`bannerSrcSet`.
  - The LCP image (the page banner) uses `fetchPriority="high"` and is never `loading="lazy"`; `AuthLayout` already does this.
  - Every `<img>` gets its intrinsic `width`/`height` (e.g. `SocialButton`'s `iconSize`), so the browser reserves space.
  - `index.html` keeps a `<meta name="description">`, and `public/robots.txt` must exist (otherwise the SPA fallback serves `index.html` as robots.txt).

## Security headers

Defined in `vite.config.ts` (`server.headers` for dev, `preview.headers` for the production build):

| Header | Dev (5173) | Preview (4173) |
|---|---|---|
| `Cross-Origin-Opener-Policy: same-origin` | yes | yes |
| `X-Frame-Options: DENY` | yes | yes |
| `X-Content-Type-Options: nosniff` | yes | yes |
| `Referrer-Policy: strict-origin-when-cross-origin` | yes | yes |
| `Content-Security-Policy` | minimal: `object-src`, `base-uri`, `frame-ancestors` | full (`productionCsp`), incl. `require-trusted-types-for 'script'` |

- The dev server can't take the full CSP: Vite injects an inline React Refresh script and opens the HMR websocket. **Validate CSP changes on the preview**, not on dev; a violation shows in the browser console and the page may render blank.
- The production CSP allows only `'self'`, Google Fonts (`fonts.googleapis.com` styles, `fonts.gstatic.com` fonts) and `data:` images (inlined SVG imports). Adding a third-party origin (API, analytics, CDN image) means adding it to the matching directive in `productionCsp`.
- No inline `<script>`/`<style>` in `index.html` or components: they are blocked in production. React `style={{…}}` props are fine (set through the CSSOM). Avoid `dangerouslySetInnerHTML` (blocked by Trusted Types).
- The production host must send the same headers (plus `Strict-Transport-Security`); `vite.config.ts` is the reference.
- Playwright runs with `bypassCSP: true` because the a11y tests inject styles to simulate user settings, which real browsers exempt from CSP.
