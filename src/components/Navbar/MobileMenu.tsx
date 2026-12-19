import { Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import type { NavLinkItem } from './NavLinks'

interface MobileMenuProps {
  links: NavLinkItem[]
  currentPath: string
  onNavigate: () => void
}

export function MobileMenuToggle({ isOpen }: { isOpen: boolean }) {
  return isOpen ? <X size={22} /> : <Menu size={22} />
}

export default function MobileMenu({ links, currentPath, onNavigate }: MobileMenuProps) {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden border-b border-[#E5E4DC] bg-[#F8F7F0] md:hidden"
    >
      <div className="flex flex-col gap-1 px-4 py-4">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            onClick={onNavigate}
            aria-current={currentPath === to ? 'page' : undefined}
            className={`rounded-lg px-2 py-3 text-base font-medium transition-colors ${
              currentPath === to
                ? 'bg-[#D9FF43] text-[#171717]'
                : 'text-[#171717] hover:bg-[#D9FF43]/30'
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </motion.div>
  )
}
