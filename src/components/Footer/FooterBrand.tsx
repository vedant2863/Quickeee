import { Link } from 'react-router-dom'

export default function FooterBrand() {
  return (
    <Link
      to="/"
      className="font-display text-lg font-bold tracking-tight text-[#171717]"
      aria-label="Quickeee home"
    >
      Quickeee<span className="text-[#D9FF43]">.</span>
    </Link>
  )
}
