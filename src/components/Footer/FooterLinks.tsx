import { Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Shop' },
  { to: '/bag', label: 'Bag' },
  { to: '/coupons', label: 'Coupons' },
]

export default function FooterLinks() {
  return (
    <nav aria-label="Footer navigation">
      <ul className="flex gap-4 text-xs text-[#6B7280] sm:gap-6 sm:text-sm">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className="transition-colors hover:text-[#171717]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
