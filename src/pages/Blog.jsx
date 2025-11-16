import SectionHeader from '../modules/SectionHeader'
import { blogs } from '../data/blogs'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer } from '../utils/animations'

export default function BlogPage() {
  return (
    <div className="container py-20">
      <SectionHeader
        eyebrow="Insights"
        title="Articles on design, engineering, and growth"
        subtitle="We share learnings from building products and systems for global brands."
      />
      <motion.div variants={staggerContainer()} initial="hidden" animate="show" className="grid md:grid-cols-3 gap-8">
        {blogs.map((b, i) => (
          <motion.article key={b.id} variants={fadeIn(i * 0.04)} className="glass rounded-2xl overflow-hidden border border-white/10">
            <img src={b.thumbnail} alt={b.title} className="h-44 w-full object-cover" />
            <div className="p-6">
              <h3 className="font-semibold text-lg">{b.title}</h3>
              <p className="text-slate-400 text-sm mt-2">{b.excerpt}</p>
              <Link to={`/blog/${b.slug}`} className="inline-flex items-center mt-4 text-cyanAccent font-medium">Read more →</Link>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  )
}
