import { useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle, Target, Eye } from "lucide-react"
import SEOHead from "@/components/SEO/SEOHead"
import CTA from "@/components/CTA/CTA"
import { seoData } from "@/content/seo"
import { company } from "@/content/company"
import { statistics } from "@/content/statistics"

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <>
      <SEOHead seo={seoData.about} />
      <main id="main-content">
        {/* Page hero */}
        <section className="relative bg-dark pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
  src="/images/post-1.jpg"
  alt="HJ Construction bedroom interior project"
  className="w-full h-full object-cover object-center opacity-20"
  loading="eager"
/>
            <div className="absolute inset-0 bg-gradient-to-r from-dark to-dark/60" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-text-muted">
                <li>
                  <Link to="/" className="hover:text-gold transition-colors">
                    Home
                  </Link>
                </li>
                <li className="text-dark-border">/</li>
                <li className="text-gold">About Us</li>
              </ol>
            </nav>
            <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              About HJ Construction
            </p>
            <h1
              className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-2xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Building Sierra Leone's Future
            </h1>
          </div>
        </section>

        {/* Story section */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                   <img
                 src="/images/Boss-image.jpg"
                  alt="HJ Construction Company leadership and professional team"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-dark p-6 shadow-2xl">
                  <p
                    className="text-3xl font-extrabold text-gold leading-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {company.founded}
                  </p>
                  <p className="text-xs text-white/70 tracking-widest uppercase mt-1">
                    Year Founded
                  </p>
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-gold" />
              </div>

              <div>
                <h2
                  className="text-dark text-3xl sm:text-4xl font-extrabold leading-tight mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Our Story
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  HJ Construction Company SL Ltd. was established with a singular purpose: to raise
                  the standard of construction in Sierra Leone. Founded in {company.founded} in
                  Freetown, we began as a dedicated residential construction firm and have grown into
                  one of the country's most comprehensive construction and engineering companies.
                </p>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  Over the past decade, we have completed more than 250 projects across residential,
                  commercial, and industrial sectors — earning the trust of over 180 clients
                  throughout Sierra Leone. Our growth has been built on a simple foundation: deliver
                  what we promise, with quality that exceeds expectations.
                </p>
                <p className="text-gray-600 text-base leading-relaxed mb-8">
                  Today, our team of 85+ professionals — engineers, architects, project managers,
                  skilled tradespeople, and support staff — work together to deliver construction
                  solutions that transform communities and stand the test of time.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-dark hover:bg-gold text-white hover:text-dark font-bold px-6 py-3.5 text-sm tracking-wide transition-all duration-200 group"
                >
                  Start a Project
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-dark py-16 border-t border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {statistics.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-4xl lg:text-5xl font-extrabold text-gold mb-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-white mb-1">{stat.label}</p>
                  <p className="text-xs text-text-muted">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-dark-surface border-t border-dark-border py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10">
              <div className="bg-dark border border-dark-border p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Target size={18} className="text-gold" />
                  </div>
                  <h2
                    className="text-white text-xl font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Our Mission
                  </h2>
                </div>
                <p className="text-text-muted text-base leading-relaxed">{company.mission}</p>
              </div>
              <div className="bg-dark border border-dark-border p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Eye size={18} className="text-gold" />
                  </div>
                  <h2
                    className="text-white text-xl font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Our Vision
                  </h2>
                </div>
                <p className="text-text-muted text-base leading-relaxed">{company.vision}</p>
              </div>
            </div>

            {/* Values */}
            <div className="mt-12">
              <h2
                className="text-white text-2xl font-extrabold mb-8 text-center"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Our Core Values
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {company.values.map((v) => (
                  <div
                    key={v.title}
                    className="bg-dark border border-dark-border p-6 hover:border-gold/40 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle size={16} className="text-gold shrink-0" />
                      <h3
                        className="text-white font-bold text-sm"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {v.title}
                      </h3>
                    </div>
                    <p className="text-text-muted text-xs leading-relaxed">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
    </>
  )
}
