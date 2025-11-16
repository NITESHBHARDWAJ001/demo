import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionHeader from '../modules/SectionHeader'

const visionItems = [
  {
    id: 1,
    title: 'Web Development',
    desc: 'Building and maintaining websites and web applications with modern frameworks and best practices for performance.',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 2,
    title: 'Modern Technologies',
    desc: 'Leveraging cutting-edge tools and frameworks to create scalable, maintainable, and future-proof solutions.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 3,
    title: 'Digital Experiences',
    desc: 'Creating engaging digital experiences through deep user research, modern design principles, and seamless interactions.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 4,
    title: 'Responsive Design',
    desc: 'Ensuring flawless experiences across all devices - from mobile phones to desktop workstations.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 5,
    title: 'Business Growth',
    desc: 'Strategic solutions that drive measurable business outcomes and sustainable competitive advantages.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 6,
    title: 'Future Innovations',
    desc: 'Embracing emerging technologies like AI, progressive web apps, and next-gen architectures for tomorrow\'s challenges.',
    color: 'from-indigo-500 to-purple-500'
  }
]

// Parallax vision card
const VisionCard = ({ item, index, side }) => {
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [side === 'left' ? 50 : -50, side === 'left' ? -50 : 50])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  
  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      initial={{ opacity: 0, x: side === 'left' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="relative group"
    >
      <div className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
        {/* Number badge with gradient */}
        <motion.div
          className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold mb-4`}
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          {item.id}
        </motion.div>
        
        <h3 className="font-semibold text-xl mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
          {item.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed">
          {item.desc}
        </p>
        
        {/* Gradient glow on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none`} />
      </div>
    </motion.div>
  )
}

// 3D Robot with enhanced animations
const TechVisual = () => {
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])
  
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative w-full max-w-md mx-auto"
    >
      <motion.div
        className="relative"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative h-80 flex items-center justify-center">
          {/* Orbiting rings */}
          <motion.div
            className="absolute inset-0"
            style={{ rotate }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-blue-500/20" />
          </motion.div>
          
          <motion.div
            className="absolute inset-0"
            style={{ rotate: useTransform(rotate, (r) => -r) }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-cyan-500/20" />
          </motion.div>
          
          {/* Robot SVG */}
          <svg viewBox="0 0 200 300" className="w-full h-full relative z-10">
            {/* Robot body */}
            <motion.rect
              x="60" y="140" width="80" height="100" rx="8"
              fill="url(#techGrad1)" stroke="#38BDF8" strokeWidth="2"
              animate={{ y: [140, 135, 140] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Robot head */}
            <motion.rect
              x="70" y="80" width="60" height="60" rx="12"
              fill="url(#techGrad2)" stroke="#3B82F6" strokeWidth="2"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ transformOrigin: '100px 110px' }}
            />
            
            {/* Eyes */}
            <circle cx="85" cy="105" r="6" fill="#fff" />
            <circle cx="115" cy="105" r="6" fill="#fff" />
            <motion.circle
              cx="85" cy="105" r="3" fill="#3B82F6"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="115" cy="105" r="3" fill="#3B82F6"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
            />
            
            <defs>
              <linearGradient id="techGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="techGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Floating badge */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 rounded-full text-sm font-semibold text-white shadow-lg"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            Built with Excellence
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Vision() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent overflow-hidden">
      <div className="container">
        <SectionHeader
          eyebrow="Vision"
          title="Vision WebDesino"
          subtitle="Our comprehensive approach to digital excellence"
        />
        
        <div className="grid lg:grid-cols-3 gap-8 items-start mt-12">
          {/* Left column with parallax */}
          <div className="space-y-6">
            {visionItems.slice(0, 3).map((item, i) => (
              <VisionCard key={item.id} item={item} index={i} side="left" />
            ))}
          </div>

          {/* Center visual with scroll effects */}
          <div className="flex items-center justify-center lg:pt-12">
            <TechVisual />
          </div>

          {/* Right column with parallax */}
          <div className="space-y-6">
            {visionItems.slice(3, 6).map((item, i) => (
              <VisionCard key={item.id} item={item} index={i} side="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
