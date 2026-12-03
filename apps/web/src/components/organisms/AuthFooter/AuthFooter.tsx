import { Icon, type IconName } from '../../atoms/Icon'
import { Link } from '../../atoms/Link'
import { Text } from '../../atoms/Text'

const layouts = {
  /** Login: text above the link, both centered. */
  stacked: { wrapper: 'flex flex-col items-center gap-2', text: 'text-small' },
  /** Cadastro: text and link side by side, left aligned. */
  inline: { wrapper: 'flex flex-wrap items-center gap-2', text: 'text-lg' },
} as const

export type AuthFooterProps = {
  text: string
  linkLabel: string
  href: string
  icon?: IconName
  layout?: keyof typeof layouts
}

export function AuthFooter({
  text,
  linkLabel,
  href,
  icon = 'clipboard',
  layout = 'stacked',
}: AuthFooterProps) {
  const styles = layouts[layout]
  return (
    <div className={styles.wrapper} data-layout={layout}>
      <Text className={styles.text}>{text}</Text>
      <Link href={href} variant="highlight">
        {linkLabel}
        <Icon name={icon} size={24} />
      </Link>
    </div>
  )
}
