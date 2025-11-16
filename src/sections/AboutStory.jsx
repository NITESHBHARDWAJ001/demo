import SectionHeader from '../modules/SectionHeader'
import Counter from '../modules/Counter'
import { motion } from 'framer-motion'
import { fadeIn } from '../utils/animations'

export default function AboutStory() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeader
        eyebrow="Story"
        title="Craft, clarity, and momentum"
        subtitle="Simple but cinematic storytelling with measurable impact."
      />
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <motion.div variants={fadeIn(0)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} className="glass rounded-2xl p-8 border border-white/10">
          <p className="text-slate-300">We build at the intersection of design and engineering. Our teams operate with high ownership, clear communication, and a bias for action. We love elegant systems and pixel-perfect interfaces.</p>
          <p className="text-slate-300 mt-4">Our process blends discovery, prototyping, and iterative delivery—resulting in experiences that feel effortless and outcomes that matter.</p>
        </motion.div>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={20}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Global Clients</div>
          </div>
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={50}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Completed Projects</div>
          </div>
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={5}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Years of Excellence</div>
          </div>
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={15}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Developers & Designers</div>
          </div>
        </div>
      </div>
    </section>
  )
}
