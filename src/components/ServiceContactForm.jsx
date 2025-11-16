import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  FaUser, FaEnvelope, FaPhone, FaBuilding, FaRocket, 
  FaCheckCircle, FaPaperPlane, FaLinkedin, FaGithub 
} from 'react-icons/fa'
import { MdMessage } from 'react-icons/md'

export default function ServiceContactForm({ serviceName, gradient }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  
  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true)
    }, 500)
  }
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl border border-white/10 p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className={`w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <FaCheckCircle className="text-white text-5xl" />
        </motion.div>
        
        <h3 className="text-3xl font-bold text-white mb-4">
          Thank You! 🎉
        </h3>
        <p className="text-slate-300 text-lg mb-6 max-w-md mx-auto">
          We've received your inquiry for <span className="text-cyan-400 font-semibold">{serviceName}</span>.
          Our team will get back to you within 24 hours!
        </p>
        
        <div className="flex justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
          >
            Send Another
          </motion.button>
          <motion.a
            href="/projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-3 rounded-xl bg-gradient-to-r ${gradient} text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all`}
          >
            View Our Work
          </motion.a>
        </div>
      </motion.div>
    )
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-3xl border border-white/10 p-8 lg:p-10"
    >
      {/* Header */}
      <div className="mb-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="text-5xl mb-4"
        >
          🚀
        </motion.div>
        <h3 className="text-3xl font-bold text-white mb-2">
          Let's Build Something Amazing
        </h3>
        <p className="text-slate-400">
          Tell us about your {serviceName.toLowerCase()} project
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FaUser className="inline mr-2 text-cyan-400" />
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
              placeholder="John Doe"
            />
          </motion.div>
          
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FaEnvelope className="inline mr-2 text-cyan-400" />
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
              placeholder="john@company.com"
            />
          </motion.div>
          
          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FaPhone className="inline mr-2 text-cyan-400" />
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
              placeholder="+1 (555) 000-0000"
            />
          </motion.div>
          
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FaBuilding className="inline mr-2 text-cyan-400" />
              Company Name
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
              placeholder="Your Company"
            />
          </motion.div>
          
          {/* Project Type */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <FaRocket className="inline mr-2 text-cyan-400" />
              Project Type *
            </label>
            <select
              name="projectType"
              required
              value={formData.projectType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
            >
              <option value="" className="bg-slate-900">Select type</option>
              <option value="new" className="bg-slate-900">New Project</option>
              <option value="redesign" className="bg-slate-900">Redesign/Update</option>
              <option value="maintenance" className="bg-slate-900">Maintenance</option>
              <option value="consulting" className="bg-slate-900">Consulting</option>
            </select>
          </motion.div>
          
          {/* Budget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-2">
              💰 Budget Range
            </label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
            >
              <option value="" className="bg-slate-900">Select range</option>
              <option value="<10k" className="bg-slate-900">Less than $10k</option>
              <option value="10k-25k" className="bg-slate-900">$10k - $25k</option>
              <option value="25k-50k" className="bg-slate-900">$25k - $50k</option>
              <option value="50k-100k" className="bg-slate-900">$50k - $100k</option>
              <option value="100k+" className="bg-slate-900">$100k+</option>
            </select>
          </motion.div>
        </div>
        
        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <MdMessage className="inline mr-2 text-cyan-400" />
            Project Details *
          </label>
          <textarea
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all resize-none"
            placeholder="Tell us about your project goals, timeline, and any specific requirements..."
          />
        </motion.div>
        
        {/* Submit Button */}
        <motion.button
          type="submit"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 rounded-xl bg-gradient-to-r ${gradient} text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-3 group`}
        >
          <span>Send Message</span>
          <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
        
        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-6 pt-4 text-sm text-slate-400"
        >
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-400" />
            <span>100% Confidential</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-400" />
            <span>24hr Response</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-400" />
            <span>Free Consultation</span>
          </div>
        </motion.div>
      </form>
      
      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-8 pt-8 border-t border-white/10 text-center"
      >
        <p className="text-slate-400 mb-4">Or reach out on social media</p>
        <div className="flex justify-center gap-4">
          <motion.a
            href="#"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/30 transition-all"
          >
            <FaLinkedin className="text-xl" />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/30 transition-all"
          >
            <FaGithub className="text-xl" />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  )
}
