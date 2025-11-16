import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  FaRocket, FaUsers, FaTrophy, FaChartLine, FaGlobe, 
  FaAward, FaStar, FaCheckCircle, FaQuoteLeft, FaArrowRight 
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function OurJourney() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1])
  
  // Timeline data
  const milestones = [
    {
      year: '2018',
      quarter: 'Q1',
      title: 'The Beginning',
      icon: '🌱',
      gradient: 'from-green-500 to-emerald-600',
      description: 'Started with a vision to transform digital experiences',
      achievements: [
        'Founded by passionate developers',
        'First office in Delhi NCR',
        'Team of 3 members',
        'Landed first 5 clients',
      ],
      stats: { clients: 5, projects: 8, team: 3 },
    },
    {
      year: '2019',
      quarter: 'Q2',
      title: 'First Milestone',
      icon: '🎯',
      gradient: 'from-blue-500 to-cyan-600',
      description: 'Completed 50+ projects and expanded our services',
      achievements: [
        '50+ projects delivered',
        'Expanded to mobile app development',
        'Hired first design team',
        'Opened second office',
      ],
      stats: { clients: 25, projects: 50, team: 12 },
    },
    {
      year: '2020',
      quarter: 'Q3',
      title: 'Going Global',
      icon: '🌍',
      gradient: 'from-purple-500 to-pink-600',
      description: 'Served clients in 10+ countries during challenging times',
      achievements: [
        'First international clients',
        'Adapted to remote-first culture',
        '100+ successful projects',
        'Introduced AI/ML services',
      ],
      stats: { clients: 80, projects: 150, team: 25 },
    },
    {
      year: '2021',
      quarter: 'Q4',
      title: 'Industry Recognition',
      icon: '🏆',
      gradient: 'from-yellow-500 to-orange-600',
      description: 'Won 10+ awards and certifications',
      achievements: [
        'Best Digital Agency Award',
        'ISO 9001 Certified',
        'Featured in TechCrunch',
        'Partnership with Fortune 500',
      ],
      stats: { clients: 150, projects: 300, team: 40 },
    },
    {
      year: '2022',
      quarter: 'Q1',
      title: 'Scaling New Heights',
      icon: '📈',
      gradient: 'from-cyan-500 to-blue-600',
      description: 'Doubled our team and expanded service offerings',
      achievements: [
        'Launched Cloud & DevOps division',
        'Opened office in Bangalore',
        '500+ active clients',
        'Team grew to 60+ experts',
      ],
      stats: { clients: 300, projects: 600, team: 60 },
    },
    {
      year: '2023',
      quarter: 'Q2',
      title: 'Innovation Hub',
      icon: '💡',
      gradient: 'from-indigo-500 to-purple-600',
      description: 'Established R&D lab and innovation center',
      achievements: [
        'AI Research Lab opened',
        'Filed 5 technology patents',
        'Launched internal SaaS products',
        'Sponsored tech conferences',
      ],
      stats: { clients: 420, projects: 850, team: 75 },
    },
    {
      year: '2024',
      quarter: 'Q3',
      title: 'Market Leader',
      icon: '👑',
      gradient: 'from-pink-500 to-rose-600',
      description: 'Became top-rated agency in India and Asia',
      achievements: [
        'Top 10 Digital Agency in Asia',
        'Completed 1000+ projects',
        'Expanded to 20+ countries',
        'Revenue crossed $10M',
      ],
      stats: { clients: 480, projects: 1000, team: 85 },
    },
    {
      year: '2025',
      quarter: 'Q4',
      title: 'Today & Beyond',
      icon: '🚀',
      gradient: 'from-cyan-500 via-blue-600 to-purple-600',
      description: 'Leading the future of digital transformation',
      achievements: [
        '500+ happy clients globally',
        '1200+ successful projects',
        '100+ team members',
        'Expanding to new continents',
      ],
      stats: { clients: 500, projects: 1200, team: 100 },
    },
  ]
  
  const testimonials = [
    {
      quote: "WebDesino transformed our business. Their journey from a small team to industry leaders is inspiring, and they brought that same growth mindset to our project.",
      author: "Sarah Johnson",
      role: "CTO, FinTech Solutions",
      avatar: "👩‍💼",
      rating: 5,
    },
    {
      quote: "Watching them grow over the years has been incredible. They've maintained quality while scaling, which is rare in this industry.",
      author: "Raj Patel",
      role: "Founder, E-Commerce Startup",
      avatar: "👨‍💻",
      rating: 5,
    },
    {
      quote: "Their 7-year journey shows commitment to excellence. Every milestone they achieved reflected in the quality of work they delivered to us.",
      author: "Emily Chen",
      role: "Product Manager, Healthcare Tech",
      avatar: "👩‍🔬",
      rating: 5,
    },
  ]
  
  return (
    <div ref={containerRef} className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-purple-950" />
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(6, 182, 212, 0.2) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)',
              backgroundSize: '200% 200%',
            }}
          />
        </div>
        
        <div className="container relative z-10 text-center px-4 py-20">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1 }}
            className="inline-block mb-8"
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-cyan-500/50">
              <FaRocket className="text-white text-6xl" />
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6"
          >
            Our Journey
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed"
          >
            7 Years of Innovation, Growth & Excellence
            <br />
            <span className="text-lg md:text-xl text-slate-400 mt-4 block">
              From 3 passionate developers to 100+ digital experts serving 500+ clients globally
            </span>
          </motion.p>
          
          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {[
              { label: 'Years', value: '7+', icon: FaChartLine, color: 'from-cyan-400 to-blue-600' },
              { label: 'Clients', value: '500+', icon: FaUsers, color: 'from-purple-400 to-pink-600' },
              { label: 'Projects', value: '1200+', icon: FaTrophy, color: 'from-emerald-400 to-teal-600' },
              { label: 'Countries', value: '20+', icon: FaGlobe, color: 'from-orange-400 to-red-600' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl border border-white/10 p-6 hover:border-cyan-400/50 transition-all"
              >
                <stat.icon className={`text-4xl mb-3 mx-auto bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-slate-400 text-sm">Scroll to explore</span>
              <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1.5 h-1.5 bg-white rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Timeline Section */}
      <section className="py-20 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Milestones & Achievements
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Every step of our journey marked by innovation and client success
            </p>
          </motion.div>
          
          {/* Timeline */}
          <div className="relative max-w-6xl mx-auto">
            {/* Center Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-blue-600 to-purple-600 transform -translate-x-1/2" />
            
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0
              
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative mb-16 md:mb-24 ${isLeft ? 'md:mr-[50%] md:pr-12' : 'md:ml-[50%] md:pl-12'}`}
                >
                  {/* Timeline Node */}
                  <div className={`hidden md:block absolute top-8 ${isLeft ? 'right-0' : 'left-0'} w-24 h-24 transform ${isLeft ? 'translate-x-1/2' : '-translate-x-1/2'}`}>
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      className={`w-full h-full rounded-full bg-gradient-to-br ${milestone.gradient} flex items-center justify-center text-4xl shadow-2xl border-4 border-black`}
                    >
                      {milestone.icon}
                    </motion.div>
                  </div>
                  
                  {/* Content Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`glass rounded-2xl border border-white/10 p-8 hover:border-white/30 transition-all ${isLeft ? 'md:text-right' : 'md:text-left'}`}
                  >
                    <div className="flex items-center gap-4 mb-4 md:hidden">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${milestone.gradient} flex items-center justify-center text-3xl`}>
                        {milestone.icon}
                      </div>
                      <div>
                        <div className={`text-3xl font-bold bg-gradient-to-r ${milestone.gradient} bg-clip-text text-transparent`}>
                          {milestone.year}
                        </div>
                        <div className="text-slate-400 text-sm">{milestone.quarter}</div>
                      </div>
                    </div>
                    
                    <div className={`hidden md:block text-3xl font-bold bg-gradient-to-r ${milestone.gradient} bg-clip-text text-transparent mb-2`}>
                      {milestone.year}
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                      {milestone.title}
                    </h3>
                    
                    <p className="text-slate-300 text-lg mb-6">
                      {milestone.description}
                    </p>
                    
                    <div className={`grid gap-3 mb-6 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                      {milestone.achievements.map((achievement, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className={`flex items-center gap-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}
                        >
                          <FaCheckCircle className="text-green-400 flex-shrink-0" />
                          <span className="text-slate-400">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Stats */}
                    <div className="flex gap-6 pt-4 border-t border-white/10">
                      <div>
                        <div className="text-2xl font-bold text-cyan-400">{milestone.stats.clients}</div>
                        <div className="text-xs text-slate-500">Clients</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-400">{milestone.stats.projects}</div>
                        <div className="text-xs text-slate-500">Projects</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-emerald-400">{milestone.stats.team}</div>
                        <div className="text-xs text-slate-500">Team Size</div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
      
      {/* Client Testimonials */}
      <section className="py-20 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Clients Say
            </h2>
            <p className="text-xl text-slate-400">
              Trusted by businesses that grew with us
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl border border-white/10 p-8 hover:border-cyan-400/50 transition-all"
              >
                <FaQuoteLeft className="text-cyan-400 text-3xl mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-slate-300 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.author}</div>
                    <div className="text-slate-500 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl border border-white/20 p-12 md:p-16 text-center relative overflow-hidden"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl"
            />
            
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Be Part of Our Story?
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
                Join 500+ businesses that chose WebDesino as their digital transformation partner
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center gap-3"
                  >
                    <span>Start Your Project</span>
                    <FaArrowRight />
                  </motion.button>
                </Link>
                
                <Link to="/">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-xl bg-white/5 border border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-3"
                  >
                    <span>Back to Home</span>
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
