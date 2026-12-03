import type { ReactNode } from 'react'
import symbolLeft from '../../../assets/symbol/symbol-left.svg'
import symbolRight from '../../../assets/symbol/symbol-right.svg'
import { Heading } from '../../atoms/Heading'
import { Logo } from '../../atoms/Logo'

export type AuthLayoutProps = {
  bannerSrc: string
  /** Responsive candidates for the banner (`srcset`), e.g. `"/b-816.webp 816w, /b.webp 1344w"`. */
  bannerSrcSet?: string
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
      className={`pointer-events-none absolute hidden h-121.5 w-102 overflow-clip opacity-30 lg:block ${className}`}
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
  bannerSrcSet,
  bannerAlt,
  bannerPosition = 'center',
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-page p-4 sm:p-8">
      <BackgroundSymbol className="top-0 left-35.5" />
      <BackgroundSymbol className="right-35.5 bottom-0" />

      <div className="relative flex w-full max-w-249 flex-col gap-8 rounded-4xl border border-page bg-surface p-6 sm:px-19.5 sm:py-14 lg:flex-row lg:justify-between">
        <div className="relative aspect-6/5 w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-102">
          <img
            src={bannerSrc}
            srcSet={bannerSrcSet}
            // 408px wide beside the form from `lg` up, full card width below it.
            sizes={bannerSrcSet ? '(min-width: 1024px) 408px, 100vw' : undefined}
            alt={bannerAlt}
            // The banner is the page's LCP element: fetch it first and never lazy-load it.
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
            style={{ objectPosition: bannerPosition }}
          />
          <Logo className="absolute bottom-8 left-1/2 -translate-x-1/2" />
        </div>

        <section className="flex flex-col gap-6 lg:w-102.5 lg:px-8">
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
