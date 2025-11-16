import React from 'react'
import { motion } from 'framer-motion'

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: '🎯',
      title: 'Results-Driven',
      description: 'Every decision backed by data. Every design optimized for conversion. Your success is our metric.',
      color: 'from-cyan-500 to-blue-600',
      stats: '250% avg ROI increase'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Rapid development without compromising quality. Launch in weeks, not months.',
      color: 'from-violet-500 to-purple-600',
      stats: '3x faster delivery'
    },
    {
      icon: '🛡️',
      title: 'Enterprise Security',
      description: 'Bank-level encryption, GDPR compliant, and security-first architecture built into every project.',
      color: 'from-emerald-500 to-teal-600',
      stats: '99.99% uptime SLA'
    },
    {
      icon: '🤝',
      title: 'True Partnership',
      description: 'We don\'t just deliver and disappear. Ongoing support, optimization, and growth strategies included.',
      color: 'from-orange-500 to-red-600',
      stats: '100% client retention'
    }
  ]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium mb-6">
            🏆 Why Choose Us
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Not Just Another Agency
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              We're Your Growth Partner
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            While others promise the moon, we deliver measurable results. Here's what sets us apart in a crowded market.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="glass rounded-3xl p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all relative overflow-hidden h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${reason.color} text-4xl mb-6 shadow-lg`}>
                    {reason.icon}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 transition-all duration-300">
                    {reason.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                    {reason.description}
                  </p>
                  
                  <div className={`inline-block px-4 py-2 bg-gradient-to-r ${reason.color} bg-opacity-10 rounded-full`}>
                    <span className="text-sm font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {reason.stats}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass rounded-3xl p-12 border border-white/10 text-center max-w-4xl mx-auto relative overflow-hidden"
        >
          <motion.div
            className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          
          <div className="relative z-10">
            <div className="text-6xl mb-6">✅</div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Our 30-Day Satisfaction Guarantee
            </h3>
            <p className="text-xl text-gray-300 leading-relaxed">
              Not happy with our work? Get a <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 font-bold">full refund</span> within the first 30 days. 
              No questions asked. That's how confident we are in delivering exceptional results.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
