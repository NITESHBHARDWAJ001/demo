import StoryHero from '../sections/StoryHero.jsx'
import OurStory from '../sections/OurStory.jsx'
import Services from '../sections/Services.jsx'
import HowWeWork from '../sections/HowWeWork.jsx'
import Vision from '../sections/Vision.jsx'
import Projects from '../sections/Projects.jsx'
import ClientSuccess from '../sections/ClientSuccess.jsx'
import Team from '../sections/Team.jsx'
import FinalCTA from '../sections/FinalCTA.jsx'

export default function Home1() {
  return (
    <div className="page">
      {/* Compelling storytelling hero with floating avatars */}
      <StoryHero />
      
      {/* Our journey - timeline storytelling */}
      <OurStory />
      
      {/* Services showcase */}
      <Services />
      
      {/* How we work - process storytelling */}
      <HowWeWork />
      
      {/* Vision section */}
      <Vision />
      
      {/* Featured projects with case studies */}
      <Projects />
      
      {/* Client success stories & testimonials */}
      <ClientSuccess />
      
      {/* Meet the team */}
      <Team />
      
      {/* Final compelling CTA */}
      <FinalCTA />
    </div>
  )
}
