import { motion } from 'framer-motion'
import { useState } from 'react'

export default function InteractiveDemo() {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-slate-900/30 to-transparent">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="relative rounded-3xl overflow-hidden border border-white/10"
            style={{
              background: 'linear-gradient(135deg, rgba(15,15,15,0.9) 0%, rgba(30,41,59,0.9) 100%)',
            }}
          >
            <div className="grid lg:grid-cols-2 gap-8 p-10 md:p-16 items-center">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-6xl font-bold leading-tight"
                >
                  <span className="block">Hover me!</span>
                  <span className="block mt-2">And then star</span>
                  <span className="block mt-2 bg-gradient-to-r from-accent to-cyanAccent bg-clip-text text-transparent">
                    React Bits
                  </span>
                  <span className="block mt-2">on GitHub,</span>
                  <span className="block mt-2 text-slate-400">or else...</span>
                </motion.h2>
                
                <div className="mt-8 flex gap-4">
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener"
                    className="btn-primary"
                  >
                    ⭐ Start Your Project
                  </a>
                  <a 
                    href="/projects" 
                    className="btn-secondary"
                  >
                    See Our Work →
                  </a>
                </div>
              </div>
              
              <motion.div
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="relative"
              >
                {/* Animated visual circle with orbiting elements */}
                <div className="relative h-80 flex items-center justify-center">
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(59,130,246,0.05) 70%)',
                    }}
                    animate={{
                      scale: isHovered ? 1.1 : 1,
                      opacity: isHovered ? 1 : 0.6,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <motion.div
                    className="relative z-10 h-48 w-48 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl"
                    animate={{
                      scale: isHovered ? 1.2 : 1,
                      rotate: isHovered ? 180 : 0,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="text-center text-white">
                      <motion.div
                        className="text-5xl font-bold"
                        animate={{ scale: isHovered ? 1.2 : 1 }}
                      >
                        {isHovered ? '🚀' : '👋'}
                      </motion.div>
                      <div className="mt-2 text-sm font-semibold">
                        {isHovered ? 'Let\'s Go!' : 'Hover Me'}
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Orbiting stars */}
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2"
                      style={{
                        width: 20,
                        height: 20,
                        marginLeft: -10,
                        marginTop: -10,
                        transformOrigin: `120px 0px`,
                      }}
                      animate={{
                        rotate: isHovered ? angle + 360 : angle,
                      }}
                      transition={{ duration: 2, ease: 'easeOut' }}
                    >
                      <motion.div
                        className="text-2xl"
                        animate={{
                          scale: isHovered ? [1, 1.5, 1] : 1,
                        }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      >
                        ⭐
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
