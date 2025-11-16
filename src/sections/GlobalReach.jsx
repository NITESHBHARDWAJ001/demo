import SectionHeader from '../modules/SectionHeader'
import { countries } from '../data/countriesData'
import { motion } from 'framer-motion'
import { fadeIn } from '../utils/animations'

export default function GlobalReach() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>
      
      <SectionHeader
        eyebrow="Global Reach"
        title="Delivering across continents"
        subtitle="Trusted by clients in 20+ countries worldwide. From startups to enterprises, we bring excellence everywhere."
      />
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl border border-white/10 p-8 md:p-12"
        >
          {/* Scrolling Countries Container */}
          <div className="overflow-hidden">
            <motion.div
              animate={{
                x: [0, -2000],
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="flex gap-4 whitespace-nowrap"
            >
              {/* Duplicate the array for seamless loop */}
              {[...countries, ...countries].map((country, index) => (
                <motion.div
                  key={`${country.name}-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index % countries.length) * 0.05 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="group inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-cyan-400/50 hover:from-cyan-500/10 hover:to-blue-500/10 transition-all duration-300 cursor-pointer"
                >
                  {/* Animated Flag */}
                  <motion.span
                    className="text-4xl"
                    animate={{
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.1,
                    }}
                  >
                    {country.flag}
                  </motion.span>
                  
                  {/* Country Name */}
                  <span className="text-slate-300 font-medium text-lg group-hover:text-cyan-300 transition-colors">
                    {country.name}
                  </span>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/10"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.4 }}
                className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-2"
              >
                20+
              </motion.div>
              <div className="text-slate-400 text-sm">Countries Served</div>
            </div>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.5 }}
                className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-2"
              >
                500+
              </motion.div>
              <div className="text-slate-400 text-sm">Global Clients</div>
            </div>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.6 }}
                className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent mb-2"
              >
                24/7
              </motion.div>
              <div className="text-slate-400 text-sm">Support Available</div>
            </div>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.7 }}
                className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent mb-2"
              >
                100%
              </motion.div>
              <div className="text-slate-400 text-sm">Client Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
