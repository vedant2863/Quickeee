import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { motion } from 'motion/react'
import type { ToastItemProps, ToastVariant, ToastVariantStyle } from './types'

const VARIANT_STYLES: Record<ToastVariant, ToastVariantStyle> = {
  success: {
    bg: 'bg-[#171717] text-white',
    icon: <CheckCircle2 size={18} className="shrink-0 text-[#D9FF43]" />,
  },
  error: {
    bg: 'bg-[#FF7043] text-white',
    icon: <AlertCircle size={18} className="shrink-0 text-white" />,
  },
  info: {
    bg: 'bg-[#B8A3FF] text-[#171717]',
    icon: <Info size={18} className="shrink-0 text-[#171717]" />,
  },
}

export default function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const { bg, icon } = VARIANT_STYLES[toast.variant]

  return (
    <motion.div
      role="status"
      aria-label={toast.message}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`pointer-events-auto flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg ${bg}`}
    >
      {icon}
      <span className="flex-1 text-sm font-medium leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-full p-0.5 opacity-70 transition-opacity hover:opacity-100"
      >
        <X size={14} />
      </button>
    </motion.div>
  )
}
