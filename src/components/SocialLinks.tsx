import { Github, Linkedin, Mail } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

interface SocialLinksProps {
  variant?: 'buttons' | 'icons'
}

export default function SocialLinks({ variant = 'buttons' }: SocialLinksProps) {
  const { socialLinks } = usePortfolio()
  const items = [
    { label: 'LinkedIn', href: socialLinks.linkedin, Icon: Linkedin, external: true },
    { label: 'GitHub', href: socialLinks.github, Icon: Github, external: true },
    { label: 'Email', href: `mailto:${socialLinks.email}`, Icon: Mail, external: false },
  ]

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {items.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={
            variant === 'buttons'
              ? 'inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-accent-magenta/60 hover:bg-white/10'
              : 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-accent-magenta/60 hover:text-white'
          }
        >
          <Icon size={variant === 'buttons' ? 18 : 20} aria-hidden="true" />
          {variant === 'buttons' && label}
        </a>
      ))}
    </div>
  )
}
