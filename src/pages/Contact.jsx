import SectionHeader from '../modules/SectionHeader'

export default function ContactPage() {
  return (
    <div className="container py-20">
      <SectionHeader
        eyebrow="Get in Touch"
        title="Let’s build something amazing together"
        subtitle="Tell us about your goals and timelines. We typically respond within 24 hours."
      />
      <div className="max-w-2xl mx-auto glass rounded-2xl p-8 border border-white/10">
        <form className="grid gap-5">
          <input className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-cyanAccent" placeholder="Your name" />
          <input className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-cyanAccent" placeholder="Email" />
          <input className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-cyanAccent" placeholder="Company (optional)" />
          <textarea rows="5" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-cyanAccent" placeholder="Project details"></textarea>
          <button type="button" className="btn-primary justify-center">Start a Project</button>
        </form>
      </div>
    </div>
  )
}
