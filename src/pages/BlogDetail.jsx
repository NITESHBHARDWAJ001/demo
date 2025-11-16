import { useParams, Link } from 'react-router-dom'
import { blogs } from '../data/blogs'
import SectionHeader from '../modules/SectionHeader'

export default function BlogDetail() {
  const { id } = useParams()
  const post = blogs.find((b) => b.slug === id || String(b.id) === id)

  if (!post) {
    return (
      <div className="container py-20">
        <SectionHeader title="Post not found" />
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </div>
    )
  }

  return (
    <div className="container py-20">
      <SectionHeader
        eyebrow={post.category}
        title={post.title}
        subtitle={post.subtitle || ''}
      />
      <div className="prose prose-invert max-w-3xl mx-auto">
        <img src={post.thumbnail} alt={post.title} className="rounded-xl" />
        {post.content?.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="container mt-10">
        <Link to="/blog" className="btn-secondary">← All Articles</Link>
      </div>
    </div>
  )
}
