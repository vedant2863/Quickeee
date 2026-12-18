import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5E4DC] bg-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="font-display font-bold text-xl tracking-tight text-[#171717]"
            aria-label="Quickeee home"
          >
            Quickeee<span className="text-[#D9FF43]">.</span>
          </Link>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex gap-6 text-sm text-[#6B7280]">
              <li>
                <Link to="/" className="hover:text-[#171717] transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/bag" className="hover:text-[#171717] transition-colors">
                  Bag
                </Link>
              </li>
              <li>
                <Link to="/coupons" className="hover:text-[#171717] transition-colors">
                  Coupons
                </Link>
              </li>
            </ul>
          </nav>

          {/* Note */}
          <p className="text-xs text-[#6B7280] text-center sm:text-right">
            Payments are simulated.{' '}
            <span aria-hidden="true">No real money moves.</span>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#6B7280]">
          © {new Date().getFullYear()} Quickeee. Good finds. Better vibes.
        </p>
      </div>
    </footer>
  )
}
