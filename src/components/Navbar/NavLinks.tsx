import { Link } from 'react-router-dom'

export interface NavLinkItem {
  to: string
  label: string
}

interface NavLinksProps {
  links: NavLinkItem[]
  currentPath: string
}

export default function NavLinks({ links, currentPath }: NavLinksProps) {
  return (
    <div className="hidden items-center gap-8 md:flex">
      {links.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          aria-current={currentPath === to ? 'page' : undefined}
          className={`text-sm font-medium transition-colors ${
            currentPath === to
              ? 'text-[#171717] underline decoration-2 underline-offset-4 decoration-[#D9FF43]'
              : 'text-[#6B7280] hover:text-[#171717]'
          }`}
        >
          {label}
        </Link>
      ))}
    </div>
  )
}
