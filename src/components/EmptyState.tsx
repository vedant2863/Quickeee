import type { ReactNode } from 'react'
import { motion } from 'motion/react'

interface EmptyStateProps {
  /** Large emoji or icon shown above the title */
  icon?: ReactNode
  title: string
  description?: string
  /** Optional CTA rendered below the description */
  action?: ReactNode
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center text-center px-4 py-20 gap-4"
      role="status"
      aria-label={title}
    >
      {icon && (
        <span className="text-6xl leading-none select-none" aria-hidden="true">
          {icon}
        </span>
      )}

      <h2 className="font-display text-2xl font-bold text-[#171717]">{title}</h2>

      {description && (
        <p className="text-[#6B7280] text-base max-w-xs leading-relaxed">
          {description}
        </p>
      )}

      {action && <div className="mt-2">{action}</div>}
    </motion.div>
  )
}
