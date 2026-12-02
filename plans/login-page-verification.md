# Verificar a página de Login e fazer os commits

## Contexto
A página de Login (plano `vamos-desenvolver-a-p-gina-humming-robin.md`) já está implementada no working tree, mas nada foi commitado. Falta verificar (testes, lint, build, visual) e dividir as mudanças nos dois commits do plano. Tudo é feito a partir da raiz do repo.

## 1. Verificação automática
1. `pnpm test:web` → todos os testes dos componentes passam.
2. `pnpm lint` → oxlint sem erros (web e api).
3. `pnpm build` → `tsc -b` + `vite build` sem erros (web e api).

Se algo falhar: corrigir a causa no código (sem desligar regras/testes), rodar de novo e relatar o que mudou.

## 2. Verificação visual
- Subir `pnpm dev:web` em background e confirmar que responde em `http://localhost:5173`.
- Tirar screenshots com o Edge headless (`msedge.exe --headless --screenshot=<scratchpad>\login-desktop.png --window-size=1440,900 http://localhost:5173`, e uma em ~390x844 para mobile) e abrir as imagens.
- Checar contra os tokens do layout: fundo `#00090E`, card `#171D1F`, inputs `#888888`, botão verde `#81FE88` com seta, fonte Prompt, banner à esquerda, "Lembrar-me"/"Esqueci a senha", divisor "ou entre com outras contas", botões Github/Gmail, rodapé "Crie seu cadastro!". O anexo original do layout não está nesta sessão, então vou mostrar as screenshots e pedir que você confirme a comparação final.
- Parar o dev server ao terminar.

## 3. Commits (Conventional Commits, só após tudo passar)
Cada commit precisa compilar sozinho, então a remoção do starter vai junto com o novo `App.tsx` (o `App.tsx` antigo importa `App.css` e `assets/`).

**Commit 1 — `chore(web): set up tailwind and vitest`**
- `package.json` (script `test:web`), `pnpm-lock.yaml`
- `apps/web/package.json`, `apps/web/vite.config.ts`, `apps/web/tsconfig.app.json`
- `apps/web/src/index.css` (Tailwind + `@theme`), `apps/web/index.html` (pt-BR, fonte Prompt, título)
- `apps/web/src/test/setup.ts`

**Commit 2 — `feat(web): add login page with atomic design components`**
- `apps/web/src/components/**`, `apps/web/src/App.tsx`
- remoção de `apps/web/src/App.css` e `apps/web/src/assets/*`
- `apps/web/public/Github.png`, `Google.png`, `banner-login.png`

Ambos com a linha `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Staging por caminho explícito (`git add <paths>`), nunca `git add -A`.

**Fica de fora (não commitado):** `CLAUDE.md`, `apps/web/CLAUDE.md`, `apps/api/CLAUDE.md` (regras REST), `.vscode/settings.json` (vazio) — não fazem parte dos commits do plano; aviso no fim que continuam pendentes.

## Conferência final
- `git log --oneline -3` mostra os dois commits novos; `git status` só lista os arquivos que ficaram de fora.
