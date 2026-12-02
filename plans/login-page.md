# Plano: página de Login (apps/web)

## Contexto
`apps/web` ainda é o starter do Vite (sem Tailwind, sem test runner). Vamos criar a página de Login conforme o layout anexado, usando Atomic Design, Tailwind e um teste por componente (regras de `apps/web/CLAUDE.md`). A página de Cadastro virá depois com o mesmo layout base (banner diferente + outro formulário), então o layout e os blocos do formulário precisam ser reutilizáveis desde já.

## 1. Setup (pré-requisito)
- `pnpm web add -D tailwindcss @tailwindcss/vite` → plugin em `vite.config.ts`; `src/index.css` vira só `@import "tailwindcss";` + `@theme` com os tokens do design:
  - `--color-page: #00090E`/fundo escuro, `--color-surface: #171D1F` (card), `--color-input: #888888`, `--color-primary: #81FE88` (verde), `--color-offwhite: #E1E1E1`, `--font-sans: "Prompt", sans-serif` (fonte do layout; carregada via Google Fonts no `index.html`).
- `pnpm web add -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event` → bloco `test` no `vite.config.ts` (environment jsdom, setupFiles `src/test/setup.ts`), script `"test": "vitest run"` no `apps/web/package.json` e `"test:web"` no `package.json` raiz.
- Remover `src/App.css`, `src/assets` do starter; `index.html` com `lang="pt-BR"` e título "Code Connect".

## 2. Componentes (Atomic Design) — `src/components/`
Cada componente em pasta própria: `Nome.tsx` + `Nome.test.tsx` + `index.ts`.

**atoms/**
- `Button` — variantes `primary` (verde, largura total), aceita `icon` à direita e props nativas de `<button>`.
- `Input` — input estilizado (fundo cinza), repassa props/ref nativas.
- `Label` — `<label>` estilizado.
- `Checkbox` — checkbox com label ("Lembrar-me").
- `Link` — `<a>` sublinhado/verde (variantes `default` | `highlight`).
- `Heading` / `Text` — tipografia ("Login", "Boas-vindas!...").
- `Icon` — SVGs inline (`arrow-right`, `clipboard`).

**molecules/**
- `FormField` — `Label` + `Input` ligados por `id` (reutilizável no cadastro: nome, email, senha...).
- `Divider` — linha com texto central ("ou entre com outras contas").
- `SocialButton` — imagem (`/Github.png`, `/Google.png`) + legenda.

**organisms/**
- `LoginForm` — campos email/usuário e senha, "Lembrar-me", "Esqueci a senha", botão "Login →"; estado controlado e prop `onSubmit({ email, password, remember })`.
- `SocialLogin` — `Divider` + lista de `SocialButton` (Github, Gmail) com `onSelect(provider)`.
- `AuthFooter` — texto + link configuráveis ("Ainda não tem conta?" / "Crie seu cadastro!" com ícone) — no cadastro vira "Já tem conta? Faça login".

**templates/**
- `AuthLayout` — props `bannerSrc`, `bannerAlt`, `children`. Fundo escuro, card centralizado com banner à esquerda e conteúdo à direita; em telas pequenas o banner fica oculto/empilhado. **Ponto de reuso principal** para o Cadastro.

**pages/**
- `LoginPage` — compõe `AuthLayout` (`/banner-login.png`) + `Heading` + `Text` + `LoginForm` + `SocialLogin` + `AuthFooter`. Por ora `onSubmit`/social só fazem `console.log` (sem API/auth ainda).

`App.tsx` renderiza `LoginPage`. Sem router por enquanto; links usam `href` (`/cadastro`, `/recuperar-senha`) — o router entra junto com a página de cadastro.

## 3. Testes (um por componente)
Testing Library: renderização, props/estados chave e interação principal. Destaques:
- `LoginForm`: digitar email/senha, marcar "Lembrar-me", submeter → `onSubmit` recebe os valores.
- `SocialLogin`: clicar em Github → `onSelect('github')`.
- `AuthLayout`: renderiza banner com `alt` e `children`.
- `LoginPage`: smoke test com título, campos e botões sociais.

## 4. Commits (Conventional Commits)
1. `chore(web): set up tailwind and vitest`
2. `feat(web): add login page with atomic design components`

## Verificação
- `pnpm web test` — todos os testes passam.
- `pnpm lint` e `pnpm build` (inclui `tsc -b`) sem erros.
- `pnpm dev:web` e comparar visualmente com o layout anexado (cores, espaçamentos, ícones sociais, banner).
