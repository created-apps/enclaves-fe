import Hero from '@/components/Hero'
import Programme from '@/components/Programme'
import { CohortsSection, Cta, FaqSection, ProjectsSection, WhoSection } from '@/components/Sections'

export default function Home() {
  return (
    <>
      <Hero />
      <Programme />
      <ProjectsSection />
      <CohortsSection />
      <WhoSection />
      <FaqSection />
      <Cta />
    </>
  )
}
