import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import CartButton from './CartButton'
import Logo from './Logo'
import MobileMenu, { MobileMenuToggle } from './MobileMenu'
import NavLinks, { type NavLinkItem } from './NavLinks'

const links: NavLinkItem[] = [
  { to: '/', label: 'Shop' },
  { to: '/bag', label: 'Bag' },
  { to: '/coupons', label: 'Coupons' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E4DC] bg-[#F8F7F0]">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Logo />
        <NavLinks links={links} currentPath={location.pathname} />
        <div className="flex items-center gap-3">
          <CartButton />
          <button
            type="button"
            className="rounded-full p-2 transition-colors hover:bg-[#D9FF43] md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <MobileMenuToggle isOpen={menuOpen} />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            links={links}
            currentPath={location.pathname}
            onNavigate={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </header>
  )
}
