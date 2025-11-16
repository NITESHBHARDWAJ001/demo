import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaRocket, FaArrowRight, FaChartLine, FaTrophy, FaUsers, FaStar } from 'react-icons/fa'

export default function JourneyCTA() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/50 via-blue-950/50 to-purple-950/50" />
        
        {/* Floating Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl border border-white/20 p-12 md:p-16 text-center relative overflow-hidden"
          >
            {/* Decorative Elements */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-2xl"
            />
            
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-pink-500/10 rounded-full blur-2xl"
            />
            
            <div className="relative">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 1, delay: 0.2 }}
                className="inline-block mb-6"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-cyan-500/50">
                  <FaRocket className="text-white text-5xl" />
                </div>
              </motion.div>
              
              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-black text-white mb-6"
              >
                See Our Journey
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  & Be Part of It
                </span>
              </motion.h2>
              
              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8"
              >
                From humble beginnings to transforming businesses globally. 
                Discover how we've grown, the milestones we've achieved, 
                and the incredible clients who trusted us along the way.
              </motion.p>
              
              {/* Stats Preview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 max-w-4xl mx-auto"
              >
                <div className="glass rounded-2xl p-4 border border-white/10 hover:border-cyan-400/50 transition-all">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-1"
                  >
                    7+
                  </motion.div>
                  <div className="text-slate-400 text-sm flex items-center justify-center gap-1">
                    <FaChartLine className="text-cyan-400" />
                    Years Growth
                  </div>
                </div>
                
                <div className="glass rounded-2xl p-4 border border-white/10 hover:border-purple-400/50 transition-all">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-1"
                  >
                    500+
                  </motion.div>
                  <div className="text-slate-400 text-sm flex items-center justify-center gap-1">
                    <FaUsers className="text-purple-400" />
                    Happy Clients
                  </div>
                </div>
                
                <div className="glass rounded-2xl p-4 border border-white/10 hover:border-emerald-400/50 transition-all">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent mb-1"
                  >
                    1000+
                  </motion.div>
                  <div className="text-slate-400 text-sm flex items-center justify-center gap-1">
                    <FaTrophy className="text-emerald-400" />
                    Projects Done
                  </div>
                </div>
                
                <div className="glass rounded-2xl p-4 border border-white/10 hover:border-yellow-400/50 transition-all">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent mb-1"
                  >
                    50+
                  </motion.div>
                  <div className="text-slate-400 text-sm flex items-center justify-center gap-1">
                    <FaStar className="text-yellow-400" />
                    Awards Won
                  </div>
                </div>
              </motion.div>
              
              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link to="/our-journey">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center gap-3"
                  >
                    <FaRocket className="text-xl" />
                    <span>Explore Our Journey</span>
                    <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
                
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-xl bg-white/5 border border-white/20 text-white font-bold text-lg hover:bg-white/10 hover:border-white/30 transition-all flex items-center gap-3"
                  >
                    <span>Join Our Story</span>
                    <FaArrowRight className="text-sm" />
                  </motion.button>
                </Link>
              </motion.div>
              
              {/* Testimonial Snippet */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="mt-12 pt-8 border-t border-white/10"
              >
                <p className="text-slate-400 italic text-lg">
                  "Witnessing WebDesino's journey from a small team to an industry leader 
                  has been incredible. Their growth mirrors the success they bring to every client."
                </p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xl">
                    👨‍💼
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold">Michael Chen</div>
                    <div className="text-slate-500 text-sm">CEO, TechVentures Inc.</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Floating Cards */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🎯',
                title: 'Our Mission',
                desc: 'Transforming ideas into digital excellence',
                color: 'from-cyan-500 to-blue-600',
                delay: 0.2,
              },
              {
                icon: '🌟',
                title: 'Our Vision',
                desc: 'Leading global innovation in tech solutions',
                color: 'from-purple-500 to-pink-600',
                delay: 0.3,
              },
              {
                icon: '💡',
                title: 'Our Values',
                desc: 'Excellence, integrity, and client success',
                color: 'from-emerald-500 to-teal-600',
                delay: 0.4,
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass rounded-2xl border border-white/10 p-6 text-center hover:border-white/30 transition-all"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className={`text-xl font-bold mb-2 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
