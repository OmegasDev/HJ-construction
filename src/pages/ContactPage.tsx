import { useEffect } from "react"
import { Link } from "react-router-dom"
import SEOHead from "@/components/SEO/SEOHead"
import Contact from "@/components/Contact/Contact"
import { seoData } from "@/content/seo"

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <>
      <SEOHead seo={seoData.contact} />
      <main id="main-content">
        {/* Hero */}
       

        <Contact />
      </main>
    </>
  )
}
