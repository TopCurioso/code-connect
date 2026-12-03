# Plano: página de Cadastro (apps/web) + ajustes finos do Login

## Contexto
A página de Login já existe (Atomic Design + Tailwind + Vitest). Agora entra a página de Cadastro do Figma
(`TJ0l62wiVeDc1oFkEkDKMC`, desktop `155:3469`, tablet `155:3344`, mobile `155:3220`). O Login no mesmo
arquivo é `155:3785` (desktop). A comparação Figma × código mostrou diferenças finas no que é
compartilhado (layout, tipografia, inputs, botão, rodapé), então o cadastro será montado reaproveitando os
mesmos componentes, ajustados uma vez para valerem nas duas páginas. O plano anterior já previa: "o router
entra junto com a página de cadastro".

## Diferenças Cadastro × Login (o que muda)
- Título "Cadastro" / subtítulo "Olá! Preencha seus dados."; banner diferente (mulher de óculos).
- Formulário: **Nome** ("Nome completo"), **Email** ("Digite seu email"), **Senha** ("******") + "Lembrar-me" (sem "Esqueci a senha"); botão **Cadastrar →**.
- SocialLogin idêntico.
- Rodapé **em linha, alinhado à esquerda**: "Já tem conta?" + link "Faça seu login!" com ícone `login` (Material). No Login o rodapé é empilhado/centralizado com ícone `assignment` (clipboard).

## Ajustes finos (Figma → código, valem para as duas páginas)
| Onde | Hoje | Figma |
|---|---|---|
| `index.css` tokens | só cores | adicionar tamanhos: `--text-title: 31px`, `--text-subtitle: 22px`, `--text-small: 15px`, `--text-label: 12.5px` (Prompt, leading 1.5) |
| `AuthLayout` card | `max-w-5xl p-14 gap-14` | `max-w-[996px] px-[78px] py-14`, `border border-page`, colunas 407px (banner) / 410px (conteúdo com `px-8`), `justify-between` |
| `AuthLayout` fundo | liso | 2 símbolos decorativos (opacity 30%) — canto sup. esq. e inf. dir. (`aria-hidden`) |
| `AuthLayout` banner | PNG com logo "assado", oculto < md | foto crua do Figma `object-cover` (altura = coluna) + átomo `Logo` sobreposto (bottom, centralizado); em < md aparece **em cima** do formulário (tablet/mobile do Figma) |
| `AuthLayout` estrutura | `section gap-8` plano | prop `footer`: conteúdo principal `gap-8`, rodapé separado com `gap-6` |
| `Heading` | `text-3xl` / `text-xl` | `text-title` (31) / `text-subtitle` (22) |
| `Input` | texto offwhite, placeholder offwhite/70 | texto e placeholder `#171D1F` (`text-surface`), `text-small` |
| `Button` | `rounded` (4px), 16px | `rounded-lg` (8px), `text-lg` semibold |
| `Checkbox` | 20px, borda verde, texto `muted` 14px | caixa 28px (p-1 + ícone 16), borda `field` (#888), texto `text-field text-small` |
| `Link` default | `text-sm` | `text-small` |
| `Divider` | `text-sm` | `text-small` |
| `SocialLogin`/`SocialButton` | gap-8, ícones PNG 32px, `text-sm` | gap-6, SVGs do Figma (Github 32.5×32, Google 28×28), `text-label`; divisor→botões gap-2 |
| `AuthFooter` | só empilhado, gap-4, texto 16px, ícone fixo | prop `layout: 'stacked' \| 'inline'` + prop `icon`; stacked: gap-2, texto `text-small`; inline: `flex-row gap-2`, texto `text-lg` |
| `Icon` | arrow-right, check, clipboard | + `login` (path do Material Icons "login") |

## Assets (baixar com `curl -L` dos URLs do `get_design_context`, sem URLs temporárias no código)
- `public/banner-cadastro.png` ← `3d239.png` (cadastro); `public/banner-login.png` substituído pela foto crua `700c8.png` (logo passa a vir do átomo `Logo`). `object-position` conforme o crop do Figma (~60% x no cadastro, ~51% no login).
- `src/assets/logo/*.svg` ← `fd447`, `02715`, `bae79` (3 grupos do logo, posicionados pelos insets do Figma, 127×40).
- `src/assets/symbol/*.svg` ← `2f7e3`, `160e8` (símbolo decorativo 407×486).
- `public/github.svg` ← `450b1`, `public/google.svg` ← `3dfc7`; remover `Github.png`/`Google.png`.

## Componentes novos / alterados — `apps/web/src/components/`
- **atoms/Logo** (novo) — logo Code Connect (3 SVGs), `aria-label="Code Connect"`. + teste.
- **atoms/Icon** — ícone `login`. **atoms/Link** — passa a renderizar `Link` do react-router para `href` interno (começa com `/`), `<a>` caso contrário (API `href` mantida).
- **organisms/SignupForm** (novo) — espelha `LoginForm`: estado controlado `{ name, email, password, remember }`, `FormField` ×3 (`autoComplete` name/email/new-password, email `type="email"`), `Checkbox`, `Button` "Cadastrar" + `Icon arrow-right`, `onSubmit(values)`. + teste (render, digitar e submeter, não submete vazio).
- **organisms/AuthFooter** — props `layout` e `icon` (default stacked/clipboard → Login inalterado).
- **templates/AuthLayout** — ajustes acima, props novas `bannerPosition?` e `footer`.
- **pages/SignupPage** (novo) — `AuthLayout` (`/banner-cadastro.png`) + `SignupForm` + `SocialLogin` + `AuthFooter layout="inline" icon="login" href="/login"`. `console.log` como o Login (TODO de API). + teste smoke.
- **pages/LoginPage** — passa rodapé via `footer`.
- Barrels `organisms/index.ts`, `pages/index.ts`, `atoms/index.ts`.

## Roteamento
- `pnpm web add react-router`; `main.tsx`/`App.tsx` com `BrowserRouter` e rotas `/` → redirect `/login`, `/login` → `LoginPage`, `/cadastro` → `SignupPage`.
- Testes que renderizam `Link`/páginas passam a usar `MemoryRouter` (helper `renderWithRouter` em `src/test/`).
- Teste de `App` cobrindo navegação Login → "Crie seu cadastro!" → Cadastro.

## Testes existentes a atualizar
`Checkbox`, `Link`, `SocialButton`/`SocialLogin` (srcs svg), `AuthFooter` (novas props), `AuthLayout` (footer, logo), `LoginPage` (router).

## Commits (Conventional Commits)
1. `feat(web): add router and signup route`
2. `refactor(web): align auth components with figma` (ajustes finos + assets)
3. `feat(web): add signup page`

## Verificação
- `pnpm web test`, `pnpm lint`, `pnpm build` (tsc -b) sem erros.
- `pnpm dev:web`: abrir `/login` e `/cadastro` em 1920px e ~768px e comparar lado a lado com os screenshots do Figma (`155:3469`, `155:3785`, `155:3344`): card 996px, banner + logo, símbolos de fundo, tamanhos de fonte, checkbox, botão, rodapé inline/empilhado; navegação entre as páginas pelos links do rodapé.
- Conferir que cada asset baixado não está vazio e aparece no lugar certo (banner, logo, símbolos, ícones sociais).
