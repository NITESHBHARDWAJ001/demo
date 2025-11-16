import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionHeader from '../modules/SectionHeader'
import { team } from '../data/team'

// Team member card with parallax and magnetic effect
const TeamMember = ({ member, index }) => {
  const ref = React.useRef(null)
  const [isHovered, setIsHovered] = React.useState(false)
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.5])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.9])
  
  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="text-center group"
    >
      {/* Avatar with animated border */}
      <div className="relative mx-auto h-48 w-48 mb-6">
        {/* Rotating gradient border */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 p-1"
          animate={isHovered ? { rotate: 360 } : {}}
          transition={{ duration: 2, ease: 'linear', repeat: isHovered ? Infinity : 0 }}
        >
          <div className="w-full h-full rounded-full bg-black" />
        </motion.div>
        
        {/* Image container */}
        <motion.div
          className="absolute inset-1 overflow-hidden rounded-full border-2 border-white/10"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src={member.avatar} 
            alt={member.name} 
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
          />
          
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
        
        {/* Floating particles */}
        {isHovered && (
          <>
            <motion.div
              className="absolute top-0 left-1/4 w-2 h-2 bg-blue-400 rounded-full"
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: -50, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-0 right-1/4 w-2 h-2 bg-cyan-400 rounded-full"
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: -50, opacity: 0 }}
              transition={{ duration: 1, delay: 0.3, repeat: Infinity }}
            />
          </>
        )}
      </div>
      
      {/* Name with gradient on hover */}
      <motion.div
        className="font-semibold text-lg text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 + 0.2 }}
      >
        {member.name}
      </motion.div>
      
      {/* Role */}
      <motion.div
        className="text-slate-400 text-sm mt-1"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        {member.role}
      </motion.div>
      
      {/* Expertise badge (appears on hover) */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={isHovered ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-3 overflow-hidden"
      >
        <span className="inline-block px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs text-blue-300">
          {member.expertise || 'Team Expert'}
        </span>
      </motion.div>
    </motion.div>
  )
}

export default function Team() {
  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="container">
        <SectionHeader
          eyebrow="Team"
          title="Meet the Minds Behind Our Work"
          subtitle="Multidisciplinary, collaborative, and focused on outcomes."
        />
        
        {/* Staggered grid with parallax */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 mt-12">
          {team.map((member, i) => (
            <TeamMember key={member.id} member={member} index={i} />
          ))}
        </div>
        
        {/* Join team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass rounded-3xl p-12 border border-white/10 max-w-3xl mx-auto">
            <motion.h3
              className="text-3xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              Want to Join Our Team?
            </motion.h3>
            <motion.p
              className="text-gray-400 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              We're always looking for talented individuals who share our passion for innovation and excellence.
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300"
            >
              View Open Positions
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
