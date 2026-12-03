import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Icon } from '../../atoms/Icon'
import { FormField } from '../../molecules/FormField'

export type SignupFormValues = {
  name: string
  email: string
  password: string
  remember: boolean
}

export type SignupFormProps = {
  onSubmit: (values: SignupFormValues) => void
}

export function SignupForm({ onSubmit }: SignupFormProps) {
  const [values, setValues] = useState<SignupFormValues>({
    name: '',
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
        label="Nome"
        name="name"
        placeholder="Nome completo"
        autoComplete="name"
        required
        value={values.name}
        onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        placeholder="Digite seu email"
        autoComplete="email"
        required
        value={values.email}
        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
      />
      <div className="flex flex-col gap-2">
        <FormField
          label="Senha"
          name="password"
          type="password"
          placeholder="******"
          autoComplete="new-password"
          required
          value={values.password}
          onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
        />
        <Checkbox
          label="Lembrar-me"
          name="remember"
          className="self-start"
          checked={values.remember}
          onChange={(e) => setValues((v) => ({ ...v, remember: e.target.checked }))}
        />
      </div>
      <Button type="submit" className="mt-4" icon={<Icon name="arrow-right" />}>
        Cadastrar
      </Button>
    </form>
  )
}
