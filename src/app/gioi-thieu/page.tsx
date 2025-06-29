
import TestimonialsAbout from "@/components/about/testimonials.about"
import TimelineAbout from "@/components/about/timeline.about"
import TabsAbout from "@/components/about/tabs.about"
import StatisticsAbout from "@/components/about/statistics.about"
import HeroAbout from "@/components/about/hero.about"
import CtaAbout from "@/components/about/cta.about"



const AboutPage = () => {


  return (
    <div className="min-h-screen bg-gray-50 pt-[72px]">
      {/* Hero Section */}
      <HeroAbout />

      {/* Statistics */}
      <StatisticsAbout />

      {/* Main Content Tabs */}
      <TabsAbout />

      {/* Timeline */}
      <TimelineAbout />

      {/* Testimonials Section */}
      <TestimonialsAbout />


      {/* CTA Section */}
      <CtaAbout />
    </div>
  )
}

export default AboutPage