import { AuthFooter } from '../../organisms/AuthFooter'
import { SignupForm, type SignupFormValues } from '../../organisms/SignupForm'
import { SocialLogin, type SocialProvider } from '../../organisms/SocialLogin'
import { AuthLayout } from '../../templates/AuthLayout'

export function SignupPage() {
  // TODO: integrate with the API once authentication is available.
  function handleSignup(values: SignupFormValues) {
    console.log('signup', { name: values.name, email: values.email, remember: values.remember })
  }

  function handleSocialLogin(provider: SocialProvider) {
    console.log('social signup', provider)
  }

  return (
    <AuthLayout
      bannerSrc="/banner-cadastro.webp"
      bannerSrcSet="/banner-cadastro-816.webp 816w, /banner-cadastro.webp 1344w"
      bannerAlt="Mulher de óculos programando em frente a telas com interfaces em verde"
      bannerPosition="60% center"
      title="Cadastro"
      subtitle="Olá! Preencha seus dados."
      footer={
        <AuthFooter
          layout="inline"
          icon="login"
          text="Já tem conta?"
          linkLabel="Faça seu login!"
          href="/login"
        />
      }
    >
      <SignupForm onSubmit={handleSignup} />
      <SocialLogin onSelect={handleSocialLogin} />
    </AuthLayout>
  )
}
