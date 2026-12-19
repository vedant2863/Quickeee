import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link
      to="/"
      className="font-display text-2xl font-bold tracking-tight text-[#171717] hover:text-[#171717]"
      aria-label="Quickeee home"
    >
      Quickeee<span className="text-[#D9FF43]">.</span>
    </Link>
  )
}
