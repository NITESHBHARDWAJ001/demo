import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'

// Unique magnetic text reveal with fluid morphing shapes
const FluidShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)',
          filter: 'blur(60px)',
          marginLeft: '-144px',
          marginTop: '-144px',
        }}
        animate={{
          scale: [1, 1.4, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

// Magnetic floating cards
const MagneticCard = ({ children, index }) => {
  const [isHovered, setIsHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 150 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set((e.clientX - centerX) * 0.1)
    mouseY.set((e.clientY - centerY) * 0.1)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="glass rounded-3xl p-8 border border-white/10 relative overflow-hidden group cursor-pointer"
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-accent/20 to-cyanAccent/20 opacity-0 group-hover:opacity-100"
        transition={{ duration: 0.3 }}
      />
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <FluidShapes />
      
      <div className="container relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Unique split text reveal */}
          <motion.div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] mb-8"
            >
              {['CRAFT', 'DIGITAL', 'MAGIC'].map((word, i) => (
                <motion.div
                  key={word}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-block w-full"
                >
                  <span className="bg-gradient-to-r from-white via-cyanAccent to-accent bg-clip-text text-transparent">
                    {word}
                  </span>
                  <motion.div
                    className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-accent via-cyanAccent to-purple-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: i === 2 ? 1 : 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  />
                </motion.div>
              ))}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto"
            >
              We transform ideas into exceptional digital experiences through innovation, design excellence, and cutting-edge technology
            </motion.p>
          </motion.div>

          {/* Unique 3-card magnetic grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            <MagneticCard index={0}>
              <div className="relative z-10">
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold mb-2">Lightning Fast</h3>
                <p className="text-slate-400">Blazing performance that converts</p>
              </div>
            </MagneticCard>
            
            <MagneticCard index={1}>
              <div className="relative z-10">
                <div className="text-5xl mb-4">🎨</div>
                <h3 className="text-2xl font-bold mb-2">Design First</h3>
                <p className="text-slate-400">Pixel-perfect craftsmanship</p>
              </div>
            </MagneticCard>
            
            <MagneticCard index={2}>
              <div className="relative z-10">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold mb-2">Scale Ready</h3>
                <p className="text-slate-400">Built for global growth</p>
              </div>
            </MagneticCard>
          </motion.div>

          {/* Unique CTA with morphing button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex justify-center gap-6 flex-wrap"
          >
            <motion.a
              href="/contact"
              className="group relative px-8 py-4 rounded-full overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent via-cyanAccent to-purple-500"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              />
              <span className="relative z-10 text-white font-bold text-lg flex items-center gap-2">
                Start Your Project
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.a>
            
            <motion.a
              href="/services"
              className="px-8 py-4 rounded-full border-2 border-white/20 backdrop-blur-sm font-bold text-lg hover:border-cyanAccent hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Services
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
