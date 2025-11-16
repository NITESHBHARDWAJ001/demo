import SectionHeader from '../modules/SectionHeader'
import Counter from '../modules/Counter'

export default function AboutPage() {
  return (
    <div className="container py-20">
      <SectionHeader
        eyebrow="Our Story"
        title="Design-led engineering at global scale"
        subtitle="We are a multidisciplinary team crafting world-class products and platforms."
      />
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="glass rounded-2xl p-8 border border-white/10">
          <p className="text-slate-300">Founded with a belief that aesthetics and engineering amplify each other, we build systems that are delightful, performant, and scalable. We value clarity, craft, and momentum.</p>
          <ul className="mt-6 space-y-3 text-slate-300 list-disc pl-5">
            <li>Product Strategy & UX Research</li>
            <li>Web, Mobile & Cloud Engineering</li>
            <li>AI/ML Integrations & Automation</li>
            <li>DevOps & Platform Reliability</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={20}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Global Clients</div>
          </div>
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={50}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Projects</div>
          </div>
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={5}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Years</div>
          </div>
          <div className="glass rounded-xl p-6 text-center border border-white/10">
            <div className="text-4xl font-bold"><Counter to={15}/>+</div>
            <div className="text-slate-400 text-sm mt-1">Experts</div>
          </div>
        </div>
      </div>
    </div>
  )
}
