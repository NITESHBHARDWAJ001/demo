import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionHeader from '../modules/SectionHeader'
import { projects } from '../data/projects'

// Asymmetric project card with scroll parallax
const ProjectCard = ({ project, index }) => {
  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8])
  
  // Asymmetric sizing pattern
  const isLarge = index % 3 === 0
  const isWide = index % 4 === 1
  
  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className={`relative group ${
        isLarge ? 'md:col-span-2 md:row-span-2' :
        isWide ? 'md:col-span-2' :
        ''
      }`}
    >
      <motion.a
        href={project.link || '#'}
        whileHover={{ y: -15 }}
        className="block relative h-full min-h-[400px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden cursor-pointer"
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Image with parallax */}
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
          className="absolute inset-0"
        >
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-900/30 to-purple-900/30 flex items-center justify-center">
              <span className="text-8xl opacity-20">🚀</span>
            </div>
          )}
        </motion.div>
        
        {/* Content overlay */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent">
          {/* Category badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="mb-4"
          >
            <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm text-blue-300 font-medium">
              {project.stack?.[0] || 'Tech'}
            </span>
          </motion.div>
          
          {/* Title with gradient hover */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300"
          >
            {project.title}
          </motion.h3>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 mb-6 leading-relaxed"
          >
            {project.result || 'Innovative solution delivering exceptional results'}
          </motion.p>
          
          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 mb-4"
          >
            {project.stack?.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400"
              >
                {tag}
              </span>
            ))}
            {project.country && (
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400">
                📍 {project.country}
              </span>
            )}
          </motion.div>
          
          {/* View project link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-4 transition-all duration-300"
          >
            <span>View Case Study</span>
            <motion.svg
              className="w-5 h-5"
              whileHover={{ x: 5 }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.div>
        </div>
        
        {/* Animated corner accent */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </motion.a>
    </motion.div>
  )
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="PORTFOLIO"
          title="Transformative Projects We're Proud Of"
          subtitle="Cinematic visuals, measurable outcomes, and robust engineering across industries"
        />
        
        {/* Asymmetric masonry grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.id || i} project={project} index={i} />
          ))}
        </div>
        
        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Build Something Amazing?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's collaborate on your next breakthrough project. Our team is ready to turn your vision into reality.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300"
          >
            Let's Talk
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
