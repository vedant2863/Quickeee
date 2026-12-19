interface FooterBottomProps {
  name: string
}

const CURRENT_YEAR = new Date().getFullYear()

export default function FooterBottom({ name }: FooterBottomProps) {
  return (
    <div className="mt-1 text-center text-[10px] leading-4 text-[#6B7280] sm:text-xs">
      <p>© {CURRENT_YEAR} Quickeee. Good finds. Better vibes.</p>
      <p>Payments are simulated. No real money moves.</p>
      <p>Made with ❤️ by {name}</p>
    </div>
  )
}
