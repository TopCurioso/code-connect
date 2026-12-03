import symbolLeft from '../../../assets/logo/logo-symbol-left.svg'
import symbolRight from '../../../assets/logo/logo-symbol-right.svg'
import wordmark from '../../../assets/logo/logo-wordmark.svg'

export type LogoProps = {
  className?: string
}

/** Code Connect logo (symbol + wordmark), 127×40 as in the Figma "Logo" component. */
export function Logo({ className = '' }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Code Connect"
      className={`relative block h-10 w-[127.258px] shrink-0 overflow-clip ${className}`}
    >
      <img
        src={symbolLeft}
        alt=""
        className="absolute inset-[35.48%_88.04%_6.09%_0] block size-full max-w-none"
      />
      <img
        src={symbolRight}
        alt=""
        className="absolute inset-[15.11%_78.6%_26.47%_9.43%] block size-full max-w-none"
      />
      <img
        src={wordmark}
        alt=""
        className="absolute inset-[0_0_0_26.88%] block size-full max-w-none"
      />
    </span>
  )
}
