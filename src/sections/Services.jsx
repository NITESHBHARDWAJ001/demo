import SectionHeader from '../modules/SectionHeader'
import { services } from '../data/services'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer } from '../utils/animations'
import { WebDevIcon, MobileIcon, UIUXIcon, AIMLIcon, CloudIcon, AutomationIcon } from '../modules/ServiceIcons'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

const iconMap = {
  web: WebDevIcon,
  mobile: MobileIcon,
  uiux: UIUXIcon,
  aiml: AIMLIcon,
  cloud: CloudIcon,
  automation: AutomationIcon,
}

const serviceRouteMap = {
  1: 'web-development',
  2: 'mobile-apps',
  3: 'uiux-design',
  4: 'ai-ml',
  5: 'cloud-devops',
  6: 'automation',
  7: 'consulting',
  8: 'product-engineering',
  9: 'devops',
}

export default function Services() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeader
        eyebrow="Services"
        title="Full-stack capabilities for modern products"
        subtitle="Engineering, design, and operations to accelerate outcomes."
      />
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        className="container grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((s, i) => {
          const IconComponent = iconMap[s.icon]
          const serviceRoute = serviceRouteMap[s.id]
          
          return (
            <Link
              key={s.id}
              to={`/services/${serviceRoute}`}
            >
              <motion.div
                variants={fadeIn(i * 0.05)}
                whileHover={{ scale: 1.03, y: -4 }}
                className="group relative glass rounded-2xl border border-white/10 p-6 overflow-hidden cursor-pointer h-full"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className="flex items-start gap-4">
                    {IconComponent ? (
                      <div className="text-accent flex-shrink-0">
                        <IconComponent />
                      </div>
                    ) : (
                      <div className="text-4xl flex-shrink-0">{s.icon}</div>
                    )}
                    <div className="flex-1">
                      <div className="font-semibold text-lg group-hover:text-cyanAccent transition-colors mb-1">
                        {s.title}
                      </div>
                      <p className="text-slate-400 text-sm">{s.desc}</p>
                    </div>
                  </div>
                  
                  {/* Learn More Link */}
                  <div className="mt-4 flex items-center gap-2 text-cyan-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn More</span>
                    <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                
                {/* Animated corner accent */}
                <motion.div 
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-0 blur-2xl group-hover:opacity-30 transition-opacity duration-500`}
                />
              </motion.div>
            </Link>
          )
        })}
      </motion.div>
    </section>
  )
}
