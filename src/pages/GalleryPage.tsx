import { useEffect } from "react"
import { Link } from "react-router-dom"
import SEOHead from "@/components/SEO/SEOHead"
import Gallery from "@/components/Gallery/Gallery"
import CTA from "@/components/CTA/CTA"
import { seoData } from "@/content/seo"

export default function GalleryPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <>
      <SEOHead seo={seoData.gallery} />
      <main id="main-content">
        {/* Hero */}
        <section className="relative bg-dark pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-text-muted">
                <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
                <li className="text-dark-border">/</li>
                <li className="text-gold">Gallery</li>
              </ol>
            </nav>
            <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              Project Gallery
            </p>
            <h1
              className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-3xl mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Work in Pictures
            </h1>
            <p className="text-text-muted text-base max-w-xl leading-relaxed">
              Browse completed construction, renovation, and interior finishing projects by HJ
              Construction across Freetown and Sierra Leone.
            </p>
          </div>
        </section>

        <section className="bg-dark py-12 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Gallery />
          </div>
        </section>

        <CTA />
      </main>
    </>
  )
}
