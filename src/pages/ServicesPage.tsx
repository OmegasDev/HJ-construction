import { useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Home, Building2, Factory, Hammer, Layers, Paintbrush,
  Zap, Droplets, Grid3x3, Sparkles, Wrench, ArrowRight, CheckCircle,
} from "lucide-react"
import SEOHead from "@/components/SEO/SEOHead"
import CTA from "@/components/CTA/CTA"
import { seoData } from "@/content/seo"
import { services } from "@/content/services"

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  home: Home, building2: Building2, factory: Factory, hammer: Hammer,
  layers: Layers, paintbrush: Paintbrush, zap: Zap, droplets: Droplets,
  grid3x3: Grid3x3, sparkles: Sparkles, wrench: Wrench,
}

export default function ServicesPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
    // Handle anchor scroll after mount
    const hash = window.location.hash
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: "smooth" })
      }, 100)
    }
  }, [])

  return (
    <>
      <SEOHead seo={seoData.services} />
      <main id="main-content">
        {/* Hero */}
        <section className="relative bg-dark pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&h=600&fit=crop&auto=format&q=60"
              alt="HJ Construction services overview"
              className="w-full h-full object-cover opacity-20"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark to-dark/60" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-text-muted">
                <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
                <li className="text-dark-border">/</li>
                <li className="text-gold">Services</li>
              </ol>
            </nav>
            <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              What We Do
            </p>
            <h1
              className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Comprehensive Construction Services in Sierra Leone
            </h1>
            <p className="text-white/60 text-base mt-5 max-w-xl leading-relaxed">
              From foundations to finishing, HJ Construction delivers every service you need across
              Freetown and Sierra Leone with guaranteed quality.
            </p>
          </div>
        </section>

        {/* Services detailed */}
        <section className="bg-dark py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Home
              const isEven = index % 2 === 0
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center scroll-mt-24"
                  aria-labelledby={`service-${service.id}-heading`}
                >
                  <div className={`${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="aspect-[16/10] overflow-hidden bg-dark-card">
                      <img
                        src={service.image}
                        alt={`${service.title} project in Freetown, Sierra Leone`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={`${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center">
                        <Icon size={18} className="text-gold" />
                      </div>
                      <span className="text-gold text-xs font-bold tracking-widest uppercase">
                        Service {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2
                      id={`service-${service.id}-heading`}
                      className="text-white text-2xl sm:text-3xl font-extrabold mb-4 tracking-tight leading-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {service.title}
                    </h2>
                    <p className="text-text-muted text-base leading-relaxed mb-6">
                      {service.longDescription}
                    </p>
                    <ul className="grid grid-cols-2 gap-2.5 mb-8" role="list">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-white/80">
                          <CheckCircle size={14} className="text-gold shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-bold px-6 py-3 text-sm tracking-wide transition-all duration-200 group"
                      aria-label={`Get a quote for ${service.title}`}
                    >
                      Get a Quote
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <CTA />
      </main>
    </>
  )
}
