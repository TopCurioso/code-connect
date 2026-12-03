import { AuthFooter } from '../../organisms/AuthFooter'
import { LoginForm, type LoginFormValues } from '../../organisms/LoginForm'
import { SocialLogin, type SocialProvider } from '../../organisms/SocialLogin'
import { AuthLayout } from '../../templates/AuthLayout'

export function LoginPage() {
  // TODO: integrate with the API once authentication is available.
  function handleLogin(values: LoginFormValues) {
    console.log('login', { email: values.email, remember: values.remember })
  }

  function handleSocialLogin(provider: SocialProvider) {
    console.log('social login', provider)
  }

  return (
    <AuthLayout
      bannerSrc="/banner-login.webp"
      bannerSrcSet="/banner-login-816.webp 816w, /banner-login.webp 1344w"
      bannerAlt="Pessoa programando em um ambiente com telas e circuitos em verde"
      bannerPosition="51% center"
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
      footer={<AuthFooter text="Ainda não tem conta?" linkLabel="Crie seu cadastro!" href="/cadastro" />}
    >
      <LoginForm onSubmit={handleLogin} />
      <SocialLogin onSelect={handleSocialLogin} />
    </AuthLayout>
  )
}
