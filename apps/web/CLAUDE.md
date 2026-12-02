# CLAUDE.md

Frontend (`apps/web`): React 19 + Vite + TypeScript, linted with oxlint. Global rules (commands, git) are in the root `CLAUDE.md`.

## Rules

- Structure components with **Atomic Design**: atoms → molecules → organisms → templates → pages.
- Style with **Tailwind** (utility classes), not ad-hoc CSS files.
- **Every component must ship with a test** covering its essential usage (renders, key props/states, main interaction).

## Current state

Tailwind and a test runner are not set up yet (the app is still the Vite starter). Add Tailwind and Vitest + Testing Library before or together with the first component.
