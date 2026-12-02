import { Icon } from '../../atoms/Icon'
import { Link } from '../../atoms/Link'
import { Text } from '../../atoms/Text'

export type AuthFooterProps = {
  text: string
  linkLabel: string
  href: string
}

export function AuthFooter({ text, linkLabel, href }: AuthFooterProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <Text>{text}</Text>
      <Link href={href} variant="highlight">
        {linkLabel}
        <Icon name="clipboard" />
      </Link>
    </div>
  )
}
