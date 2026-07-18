import { useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle, MapPin } from "lucide-react"
import SEOHead from "@/components/SEO/SEOHead"
import CTA from "@/components/CTA/CTA"
import FAQ from "@/components/FAQ/FAQ"
import type { PageSEO } from "@/content/seo"

interface LocalSEOPageProps {
  seo: PageSEO
  heading: string
  subheading: string
  intro: string
  body: string
  serviceLabel: string
  bulletPoints: string[]
  heroImage: string
  heroImageAlt: string
}

export default function LocalSEOPage({
  seo,
  heading,
  subheading,
  intro,
  body,
  serviceLabel,
  bulletPoints,
  heroImage,
  heroImageAlt,
}: LocalSEOPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <>
      <SEOHead seo={seo} />
      <main id="main-content">
        {/* Hero */}
        <section className="relative bg-dark pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-text-muted">
                <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
                <li className="text-dark-border">/</li>
                <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
                <li className="text-dark-border">/</li>
                <li className="text-gold">{serviceLabel}</li>
              </ol>
            </nav>
            <div className="flex items-center gap-2 text-text-muted text-xs mb-4">
              <MapPin size={12} className="text-gold" />
              <span>Freetown, Sierra Leone</span>
            </div>
            <h1
              className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {heading}
            </h1>
            <p className="text-gold text-base font-semibold mb-6">{subheading}</p>
            <p className="text-white/70 text-base leading-relaxed max-w-2xl mb-10">{intro}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-dark font-bold px-7 py-4 text-sm tracking-wide transition-all duration-200 group"
              >
                Get a Free Quote
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+23280100499"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-7 py-4 text-sm tracking-wide transition-all duration-200"
              >
                Call +232 80 100499
              </a>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2
                  className="text-dark text-2xl sm:text-3xl font-extrabold mb-6 leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Expert {serviceLabel} in Freetown, Sierra Leone
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-6">{body}</p>
                <ul className="space-y-3 mb-8">
                  {bulletPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                      <span className="text-gray-700 text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-dark hover:bg-gold text-white hover:text-dark font-bold px-6 py-3.5 text-sm tracking-wide transition-all duration-200 group"
                >
                  Request a Free Site Visit
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={heroImage}
                  alt={heroImageAlt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <FAQ limit={5} />
        <CTA />
      </main>
    </>
  )
}
