import { useEffect } from "react"
import SEOHead from "@/components/SEO/SEOHead"
import Hero from "@/components/Hero/Hero"
import Stats from "@/components/Stats/Stats"
import About from "@/components/About/About"
import Services from "@/components/Services/Services"
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs"
import Projects from "@/components/Projects/Projects"
import Process from "@/components/Process/Process"
import Testimonials from "@/components/Testimonials/Testimonials"
import FAQ from "@/components/FAQ/FAQ"
import CTA from "@/components/CTA/CTA"
import { seoData, jsonLd } from "@/content/seo"

export default function HomePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <>
      <SEOHead seo={seoData.home} jsonLd={jsonLd.organization} />
      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <Services limit={9} showTitle />
        <WhyChooseUs />
        <Projects limit={6} showFilters={false} showTitle />
        <Process />
        <CTA />
        <FAQ limit={5} />
        
      </main>
    </>
  )
}
