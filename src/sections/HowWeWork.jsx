import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Process step card
const ProcessStep = ({ number, title, description, icon, color, index }) => {
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [50, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative"
    >
      <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        className="glass rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all relative overflow-hidden group cursor-pointer h-full"
      >
        {/* Glowing background on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
        
        {/* Step number */}
        <div className="relative z-10">
          <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${color} text-white font-black text-2xl mb-6 shadow-lg`}>
            {number}
          </div>
          
          {/* Icon */}
          <div className="text-5xl mb-4">{icon}</div>
          
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 transition-all duration-300">
            {title}
          </h3>
          
          <p className="text-gray-400 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Decorative corner */}
        <motion.div
          className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
        />
      </motion.div>
    </motion.div>
  )
}

export default function HowWeWork() {
  const processes = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'We dive deep into your vision, goals, and challenges. Every great project starts with understanding your unique story and audience.',
      icon: '🎯',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      number: '02',
      title: 'Design & Prototyping',
      description: 'Our designers craft pixel-perfect experiences that don\'t just look beautiful—they convert. Wireframes, mockups, and interactive prototypes bring ideas to life.',
      icon: '🎨',
      color: 'from-violet-500 to-purple-600'
    },
    {
      number: '03',
      title: 'Development & Engineering',
      description: 'Clean code, scalable architecture, and cutting-edge tech stack. Our developers build with precision, performance, and future growth in mind.',
      icon: '⚡',
      color: 'from-emerald-500 to-teal-600'
    },
    {
      number: '04',
      title: 'Testing & Refinement',
      description: 'Rigorous testing across devices, browsers, and real-world scenarios. We obsess over details until everything is flawless.',
      icon: '🔬',
      color: 'from-orange-500 to-red-600'
    },
    {
      number: '05',
      title: 'Launch & Optimization',
      description: 'Your project goes live with confidence. But we don\'t stop there—continuous monitoring, optimization, and support ensure long-term success.',
      icon: '🚀',
      color: 'from-fuchsia-500 to-pink-600'
    },
    {
      number: '06',
      title: 'Growth & Scale',
      description: 'As you grow, we grow with you. New features, performance improvements, and strategic enhancements keep you ahead of the curve.',
      icon: '📈',
      color: 'from-indigo-500 to-blue-600'
    }
  ]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-medium mb-6">
            ⚙️ Our Process
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            From Idea to Impact
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              How We Make Magic Happen
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A proven methodology refined through hundreds of successful projects. Transparent, collaborative, and designed to exceed expectations at every step.
          </p>
        </motion.div>

        {/* Process grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processes.map((process, index) => (
            <ProcessStep key={process.number} {...process} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass rounded-3xl p-12 border border-white/10 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-400 mb-8">
              Let's turn your vision into reality. Schedule a free consultation and discover what's possible.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -12px rgba(6, 182, 212, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-bold text-lg rounded-full shadow-xl shadow-blue-500/30 transition-all"
            >
              Let's Talk
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
