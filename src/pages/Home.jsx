import Hero from '../sections/Hero.jsx'
import Services from '../sections/Services.jsx'
import GoalsAccordion from '../sections/GoalsAccordion.jsx'
import Vision from '../sections/Vision.jsx'
import Projects from '../sections/Projects.jsx'
import InteractiveDemo from '../sections/InteractiveDemo.jsx'
import GlobalReach from '../sections/GlobalReach.jsx'
import Team from '../sections/Team.jsx'
import AboutStory from '../sections/AboutStory.jsx'
import Blogs from '../sections/Blogs.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import JourneyCTA from '../sections/JourneyCTA.jsx'
import CTA from '../sections/CTA.jsx'

export default function Home() {
  return (
    <div className="page">
      <Hero />
      <Services />
      <GoalsAccordion />
      <Vision />
      <Projects />
      <InteractiveDemo />
      <GlobalReach />
      <JourneyCTA />
      <Team />
      <AboutStory />
      <Blogs />
      <Testimonials />
      <CTA />
    </div>
  )
}
