import React from 'react'
import { motion } from 'framer-motion'

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Animated background gradients */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-blue-600/30 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-500/30 to-fuchsia-600/30 rounded-full blur-3xl"
              animate={{
                x: [0, -100, 0],
                y: [0, -50, 0],
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 glass border border-white/10 rounded-3xl p-12 md:p-20 text-center">
            {/* Floating emojis */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                className="absolute top-10 left-10 text-4xl"
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ✨
              </motion.div>
              <motion.div
                className="absolute top-20 right-20 text-4xl"
                animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              >
                🚀
              </motion.div>
              <motion.div
                className="absolute bottom-20 left-1/4 text-4xl"
                animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                💡
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium mb-6">
                🎯 Ready to Make an Impact?
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
            >
              Your Next Big Idea
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                Deserves Our Best Work
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Whether you're a startup with a bold vision or an enterprise seeking digital transformation, 
              we're here to turn your ambitious goals into reality. Let's create something extraordinary together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-6"
            >
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05, boxShadow: '0 25px 50px -12px rgba(59, 130, 246, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-bold text-lg rounded-full overflow-hidden shadow-2xl shadow-blue-500/20"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Schedule Free Consultation
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.a>

              <motion.a
                href="/projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all"
              >
                View Our Portfolio
              </motion.a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-500"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">✅</span>
                <span className="text-sm">No Contracts Required</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <span className="text-sm">Fast Response Time</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔒</span>
                <span className="text-sm">100% Confidential</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Social proof footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 text-sm mb-6">TRUSTED BY LEADING BRANDS ACROSS THE GLOBE</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            {[
              { emoji: '🏢', name: 'Fortune 500' },
              { emoji: '🚀', name: 'Y Combinator' },
              { emoji: '💼', name: 'Enterprise' },
              { emoji: '🎯', name: 'Startups' },
              { emoji: '⚡', name: 'Tech Giants' }
            ].map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <span className="text-3xl">{brand.emoji}</span>
                <span className="text-xs text-gray-600">{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
