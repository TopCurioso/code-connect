/**
 * Testes automatizados de acessibilidade (WCAG 2.2 AA) por componente, com axe-core no jsdom.
 * Cobrem estrutura, semântica, nomes acessíveis, ARIA e formulários. Contraste, foco visível
 * e reflow dependem de layout real e estão nos testes e2e (`e2e/a11y`).
 */
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router'
import { Button, Checkbox, Heading, Icon, Input, Label, Link, Logo, Text } from './components/atoms'
import { Divider, FormField, SocialButton } from './components/molecules'
import { AuthFooter, LoginForm, SignupForm, SocialLogin } from './components/organisms'
import { LoginPage, SignupPage } from './components/pages'
import { AuthLayout } from './components/templates'
import { expectNoA11yViolations, runAxe } from './test/a11y'

const noop = () => {}

const cases: [string, ReactElement][] = [
  // atoms
  ['Button', <Button>Entrar</Button>],
  ['Button com ícone', <Button icon={<Icon name="login" />}>Entrar</Button>],
  ['Checkbox', <Checkbox label="Lembrar-me" />],
  ['Heading', <Heading>Título</Heading>],
  ['Icon', <Icon name="check" />],
  [
    'Input + Label',
    <>
      <Label htmlFor="x">Email</Label>
      <Input id="x" />
    </>,
  ],
  ['Link', <Link href="/cadastro">Crie seu cadastro!</Link>],
  ['Link highlight', <Link href="/cadastro" variant="highlight">Crie seu cadastro!</Link>],
  ['Logo', <Logo />],
  ['Text', <Text>Texto</Text>],
  // molecules
  ['Divider', <Divider label="ou" />],
  ['FormField', <FormField label="Email" id="email" />],
  ['SocialButton', <SocialButton iconSrc="/github.svg" label="Github" />],
  // organisms
  ['AuthFooter', <AuthFooter text="Ainda não tem conta?" linkLabel="Crie seu cadastro!" href="/cadastro" />],
  ['LoginForm', <LoginForm onSubmit={noop} />],
  ['SignupForm', <SignupForm onSubmit={noop} />],
  ['SocialLogin', <SocialLogin onSelect={noop} />],
  // templates
  [
    'AuthLayout',
    <AuthLayout bannerSrc="/banner-login.webp" bannerAlt="Banner" title="Login" subtitle="Boas-vindas!">
      <p>conteúdo</p>
    </AuthLayout>,
  ],
  // pages
  ['LoginPage', <LoginPage />],
  ['SignupPage', <SignupPage />],
]

describe('acessibilidade (WCAG 2.2 AA, axe-core)', () => {
  it('detecta violações (sanidade da configuração)', async () => {
    const { container } = render(
      <>
        <img src="/x.png" />
        <input />
        <button />
      </>,
    )
    const { violations } = await runAxe(container)
    expect(violations.map((v) => v.id)).toEqual(expect.arrayContaining(['image-alt', 'label', 'button-name']))
  })

  it.each(cases)('%s não tem violações', async (_name, ui) => {
    const { container } = render(<MemoryRouter>{ui}</MemoryRouter>)
    await expectNoA11yViolations(container)
  })
})
