import { Link } from "react-router-dom"
import { ArrowRight, Home, Building2, Factory, Hammer, Layers, Paintbrush, Zap, Droplets, Grid3x3, Sparkles, Wrench } from "lucide-react"
import { services } from "@/content/services"

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  home: Home,
  building2: Building2,
  factory: Factory,
  hammer: Hammer,
  layers: Layers,
  paintbrush: Paintbrush,
  zap: Zap,
  droplets: Droplets,
  grid3x3: Grid3x3,
  sparkles: Sparkles,
  wrench: Wrench,
}

interface ServicesProps {
  limit?: number
  showTitle?: boolean
}

export default function Services({ limit, showTitle = true }: ServicesProps) {
  const displayed = limit ? services.slice(0, limit) : services

  return (
    <section
      className="bg-dark py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <div className="text-center mb-14">
            <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              Our Services
              <span className="w-8 h-px bg-gold" />
            </p>
            <h2
  id="services-heading"
  className="text-gray-200 text-[1rem] sm:text-2xl lg:text-5xl font-extrabold leading-tight tracking-tight whitespace-nowrap"
  style={{ fontFamily: "var(--font-display)" }}
>
  Comprehensive Construction Solutions
</h2>
            <p className="text-text-muted text-[0.8rem] mt-4 max-w-2xl mx-auto leading-relaxed">
              From foundations to finishing, HJ Construction delivers every aspect of your project
              with excellence — serving Freetown and all of Sierra Leone.
            </p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayed.map((service) => {
            const Icon = iconMap[service.icon] || Home
            return (
              <article
                key={service.id}
                className="group bg-dark-card border border-dark-border hover:border-gold/40 transition-all duration-300 overflow-hidden"
                aria-label={service.title}
              >
                {/* Image */}
                <div className="aspect-4/3 overflow-hidden bg-dark-surface">
                  <img
                    src={service.image}
                    alt={`${service.title} project in Sierra Leone`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-sm bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <h3
                      className="text-white font-bold text-sm leading-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-text-muted text-xs leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-gold hover:text-gold-light text-xs font-semibold tracking-wide transition-colors duration-200 group/link"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Learn More
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-200 group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {limit && (
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-dark font-bold px-8 py-3.5 text-sm tracking-wide transition-all duration-200 group"
              aria-label="View all our construction services"
            >
              View All Services
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
