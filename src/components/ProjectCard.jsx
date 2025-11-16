import { motion } from 'framer-motion'
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa'

export default function ProjectCard({ project, index, gradient }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative glass rounded-2xl border border-white/10 p-6 overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
      
      {/* Corner accent */}
      <motion.div
        className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
      />
      
      <div className="relative space-y-4">
        {/* Project Icon */}
        <div className="flex items-start justify-between">
          <div className={`text-6xl mb-2 group-hover:scale-110 transition-transform duration-300`}>
            {project.image}
          </div>
          <motion.div
            className={`p-2 rounded-full bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
            whileHover={{ rotate: 45 }}
          >
            <FaArrowRight className="text-white text-sm" />
          </motion.div>
        </div>
        
        {/* Title & Description */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            {project.desc}
          </p>
        </div>
        
        {/* Features */}
        <div className="space-y-2">
          {project.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + i * 0.05 }}
              className="flex items-center gap-2 text-sm"
            >
              <FaCheckCircle className="text-green-400 text-xs flex-shrink-0" />
              <span className="text-slate-300">{feature}</span>
            </motion.div>
          ))}
        </div>
        
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tech.map((tech, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + i * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/30 transition-all cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
      
      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
      </div>
    </motion.div>
  )
}
