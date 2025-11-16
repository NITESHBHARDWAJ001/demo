import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FaLinkedin, FaTwitter, FaGithub, FaDribbble, FaInstagram, 
  FaFacebook, FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight,
  FaRocket, FaHeart 
} from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  const services = [
    'Web Development',
    'Mobile Apps',
    'UI/UX Design',
    'AI / ML',
    'Cloud & DevOps',
    'Automation'
  ]
  
  const company = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Journey', path: '/home1' },
    { name: 'Team', path: '/about#team' },
    { name: 'Careers', path: '#' },
    { name: 'Blog', path: '/blog' }
  ]
  
  const support = [
    { name: 'Contact Us', path: '/contact' },
    { name: 'FAQ', path: '#' },
    { name: 'Privacy Policy', path: '#' },
    { name: 'Terms of Service', path: '#' },
    { name: 'Cookie Policy', path: '#' }
  ]
  
  const socialLinks = [
    { icon: FaLinkedin, url: 'https://linkedin.com', color: 'from-blue-600 to-blue-400', label: 'LinkedIn' },
    { icon: FaTwitter, url: 'https://twitter.com', color: 'from-sky-600 to-sky-400', label: 'Twitter' },
    { icon: FaGithub, url: 'https://github.com', color: 'from-gray-600 to-gray-400', label: 'GitHub' },
    { icon: FaDribbble, url: 'https://dribbble.com', color: 'from-pink-600 to-pink-400', label: 'Dribbble' },
    { icon: FaInstagram, url: 'https://instagram.com', color: 'from-purple-600 to-pink-500', label: 'Instagram' },
    { icon: FaFacebook, url: 'https://facebook.com', color: 'from-blue-700 to-blue-500', label: 'Facebook' }
  ]
  
  return (
    <footer className="relative border-t border-white/10 mt-20 overflow-hidden">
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
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)',
            backgroundSize: '100% 100%',
          }}
        />
      </div>
      
      {/* Main Footer Content */}
      <div className="container py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Company Info - Takes 2 columns on large screens */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Link to="/">
              <motion.div 
                className="font-display text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent inline-block"
                whileHover={{ scale: 1.05 }}
              >
                WebDesino
              </motion.div>
            </Link>
            
            <p className="mt-4 text-slate-300 max-w-md leading-relaxed text-lg">
              Transforming visions into exceptional digital experiences. We craft premium solutions across web, mobile, cloud, and AI.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <motion.a
                href="tel:+919310851557"
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all">
                  <FaPhone className="text-cyan-400" />
                </div>
                <span>+91 93108 51557</span>
              </motion.a>
              
              <motion.a
                href="mailto:info@webdesino.com"
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all">
                  <FaEnvelope className="text-purple-400" />
                </div>
                <span>info@webdesino.com</span>
              </motion.a>
              
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-slate-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                  <FaMapMarkerAlt className="text-emerald-400" />
                </div>
                <span>Delhi NCR, India</span>
              </motion.div>
            </div>
            
            {/* CTA Button */}
            <Link to="/home1">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                <FaRocket />
                <span>See Our Journey</span>
                <FaArrowRight className="text-sm" />
              </motion.button>
            </Link>
          </motion.div>
          
          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-xl mb-6 text-white flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full" />
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Link
                    to="/services"
                    className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{service}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-semibold text-xl mb-6 text-white flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-purple-400 to-pink-600 rounded-full" />
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-semibold text-xl mb-6 text-white flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-teal-600 rounded-full" />
              Support
            </h3>
            <ul className="space-y-3">
              {support.map((item, index) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                  >
                    <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="border-t border-white/10 pt-8 pb-8"
        >
          <h3 className="text-center text-lg font-semibold text-white mb-6">
            Connect With Us
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
                aria-label={social.label}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${social.color} flex items-center justify-center text-white text-xl shadow-lg group-hover:shadow-2xl transition-all`}>
                  <social.icon />
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-slate-400 whitespace-nowrap">
                  {social.label}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="container py-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm"
          >
            <div className="flex items-center gap-2">
              <span>© {currentYear} WebDesino.</span>
              <span>Made with</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <FaHeart className="text-red-500 inline" />
              </motion.span>
              <span>in India</span>
            </div>
            
            <div className="flex items-center gap-6">
              <Link to="#" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="hover:text-cyan-400 transition-colors">
                Terms of Service
              </Link>
              <Link to="#" className="hover:text-cyan-400 transition-colors">
                Sitemap
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
