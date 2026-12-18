import { motion } from 'motion/react'

export default function HeroSection() {
  return (
    <section className="bg-[#F8F7F0] pt-10 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-3">
          {/* Eyebrow tag */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex"
          >
            <span className="bg-[#D9FF43] text-[#171717] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              New drops every week
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold text-[clamp(2.4rem,6vw,5rem)] leading-[1.0] tracking-tight text-[#171717] max-w-3xl"
          >
            GOOD FINDS.
            <br />
            <span className="relative inline-block">
              BETTER
              <span
                className="relative z-10 ml-3 text-[#171717]"
                aria-hidden="true"
              >
                VIBES
              </span>
              <span
                className="absolute bottom-1 left-0 w-full h-3 bg-[#D9FF43] -z-0 -rotate-1"
                aria-hidden="true"
              />
              <span className="sr-only"> VIBES</span>
            </span>
            <span>.</span>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-[#6B7280] text-base sm:text-lg max-w-lg"
          >
            Curated finds for people with taste. Free delivery above ₹999.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
