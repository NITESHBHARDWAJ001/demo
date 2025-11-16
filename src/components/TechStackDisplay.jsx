import { motion } from 'framer-motion'
import { 
  FaReact, FaNodeJs, FaVuejs, FaAngular, FaPython, FaDocker, 
  FaAws, FaGitAlt, FaDatabase, FaAndroid, FaApple, FaFigma 
} from 'react-icons/fa'
import { 
  SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, 
  SiRedis, SiKubernetes, SiTerraform, SiGraphql, SiFirebase,
  SiFlutter, SiSwift, SiKotlin, SiTensorflow, SiPytorch, SiOpenai,
  SiPrometheus, SiGrafana, SiJenkins, SiArgo
} from 'react-icons/si'

const iconMap = {
  // Frontend
  'React': FaReact,
  'Next.js': SiNextdotjs,
  'Vue.js': FaVuejs,
  'Angular': FaAngular,
  'TypeScript': SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  'Svelte': FaReact,
  
  // Backend
  'Node.js': FaNodeJs,
  'Python': FaPython,
  'Express': FaNodeJs,
  'NestJS': FaNodeJs,
  'Django': FaPython,
  'FastAPI': FaPython,
  
  // Databases
  'MongoDB': SiMongodb,
  'PostgreSQL': SiPostgresql,
  'MySQL': FaDatabase,
  'Redis': SiRedis,
  'Firebase': SiFirebase,
  
  // DevOps
  'Docker': FaDocker,
  'Kubernetes': SiKubernetes,
  'AWS': FaAws,
  'Terraform': SiTerraform,
  'Git': FaGitAlt,
  'Prometheus': SiPrometheus,
  'Grafana': SiGrafana,
  'Jenkins': SiJenkins,
  'ArgoCD': SiArgo,
  
  // Mobile
  'React Native': FaReact,
  'Flutter': SiFlutter,
  'Swift': SiSwift,
  'Kotlin': SiKotlin,
  'Android': FaAndroid,
  'iOS': FaApple,
  
  // AI/ML
  'TensorFlow': SiTensorflow,
  'PyTorch': SiPytorch,
  'OpenAI': SiOpenai,
  
  // Design
  'Figma': FaFigma,
  'GraphQL': SiGraphql,
}

export default function TechStackDisplay({ techStack }) {
  const categories = Object.entries(techStack)
  
  return (
    <div className="space-y-8">
      {categories.map(([category, technologies], catIndex) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: catIndex * 0.1 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold capitalize text-white/90 flex items-center gap-2">
            <span className="text-2xl">💎</span>
            {category.replace(/([A-Z])/g, ' $1').trim()}
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {technologies.map((tech, techIndex) => {
              const Icon = iconMap[tech]
              
              return (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ delay: catIndex * 0.1 + techIndex * 0.02 }}
                  className="group relative glass rounded-xl border border-white/10 p-4 hover:border-cyan-400/50 transition-all duration-300"
                >
                  {/* Gradient glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 rounded-xl transition-all duration-300" />
                  
                  <div className="relative flex items-center gap-3">
                    {Icon && (
                      <Icon className="text-2xl text-cyan-400 group-hover:text-cyan-300 transition-colors flex-shrink-0" />
                    )}
                    <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                      {tech}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
