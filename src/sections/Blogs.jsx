import SectionHeader from '../modules/SectionHeader'
import { blogs } from '../data/blogs'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeIn, staggerContainer } from '../utils/animations'

export default function Blogs() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeader
        eyebrow="Insights"
        title="Latest articles"
        subtitle="Practical thoughts on design, engineering, and product."
      />
      <motion.div variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} className="container grid md:grid-cols-3 gap-8">
        {blogs.slice(0,3).map((b, i) => (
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
      <div className="container mt-8 text-center">
        <a href="/blog" className="btn-secondary">View all articles</a>
      </div>
    </section>
  )
}
