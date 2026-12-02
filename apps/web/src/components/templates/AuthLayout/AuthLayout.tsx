import type { ReactNode } from 'react'
import { Heading } from '../../atoms/Heading'

export type AuthLayoutProps = {
  bannerSrc: string
  bannerAlt: string
  title: string
  subtitle: string
  children: ReactNode
}

/**
 * Base layout shared by the authentication pages (login, cadastro):
 * banner on the left, page title + content on the right.
 */
export function AuthLayout({ bannerSrc, bannerAlt, title, subtitle, children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-page p-4 sm:p-8">
      <div className="flex w-full max-w-5xl gap-14 rounded-4xl bg-surface p-6 sm:p-14">
        <img
          src={bannerSrc}
          alt={bannerAlt}
          className="hidden w-1/2 max-w-md shrink-0 object-cover md:block"
        />
        <section className="flex flex-1 flex-col gap-8">
          <header className="flex flex-col gap-6">
            <Heading>{title}</Heading>
            <Heading level={2}>{subtitle}</Heading>
          </header>
          {children}
        </section>
      </div>
    </main>
  )
}
