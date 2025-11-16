import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import SectionHeader from '../modules/SectionHeader'
import { FaRocket, FaChartLine, FaLightbulb, FaMagnet, FaChevronRight, FaChevronDown } from 'react-icons/fa'

const goals = [
  {
    id: 1,
    title: 'Motivate',
    icon: FaRocket,
    gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
    glowColor: 'cyan-500',
    bgGradient: 'from-cyan-500/90 to-blue-600/90',
    content: 'Transform your vision into reality with cutting-edge technology. We help brands inspire their teams, customers, and stakeholders through innovative digital products that drive engagement and growth.',
    emoji: '🚀'
  },
  {
    id: 2,
    title: 'Grow',
    icon: FaChartLine,
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    glowColor: 'emerald-500',
    bgGradient: 'from-emerald-500/90 to-teal-600/90',
    content: 'Scale your business with robust systems designed for growth. From infrastructure optimization to strategic consulting, we build the foundation for sustainable expansion in competitive markets.',
    emoji: '📈'
  },
  {
    id: 3,
    title: 'Inspire',
    icon: FaLightbulb,
    gradient: 'from-purple-500 via-fuchsia-600 to-pink-600',
    glowColor: 'purple-500',
    bgGradient: 'from-purple-500/90 to-fuchsia-600/90',
    content: 'Create memorable experiences that resonate with your audience. Our design-led approach ensures every touchpoint reflects your brand excellence and leaves a lasting impression.',
    emoji: '💡'
  },
  {
    id: 4,
    title: 'Attract',
    icon: FaMagnet,
    gradient: 'from-orange-500 via-amber-600 to-yellow-600',
    glowColor: 'orange-500',
    bgGradient: 'from-orange-500/90 to-amber-600/90',
    content: 'Stand out in crowded markets with exceptional digital presence. We craft premium interfaces and seamless experiences that convert visitors into loyal customers.',
    emoji: '🧲'
  }
]

export default function GoalsAccordion() {
  const [openId, setOpenId] = useState(1)

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-black" />
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
        
        {/* Floating Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>
      
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            What do you want to achieve?
          </h2>
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto">
            Select your goal and discover how we can help transform your business
          </p>
        </motion.div>
        
        {/* Accordion */}
        <div className="max-w-5xl mx-auto space-y-5">
          {goals.map((goal, index) => {
            const isOpen = openId === goal.id
            
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${goal.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10`} />
                
                <motion.div
                  className={`overflow-hidden rounded-2xl md:rounded-3xl border-2 transition-all duration-500 cursor-pointer ${
                    isOpen 
                      ? `bg-gradient-to-r ${goal.gradient} shadow-2xl border-white/30` 
                      : `bg-gradient-to-r ${goal.bgGradient} hover:border-white/20 border-white/10`
                  }`}
                  whileHover={{ scale: isOpen ? 1 : 1.01 }}
                  onClick={() => setOpenId(isOpen ? null : goal.id)}
                >
                  {/* Header */}
                  <motion.div 
                    className="flex items-center justify-between p-5 md:p-8 lg:p-10"
                    whileHover={{ x: isOpen ? 0 : 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-4 md:gap-6 flex-1">
                      {/* Icon */}
                      <motion.div
                        animate={{
                          rotate: isOpen ? 360 : 0,
                          scale: isOpen ? 1.15 : 1,
                        }}
                        transition={{ duration: 0.5, type: 'spring' }}
                        className="text-4xl md:text-5xl lg:text-6xl flex-shrink-0"
                      >
                        {goal.emoji}
                      </motion.div>
                      
                      {/* Title */}
                      <h3 className={`text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white transition-all duration-300 ${
                        isOpen ? 'drop-shadow-lg' : ''
                      }`}>
                        {goal.title}
                      </h3>
                    </div>
                    
                    {/* Chevron */}
                    <motion.div
                      animate={{ 
                        rotate: isOpen ? 180 : 0,
                        scale: isOpen ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-white text-2xl md:text-3xl lg:text-4xl flex-shrink-0"
                    >
                      <FaChevronDown />
                    </motion.div>
                  </motion.div>
                  
                  {/* Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          className="px-6 md:px-10 pb-8 md:pb-10 pt-2"
                        >
                          {/* Divider */}
                          <div className="w-full h-px bg-white/20 mb-6" />
                          
                          {/* Content Text */}
                          <p className="text-white text-lg md:text-xl leading-relaxed mb-6 font-medium">
                            {goal.content}
                          </p>
                          
                          {/* Action Button */}
                          <motion.button
                            whileHover={{ scale: 1.05, x: 5 }}
                            whileTap={{ scale: 0.95 }}
                            className="group/btn flex items-center gap-3 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all"
                          >
                            <span>Learn More</span>
                            <FaChevronRight className="text-sm group-hover/btn:translate-x-1 transition-transform" />
                          </motion.button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
                
                {/* Bottom Glow Line */}
                {isOpen && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    exit={{ scaleX: 0 }}
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-3/4 bg-gradient-to-r ${goal.gradient} rounded-full blur-sm`}
                  />
                )}
              </motion.div>
            )
          })}
        </div>
        
        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 text-lg mb-6">
            Ready to achieve your goals?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
