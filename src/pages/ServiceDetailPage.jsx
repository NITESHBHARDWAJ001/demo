import { useParams, Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { servicesDetailed } from '../data/servicesDetailed'
import ProjectCard from '../components/ProjectCard'
import TechStackDisplay from '../components/TechStackDisplay'
import ServiceContactForm from '../components/ServiceContactForm'
import { 
  FaArrowLeft, FaCheckCircle, FaStar, FaUsers, 
  FaRocket, FaTrophy, FaChartLine 
} from 'react-icons/fa'
import { useRef } from 'react'

export default function ServiceDetailPage() {
  const { serviceId } = useParams()
  const service = servicesDetailed[serviceId]
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <Link to="/services" className="text-cyan-400 hover:underline">
            ← Back to Services
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className={`absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br ${service.hero.gradient} rounded-full blur-3xl opacity-20 animate-pulse`} />
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br ${service.hero.gradient} rounded-full blur-3xl opacity-20 animate-pulse`} style={{ animationDelay: '1s' }} />
      </div>
      
      {/* Hero Section */}
      <motion.section 
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute top-24 left-4 md:left-8 z-10"
        >
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-all group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
        </motion.div>
        
        <div className="container relative z-10 text-center px-4">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="text-9xl mb-8 inline-block"
          >
            {service.hero.icon}
          </motion.div>
          
          {/* Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6"
          >
            {service.hero.tagline}
          </motion.h1>
          
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h2 className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${service.hero.gradient} bg-clip-text text-transparent`}>
              {service.title}
            </h2>
          </motion.div>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            {service.hero.description}
          </motion.p>
          
          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-xl bg-gradient-to-r ${service.hero.gradient} text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all`}
            >
              Start Your Project
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all"
            >
              View Projects
            </motion.a>
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {Object.entries(service.stats).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl border border-white/10 p-6 text-center group"
              >
                <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${service.hero.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform`}>
                  {value}
                </div>
                <div className="text-sm md:text-base text-slate-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Real results from real clients. Here's what we've built.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                gradient={service.hero.gradient}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Process
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              A proven methodology that delivers results every time.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                {/* Connector Line */}
                {index < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-cyan-400/50 to-transparent -z-10" />
                )}
                
                <div className="glass rounded-2xl border border-white/10 p-6 h-full">
                  {/* Step Number */}
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${service.hero.gradient} flex items-center justify-center text-white font-bold text-xl mb-4 group-hover:scale-110 transition-transform`}>
                    {step.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-400 text-sm">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Tech Stack Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Technologies We Use
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Industry-leading tools and frameworks to build your solution.
            </p>
          </motion.div>
          
          <TechStackDisplay techStack={service.techStack} />
        </div>
      </section>
      
      {/* Contact Form Section */}
      <section id="contact" className="py-20">
        <div className="container max-w-4xl">
          <ServiceContactForm 
            serviceName={service.title}
            gradient={service.hero.gradient}
          />
        </div>
      </section>
      
      {/* Trust Indicators */}
      <section className="py-12 border-t border-white/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 text-center"
          >
            <div className="flex items-center gap-3">
              <FaStar className="text-yellow-400 text-2xl" />
              <div>
                <div className="text-2xl font-bold text-white">4.9/5</div>
                <div className="text-sm text-slate-400">Client Rating</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaUsers className="text-cyan-400 text-2xl" />
              <div>
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-slate-400">Happy Clients</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaRocket className="text-purple-400 text-2xl" />
              <div>
                <div className="text-2xl font-bold text-white">1000+</div>
                <div className="text-sm text-slate-400">Projects Delivered</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaTrophy className="text-orange-400 text-2xl" />
              <div>
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-sm text-slate-400">Awards Won</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
