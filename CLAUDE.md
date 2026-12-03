# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

pnpm workspace (`pnpm-workspace.yaml` → `apps/*`) with two independent apps:

- `apps/web` — React 19 + Vite (TypeScript, `tsc -b` before build, linted with oxlint). Currently the Vite starter.
- `apps/api` — NestJS 12 (ESM, Vitest, oxlint with type-aware rules).

Each app has its own `CLAUDE.md` with app-specific rules (`apps/web/CLAUDE.md`, `apps/api/CLAUDE.md`); read it when working there.

## Commands

Run from the repo root (the root scripts wrap `pnpm --filter`):

```powershell
pnpm dev:web        # Vite dev server
pnpm dev:api        # nest start --watch
pnpm build          # build all apps (pnpm -r build)
pnpm lint           # lint all apps
pnpm test:api       # vitest run (unit, *.spec.ts beside the code)
pnpm test:a11y      # web accessibility tests (WCAG 2.2 AA: axe + Playwright)
```

Per-app scripts not wrapped at the root, e.g. `pnpm api test:e2e` (e2e lives in `apps/api/test/`, separate vitest config), `pnpm api test:watch`, `pnpm api format`.

Single API test: `pnpm api exec vitest run src/app.controller.spec.ts` (add `-t "<name>"` for one case).

## Git (both apps)

Use **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, … optionally scoped, e.g. `feat(api): add posts endpoint`).
