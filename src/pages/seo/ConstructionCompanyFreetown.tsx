import { useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle, MapPin } from "lucide-react"
import SEOHead from "@/components/SEO/SEOHead"
import CTA from "@/components/CTA/CTA"
import FAQ from "@/components/FAQ/FAQ"
import { seoData, jsonLd } from "@/content/seo"
import { services } from "@/content/services"
import { statistics } from "@/content/statistics"

export default function ConstructionCompanyFreetown() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <>
      <SEOHead seo={seoData.constructionCompanyFreetown} jsonLd={jsonLd.organization} />
      <main id="main-content">
        <section className="relative bg-dark pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-text-muted">
                <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
                <li className="text-dark-border">/</li>
                <li className="text-gold">Construction Company Freetown</li>
              </ol>
            </nav>
            <div className="flex items-center gap-2 text-text-muted text-xs mb-4">
              <MapPin size={12} className="text-gold" />
              <span>Freetown, Sierra Leone</span>
            </div>
            <h1
              className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              #1 Construction Company in{" "}
              <span className="text-gold">Freetown, Sierra Leone</span>
            </h1>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl mb-10">
              HJ Construction Company SL Ltd. is Freetown's leading building contractor. We design
              and build residential homes, commercial spaces, and industrial facilities across Sierra
              Leone with unmatched quality and professionalism.
            </p>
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

        {/* Content section */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <h2
                  className="text-dark text-3xl sm:text-4xl font-extrabold mb-6 leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Why HJ Construction is Freetown's Most Trusted Builder
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  When you're searching for a{" "}
                  <strong>construction company in Freetown</strong>, quality, reliability, and local
                  knowledge matter. HJ Construction Company SL Ltd. has served Freetown and Sierra
                  Leone since {new Date().getFullYear() - 10}, completing over 250 projects for
                  homeowners, businesses, and organizations across the country.
                </p>
                <p className="text-gray-600 text-base leading-relaxed mb-8">
                  Our team of 85+ skilled professionals — engineers, architects, and tradespeople —
                  brings expertise to every project, from small renovations to large-scale commercial
                  construction. We are fully licensed, insured, and committed to delivering
                  exceptional results.
                </p>
                <ul className="space-y-3">
                  {[
                    "Over 10 years operating in Freetown & Sierra Leone",
                    "250+ completed construction projects",
                    "Full residential, commercial & industrial services",
                    "Licensed & certified construction professionals",
                    "On-time delivery with quality guarantee",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                      <span className="text-gray-700 text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&auto=format"
                  alt="HJ Construction Company building project in Freetown Sierra Leone"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center border-t border-gray-100 pt-16">
              {statistics.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-4xl font-extrabold text-dark mb-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-dark mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services summary */}
        <section className="bg-dark py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-white text-2xl sm:text-3xl font-extrabold mb-10 text-center"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Construction Services We Offer in Freetown
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.slice(0, 6).map((s) => (
                <Link
                  key={s.id}
                  to={`/services#${s.id}`}
                  className="flex items-center gap-3 bg-dark-card border border-dark-border hover:border-gold/40 p-4 transition-all duration-200 group"
                >
                  <div className="w-8 h-8 bg-gold/10 flex items-center justify-center shrink-0">
                    <ArrowRight size={14} className="text-gold" />
                  </div>
                  <span className="text-white text-sm font-medium group-hover:text-gold transition-colors">
                    {s.title}
                  </span>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-dark font-bold px-8 py-3.5 text-sm tracking-wide transition-all duration-200"
              >
                View All Services
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <FAQ limit={5} />
        <CTA />
      </main>
    </>
  )
}
