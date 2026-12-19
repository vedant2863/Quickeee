import { ShoppingBag } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useStore } from '../../store/useStore'

export default function CartButton() {
  const totalItems = useStore((state) => state.totalItemCount())

  return (
    <Link
      to="/bag"
      className="relative rounded-full p-2 transition-colors hover:bg-[#D9FF43]"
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
            className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#D9FF43] px-1 text-[10px] font-bold leading-none text-[#171717]"
            aria-hidden="true"
          >
            {totalItems > 99 ? '99+' : totalItems}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  )
}
