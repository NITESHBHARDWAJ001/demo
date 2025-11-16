import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Timeline item component
const TimelineItem = ({ year, title, description, icon, index, isLeft }) => {
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className={`flex items-center gap-8 mb-16 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2, duration: 0.6 }}
        className="flex-1"
      >
        <div className={`glass rounded-3xl p-8 border border-white/10 ${isLeft ? 'text-right' : 'text-left'}`}>
          <span className="text-sm text-blue-400 font-semibold">{year}</span>
          <h3 className="text-2xl font-bold text-white mt-2 mb-3">{title}</h3>
          <p className="text-gray-400 leading-relaxed">{description}</p>
        </div>
      </motion.div>

      {/* Icon */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 + 0.3, type: 'spring', stiffness: 200 }}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl shadow-xl shadow-blue-500/30 relative z-10"
      >
        {icon}
      </motion.div>

      {/* Spacer */}
      <div className="flex-1" />
    </motion.div>
  )
}

export default function OurStory() {
  const timeline = [
    {
      year: '2018',
      title: 'The Spark',
      description: 'It started with a simple idea: what if we could make technology feel human? A small team, a shared vision, and endless cups of coffee.',
      icon: '💡',
      isLeft: true
    },
    {
      year: '2019',
      title: 'First Breakthrough',
      description: 'Our first major client chose us to rebuild their entire digital ecosystem. The success story that put us on the map.',
      icon: '🚀',
      isLeft: false
    },
    {
      year: '2020',
      title: 'Going Global',
      description: 'Pandemic? Challenge accepted. We expanded to remote-first, serving clients across 5 continents without missing a beat.',
      icon: '🌍',
      isLeft: true
    },
    {
      year: '2022',
      title: 'Innovation Lab',
      description: 'Launched our R&D division focusing on AI, Web3, and next-gen experiences. The future was calling.',
      icon: '🔬',
      isLeft: false
    },
    {
      year: '2025',
      title: 'Today & Beyond',
      description: 'Over 500 projects delivered, countless lives touched. But we\'re just getting started. Your story could be next.',
      icon: '✨',
      isLeft: true
    }
  ]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 bg-violet-500/10 border border-violet-500/30 rounded-full text-violet-300 text-sm font-medium mb-6">
            📖 Our Journey
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Every Great Story
            <span className="block bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
              Has a Beginning
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From a garage startup to a global digital powerhouse, here's how passion, perseverance, and a relentless focus on excellence shaped who we are today.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-blue-500/50 to-transparent hidden md:block" />

          {timeline.map((item, index) => (
            <TimelineItem key={item.year} {...item} index={index} />
          ))}
        </div>

        {/* Founder quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 glass rounded-3xl p-10 md:p-16 border border-white/10 max-w-4xl mx-auto text-center relative overflow-hidden"
        >
          <motion.div
            className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          
          <div className="text-6xl mb-6 opacity-20">"</div>
          <p className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-8 relative z-10">
            We don't chase trends—we create them. 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500 font-semibold"> Every project is a chance to push boundaries </span>
            and redefine what's possible in digital.
          </p>
          <div className="flex items-center justify-center gap-4 relative z-10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-3xl">
              👨‍💼
            </div>
            <div className="text-left">
              <div className="text-white font-bold">Alex Rivera</div>
              <div className="text-gray-400 text-sm">Founder & Chief Visionary</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
