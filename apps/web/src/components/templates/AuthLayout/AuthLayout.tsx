import type { ReactNode } from 'react'
import symbolLeft from '../../../assets/symbol/symbol-left.svg'
import symbolRight from '../../../assets/symbol/symbol-right.svg'
import { Heading } from '../../atoms/Heading'
import { Logo } from '../../atoms/Logo'

export type AuthLayoutProps = {
  bannerSrc: string
  bannerAlt: string
  /** CSS object-position for the banner crop (matches the Figma crop of each page). */
  bannerPosition?: string
  title: string
  subtitle: string
  children: ReactNode
  /** Content below the main block (e.g. AuthFooter), separated by a smaller gap. */
  footer?: ReactNode
}

/** Decorative Code Connect symbol drawn at 30% opacity in the page background. */
function BackgroundSymbol({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      data-testid="background-symbol"
      className={`pointer-events-none absolute hidden h-[486px] w-[407px] overflow-clip opacity-30 lg:block ${className}`}
    >
      <img
        src={symbolLeft}
        alt=""
        className="absolute inset-[25.85%_44.09%_0_0] block size-full max-w-none"
      />
      <img
        src={symbolRight}
        alt=""
        className="absolute inset-[0_0.02%_25.85%_44.09%] block size-full max-w-none"
      />
    </div>
  )
}

/**
 * Base layout shared by the authentication pages (login, cadastro):
 * banner (with the logo) on the left — on top below `lg` — and title + content on the right.
 */
export function AuthLayout({
  bannerSrc,
  bannerAlt,
  bannerPosition = 'center',
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-page p-4 sm:p-8">
      <BackgroundSymbol className="top-0 left-[142px]" />
      <BackgroundSymbol className="right-[142px] bottom-0" />

      <div className="relative flex w-full max-w-[996px] flex-col gap-8 rounded-4xl border border-page bg-surface p-6 sm:px-[78px] sm:py-14 lg:flex-row lg:justify-between">
        <div className="relative aspect-[23/20] w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-[407px]">
          <img
            src={bannerSrc}
            alt={bannerAlt}
            className="absolute inset-0 size-full object-cover"
            style={{ objectPosition: bannerPosition }}
          />
          <Logo className="absolute bottom-8 left-1/2 -translate-x-1/2" />
        </div>

        <section className="flex flex-col gap-6 lg:w-[410px] lg:px-8">
          <div className="flex flex-col gap-8">
            <header className="flex flex-col gap-6">
              <Heading>{title}</Heading>
              <Heading level={2}>{subtitle}</Heading>
            </header>
            {children}
          </div>
          {footer}
        </section>
      </div>
    </main>
  )
}
