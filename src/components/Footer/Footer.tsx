import FooterBrand from './FooterBrand'
import FooterBottom from './FooterBottom'
import FooterLinks from './FooterLinks'

export default function Footer() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E4DC] bg-[#F8F7F0] shadow-[0_-4px_16px_rgba(23,23,23,0.04)]">
      <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <FooterBrand />
          <FooterLinks />
        </div>
        <FooterBottom name="Vedant" />
      </div>
    </footer>
  )
}
