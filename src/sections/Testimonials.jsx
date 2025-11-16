import SectionHeader from '../modules/SectionHeader'
import { testimonials } from '../data/testimonials'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const next = () => setIndex((p) => (p + 1) % testimonials.length)
  const prev = () => setIndex((p) => (p - 1 + testimonials.length) % testimonials.length)
  const t = testimonials[index]

  return (
    <section className="py-16 md:py-24">
      <SectionHeader
        eyebrow="Testimonials"
        title="What clients say"
        subtitle="Premium UI, robust engineering, and smooth collaboration."
      />
      <div className="container max-w-3xl mx-auto">
        <div className="relative glass rounded-2xl p-10 border border-white/10">
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover" />
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-slate-400 text-sm">{t.role}</div>
              </div>
            </div>
            <p className="mt-6 text-xl text-slate-200">“{t.quote}”</p>
          </motion.div>
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4">
            <button onClick={prev} className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20">‹</button>
            <button onClick={next} className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20">›</button>
          </div>
        </div>
      </div>
    </section>
  )
}
