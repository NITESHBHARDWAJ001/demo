import { motion } from 'framer-motion'
import { fadeIn } from '../utils/animations'

export default function SectionHeader({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`container ${center ? 'text-center' : ''} mb-10`}>
      {eyebrow && (
        <motion.div
          variants={fadeIn(0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="text-cyanAccent uppercase tracking-widest text-[11px] font-semibold mb-3"
        >
          {eyebrow}
        </motion.div>
      )}
      <motion.h2
        variants={fadeIn(0.05)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        className="h2"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeIn(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="p-lg mt-4 max-w-3xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
