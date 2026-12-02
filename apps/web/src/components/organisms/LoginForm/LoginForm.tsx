import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Icon } from '../../atoms/Icon'
import { Link } from '../../atoms/Link'
import { FormField } from '../../molecules/FormField'

export type LoginFormValues = {
  email: string
  password: string
  remember: boolean
}

export type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => void
  forgotPasswordHref?: string
}

export function LoginForm({ onSubmit, forgotPasswordHref = '/recuperar-senha' }: LoginFormProps) {
  const [values, setValues] = useState<LoginFormValues>({
    email: '',
    password: '',
    remember: false,
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField
        label="Email ou usuário"
        name="email"
        placeholder="usuario123"
        autoComplete="username"
        required
        value={values.email}
        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
      />
      <FormField
        label="Senha"
        name="password"
        type="password"
        placeholder="******"
        autoComplete="current-password"
        required
        value={values.password}
        onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
      />
      <div className="flex items-center justify-between">
        <Checkbox
          label="Lembrar-me"
          name="remember"
          checked={values.remember}
          onChange={(e) => setValues((v) => ({ ...v, remember: e.target.checked }))}
        />
        <Link href={forgotPasswordHref}>Esqueci a senha</Link>
      </div>
      <Button type="submit" className="mt-4" icon={<Icon name="arrow-right" />}>
        Login
      </Button>
    </form>
  )
}
