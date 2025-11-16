import StoryHero from '../sections/StoryHero.jsx'
import OurStory from '../sections/OurStory.jsx'
import WhyChooseUs from '../sections/WhyChooseUs.jsx'
import Services from '../sections/Services.jsx'
import HowWeWork from '../sections/HowWeWork.jsx'
import Vision from '../sections/Vision.jsx'
import Projects from '../sections/Projects.jsx'
import ClientSuccess from '../sections/ClientSuccess.jsx'
import Team from '../sections/Team.jsx'
import FinalCTA from '../sections/FinalCTA.jsx'

export default function Home2() {
  return (
    <div className="page">
      {/* Hero - Compelling storytelling with floating avatars, animated stats */}
      <StoryHero />
      
      {/* Our Journey - Visual timeline showing company evolution */}
      <OurStory />
      
      {/* Why Choose Us - Differentiation with real metrics */}
      <WhyChooseUs />
      
      {/* Services - Showcasing expertise */}
      <Services />
      
      {/* Process - Step-by-step storytelling of how we work */}
      <HowWeWork />
      
      {/* Vision - Company values and mission */}
      <Vision />
      
      {/* Projects - Case studies with real results */}
      <Projects />
      
      {/* Client Success - Testimonials with avatars & ratings */}
      <ClientSuccess />
      
      {/* Team - Meet the experts behind the magic */}
      <Team />
      
      {/* Final CTA - Strong call-to-action with trust indicators */}
      <FinalCTA />
    </div>
  )
}
