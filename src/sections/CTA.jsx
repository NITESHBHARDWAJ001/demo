import { motion } from 'framer-motion'
import { fadeIn } from '../utils/animations'

export default function CTA() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          variants={fadeIn(0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="rounded-3xl p-10 md:p-14 bg-gradient-to-r from-accent/20 to-cyanAccent/20 border border-white/10 text-center"
        >
          <h3 className="h3">Let’s Build Something Amazing Together</h3>
          <p className="p-lg mt-3">Premium design and engineering for international brands.</p>
          <div className="mt-6">
            <a href="/contact" className="btn-primary">Start a Project</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
