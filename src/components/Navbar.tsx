import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useStore } from '../store/useStore'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const totalItems = useStore((s) => s.totalItemCount())
  const location = useLocation()

  const links = [
    { to: '/', label: 'Shop' },
    { to: '/bag', label: 'Bag' },
    { to: '/coupons', label: 'Coupons' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F0] border-b border-[#E5E4DC]">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="font-display font-bold text-2xl tracking-tight text-[#171717] hover:text-[#171717]"
          aria-label="Quickeee home"
        >
          Quickeee<span className="text-[#D9FF43]">.</span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === to
                  ? 'text-[#171717] underline underline-offset-4 decoration-[#D9FF43] decoration-2'
                  : 'text-[#6B7280] hover:text-[#171717]'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right side: bag icon + mobile menu button */}
        <div className="flex items-center gap-3">
          {/* Bag icon with count badge */}
          <Link
            to="/bag"
            className="relative p-2 rounded-full hover:bg-[#D9FF43] transition-colors"
            aria-label={`Shopping bag, ${totalItems} item${totalItems !== 1 ? 's' : ''}`}
          >
            <ShoppingBag size={22} strokeWidth={1.75} />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-[#D9FF43] text-[#171717] text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none"
                  aria-hidden="true"
                >
                  {totalItems > 99 ? '99+' : totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-[#D9FF43] transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-b border-[#E5E4DC] bg-[#F8F7F0]"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 px-2 text-base font-medium rounded-lg transition-colors ${
                    location.pathname === to
                      ? 'bg-[#D9FF43] text-[#171717]'
                      : 'text-[#171717] hover:bg-[#D9FF43]/30'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
