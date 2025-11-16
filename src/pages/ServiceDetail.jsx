import { useParams, Navigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { services } from '../data/services'
import { useRef } from 'react'

// Unique animated background for each service
const ServiceBackground = ({ color, icon }) => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className={`absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br ${color} opacity-20`}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{ filter: 'blur(100px)' }}
      />
      <motion.div
        className={`absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr ${color} opacity-15`}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{ filter: 'blur(80px)' }}
      />
    </div>
  )
}

// Floating tech icons animation
const FloatingIcons = ({ tech = [] }) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {tech.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0.1,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.5,
          }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  )
}

// Scroll-reveal cards
const FeatureCard = ({ title, description, index }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="glass rounded-3xl p-8 border border-white/10"
      whileHover={{ scale: 1.02, y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <motion.div
        className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-cyanAccent flex items-center justify-center mb-4"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-white font-bold">{index + 1}</span>
      </motion.div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default function ServiceDetail() {
  const { serviceId } = useParams()
  const service = services.find(s => s.id === parseInt(serviceId))

  if (!service) {
    return <Navigate to="/services" replace />
  }

  // Service-specific content
  const serviceContent = {
    1: { // Web Development
      tech: ['⚛️', '🔷', '🟢', '🔶', '⚡'],
      features: [
        { title: 'Modern Frameworks', description: 'React, Vue, Next.js, and cutting-edge JavaScript frameworks for lightning-fast applications.' },
        { title: 'Responsive Design', description: 'Pixel-perfect layouts that adapt seamlessly across all devices and screen sizes.' },
        { title: 'Performance Optimization', description: 'Speed-optimized code, lazy loading, and CDN integration for sub-second load times.' },
        { title: 'SEO & Analytics', description: 'Built-in SEO best practices and comprehensive analytics integration for growth.' },
      ],
      process: 'Discovery → Design → Develop → Deploy → Optimize',
    },
    2: { // Mobile Apps
      tech: ['📱', '⚡', '🎨', '🔔', '🌐'],
      features: [
        { title: 'Native Performance', description: 'Swift and Kotlin development for iOS and Android with native feel and speed.' },
        { title: 'Cross-Platform', description: 'React Native and Flutter for code reuse across platforms without sacrificing quality.' },
        { title: 'Offline-First', description: 'Local data persistence and sync strategies for uninterrupted user experience.' },
        { title: 'Push Notifications', description: 'Real-time engagement through smart notification systems and deep linking.' },
      ],
      process: 'Research → Prototype → Build → Test → Launch',
    },
    3: { // UI/UX Design
      tech: ['🎨', '✏️', '📐', '🖌️', '💎'],
      features: [
        { title: 'User Research', description: 'In-depth user interviews, personas, and journey mapping for data-driven design.' },
        { title: 'Wireframing & Prototyping', description: 'Interactive prototypes in Figma with micro-interactions and user flows.' },
        { title: 'Design Systems', description: 'Scalable component libraries with documentation for consistent brand experience.' },
        { title: 'Usability Testing', description: 'A/B testing and heatmaps to validate designs and optimize conversions.' },
      ],
      process: 'Research → Wireframe → Design → Prototype → Test',
    },
    4: { // AI/ML
      tech: ['🤖', '🧠', '📊', '🔮', '⚡'],
      features: [
        { title: 'Machine Learning Models', description: 'Custom ML models for prediction, classification, and recommendation systems.' },
        { title: 'Natural Language Processing', description: 'Chatbots, sentiment analysis, and text generation using GPT and BERT.' },
        { title: 'Computer Vision', description: 'Image recognition, object detection, and facial recognition solutions.' },
        { title: 'Model Deployment', description: 'Scalable ML pipelines with MLOps, monitoring, and continuous training.' },
      ],
      process: 'Data → Train → Validate → Deploy → Monitor',
    },
    5: { // Cloud & DevOps
      tech: ['☁️', '🔧', '📦', '🚀', '⚙️'],
      features: [
        { title: 'Cloud Architecture', description: 'AWS, Azure, and GCP infrastructure design for scalability and reliability.' },
        { title: 'CI/CD Pipelines', description: 'Automated testing, deployment, and rollback strategies for rapid iteration.' },
        { title: 'Container Orchestration', description: 'Docker and Kubernetes for microservices and zero-downtime deployments.' },
        { title: 'Monitoring & Logging', description: 'Comprehensive observability with alerts, metrics, and distributed tracing.' },
      ],
      process: 'Plan → Build → Deploy → Monitor → Scale',
    },
    6: { // Automation
      tech: ['🤖', '⚙️', '🔄', '📈', '⚡'],
      features: [
        { title: 'Workflow Automation', description: 'End-to-end process automation using Zapier, Make, and custom integrations.' },
        { title: 'RPA Solutions', description: 'Robotic process automation for repetitive tasks and data entry.' },
        { title: 'API Integrations', description: 'Seamless connections between your tools, CRMs, and third-party services.' },
        { title: 'Custom Scripts', description: 'Python, Node.js automation for data processing and scheduled tasks.' },
      ],
      process: 'Analyze → Design → Automate → Test → Deploy',
    },
  }

  const content = serviceContent[service.id] || serviceContent[1]

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ServiceBackground color={service.color} icon={service.icon} />
      <FloatingIcons tech={content.tech} />

      <div className="relative z-10 container py-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <motion.div
            className="inline-block text-8xl mb-6"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {typeof service.icon === 'string' && service.icon.length < 5 ? service.icon : '💼'}
          </motion.div>
          
          <h1 className={`text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
            {service.title}
          </h1>
          
          <p className="text-2xl text-slate-300 mb-8">
            {service.desc}
          </p>

          <motion.div
            className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm text-slate-400">Process:</span>
            <span className="text-sm font-mono text-cyanAccent">{content.process}</span>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
          {content.features.map((feature, i) => (
            <FeatureCard key={i} {...feature} index={i} />
          ))}
        </div>

        {/* Tech Stack Visual */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h2 className="text-4xl font-bold mb-12">Technologies We Master</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {content.tech.map((icon, i) => (
              <motion.div
                key={i}
                className="w-20 h-20 rounded-2xl glass border border-white/10 flex items-center justify-center text-4xl"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                {icon}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how {service.title.toLowerCase()} can transform your business
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <motion.a
              href="/contact"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-accent to-cyanAccent text-white font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
            </motion.a>
            <motion.a
              href="/projects"
              className="px-8 py-4 rounded-full border-2 border-white/20 backdrop-blur-sm font-bold hover:border-cyanAccent transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Case Studies
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
