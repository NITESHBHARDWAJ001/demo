import React from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import SectionHeader from '../modules/SectionHeader'
import { services } from '../data/services'

// Magnetic service card with 3D tilt effect
const MagneticServiceCard = ({ service, index }) => {
  const [isHovered, setIsHovered] = React.useState(false)
  const ref = React.useRef(null)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateX = useSpring(useTransform(mouseY, [-100, 100], [5, -5]), { damping: 25, stiffness: 150 })
  const rotateY = useSpring(useTransform(mouseX, [-100, 100], [-5, 5]), { damping: 25, stiffness: 150 })
  
  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }
  
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }
  
  const Icon = service.icon
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
    >
      <Link to={`/services/${service.id}`}>
        <motion.div
          ref={ref}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="relative group h-[420px] cursor-pointer perspective-1000"
        >
          {/* Animated gradient background */}
          <motion.div
            className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl bg-gradient-to-br ${service.color || 'from-blue-500 to-cyan-500'}`}
            animate={isHovered ? { scale: [1, 1.1, 1], rotate: [0, 5, 0] } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          {/* Glass card */}
          <div className="relative h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden">
            {/* Glowing orb */}
            <motion.div
              className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color || 'from-blue-500 to-cyan-500'} rounded-full blur-3xl opacity-0 group-hover:opacity-30`}
              animate={isHovered ? { scale: [1, 1.5, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Icon container with floating animation */}
            <motion.div
              animate={isHovered ? { y: [0, -10, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative z-10 mb-6"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color || 'from-blue-500 to-cyan-500'} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                {typeof Icon === 'string' ? Icon : Icon && <Icon />}
              </div>
            </motion.div>
            
            {/* Title with gradient reveal */}
            <motion.h3
              className="relative z-10 text-2xl font-bold mb-4 text-white"
              style={{ transform: 'translateZ(30px)' }}
            >
              <span className="relative inline-block">
                {service.title}
                <motion.span
                  className={`absolute inset-0 bg-gradient-to-br ${service.color || 'from-blue-500 to-cyan-500'} bg-clip-text text-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  {service.title}
                </motion.span>
              </span>
            </motion.h3>
            
            {/* Description */}
            <p className="relative z-10 text-gray-400 mb-6 leading-relaxed" style={{ transform: 'translateZ(20px)' }}>
              {service.desc || service.description}
            </p>
            
            {/* Arrow with magnetic effect */}
            <motion.div
              className="relative z-10 flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-4 transition-all duration-300"
              style={{ transform: 'translateZ(40px)' }}
            >
              <span>Explore Service</span>
              <motion.svg
                className="w-5 h-5"
                animate={isHovered ? { x: [0, 5, 0] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.div>
            
            {/* Corner accent */}
            <motion.div
              className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color || 'from-blue-500 to-cyan-500'} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
            />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="OUR EXPERTISE"
          title="Digital Solutions That Transform Businesses"
          subtitle="From product strategy to production-grade systems, we deliver cutting-edge engineering across web, mobile, cloud, AI/ML, and beyond."
        />
        
        {/* Unique diagonal grid layout */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service, i) => (
            <MagneticServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
        
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 mb-6">
            Looking for something specific? Let's discuss your unique requirements.
          </p>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300"
            >
              Start Your Project
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
