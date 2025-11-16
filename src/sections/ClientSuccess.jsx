import React from 'react'
import { motion } from 'framer-motion'

// Testimonial card with avatar
const TestimonialCard = ({ quote, author, role, company, avatar, color, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10 }}
      className="glass rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all relative overflow-hidden group h-full flex flex-col"
    >
      {/* Glowing background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Stars rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + i * 0.05 }}
              className="text-yellow-400 text-xl"
            >
              ⭐
            </motion.span>
          ))}
        </div>

        {/* Quote */}
        <p className="text-gray-300 text-lg leading-relaxed mb-6 flex-1">
          "{quote}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-2xl shadow-lg`}>
            {avatar}
          </div>
          <div>
            <div className="font-bold text-white">{author}</div>
            <div className="text-sm text-gray-400">{role}</div>
            <div className="text-xs text-gray-500">{company}</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function ClientSuccess() {
  const testimonials = [
    {
      quote: "Working with this team transformed our entire digital presence. The attention to detail, creativity, and technical excellence exceeded every expectation. Our conversion rate jumped 250% in just 3 months!",
      author: "Sarah Chen",
      role: "CEO",
      company: "TechStart Inc.",
      avatar: "👩‍💼",
      color: "from-cyan-500 to-blue-600"
    },
    {
      quote: "I've worked with dozens of agencies, but none come close to this level of professionalism and innovation. They didn't just build us a website—they built us a growth engine.",
      author: "Michael Torres",
      role: "Founder",
      company: "Digital Ventures",
      avatar: "👨‍💻",
      color: "from-violet-500 to-purple-600"
    },
    {
      quote: "From day one, they understood our vision and brought it to life beyond what we imagined. The mobile app they developed has been downloaded 500K+ times. Incredible team!",
      author: "Priya Sharma",
      role: "Product Director",
      company: "InnovateLab",
      avatar: "👩‍🔬",
      color: "from-emerald-500 to-teal-600"
    },
    {
      quote: "Their strategic approach to UX design completely revolutionized our user experience. Customer retention went up 180%. Best investment we've made in our business.",
      author: "James Rodriguez",
      role: "CMO",
      company: "Brand Collective",
      avatar: "👨‍🎨",
      color: "from-orange-500 to-red-600"
    },
    {
      quote: "The AI-powered features they integrated gave us a competitive edge we never thought possible. Fast, reliable, and always ahead of the curve. Highly recommended!",
      author: "Emily Watson",
      role: "CTO",
      company: "FutureAI Corp",
      avatar: "👩‍💻",
      color: "from-fuchsia-500 to-pink-600"
    },
    {
      quote: "Exceptional communication, flawless execution, and ongoing support that's second to none. They feel like an extension of our team rather than an external agency.",
      author: "David Kim",
      role: "VP of Engineering",
      company: "CloudScale",
      avatar: "👨‍🚀",
      color: "from-indigo-500 to-blue-600"
    }
  ]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-300 text-sm font-medium mb-6">
            💚 Client Success Stories
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Real Results,
            <span className="block bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Real Impact
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what industry leaders have to say about partnering with us.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass rounded-3xl p-8 md:p-12 border border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                4.9/5
              </div>
              <div className="text-gray-400 text-sm">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent mb-2">
                100%
              </div>
              <div className="text-gray-400 text-sm">Client Retention</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-gray-400 text-sm">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <div className="text-gray-400 text-sm">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
