import { motion, useReducedMotion } from 'motion/react'

export default function SuccessAnimation() {
  const reducedMotion = useReducedMotion()
  const transition = reducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, duration: 0.85, bounce: 0.08 }

  return (
    <motion.svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Order confirmed"
      className="mx-auto mb-4 size-20 sm:size-24"
    >
      <motion.circle
        cx="32"
        cy="32"
        r="29"
        fill="#D9FF43"
        initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={transition}
      />
      <motion.path
        d="m18 33 9 9 19-20"
        fill="none"
        stroke="#171717"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reducedMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ ...transition, delay: reducedMotion ? 0 : 0.08 }}
      />
    </motion.svg>
  )
}
