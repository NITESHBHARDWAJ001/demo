import SectionHeader from '../modules/SectionHeader'
import { projects } from '../data/projects'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer } from '../utils/animations'
import { useState } from 'react'

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section className="py-16 md:py-24">
      <SectionHeader
        eyebrow="Our Success Stories"
        title="Cinematic case studies across industries"
        subtitle="Outcomes that move metrics, experiences that feel premium."
      />
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        className="container grid md:grid-cols-2 gap-8"
      >
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            variants={fadeIn(i * 0.05)}
            onHoverStart={() => setHoveredId(p.id)}
            onHoverEnd={() => setHoveredId(null)}
            className="group relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50">
              <div className="relative h-72 overflow-hidden">
                <motion.img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover"
                  animate={{
                    scale: hoveredId === p.id ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                />
                {/* Glass overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"
                  animate={{
                    opacity: hoveredId === p.id ? 0.9 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.div
                  animate={{ y: hoveredId === p.id ? -4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="font-display text-2xl font-semibold text-white mb-2">
                    {p.title}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.stack.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="text-slate-300 text-sm flex items-center gap-2">
                    <span className="text-cyanAccent">📍</span>
                    {p.country}
                  </div>
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: hoveredId === p.id ? 1 : 0,
                      height: hoveredId === p.id ? 'auto' : 0,
                    }}
                    className="mt-3 text-green-400 font-medium text-sm overflow-hidden"
                  >
                    ✓ {p.result}
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
