import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle } from "lucide-react"
import { company } from "@/content/company"
import { statistics } from "@/content/statistics"

export default function About() {
  return (
    <section
      className="bg-dark-surface border-t border-b border-dark-border py-20 lg:py-28"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main image */}
              <div className="aspect-4/5 overflow-hidden bg-gray-100">
                <img
                 src="/images/Boss-image.jpg"
                  alt="HJ Construction Company leadership and professional team"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              {/* Accent badge */}
              <div className="absolute -bottom-6 -right-6 bg-dark text-white p-6 shadow-2xl">
                <p
                  className="text-3xl font-extrabold text-gold leading-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {company.yearsExperience}
                </p>
                <p className="text-xs text-white tracking-widest uppercase mt-1">
                  Years of<br />Excellence
                </p>
              </div>
              {/* Gold border accent */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-gold" />
            </div>
          </div>

          {/* Text column */}
          <div className="order-1 lg:order-2">
            <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              About HJ Construction
            </p>

            <h2
              id="about-heading"
              className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Sierra Leone's Most{" "}
              <span className="text-gold">Trusted</span> Construction Company
            </h2>

            <p className="text-gray-300 text-base leading-relaxed mb-5">
              HJ Construction Company SL Ltd. has been building Sierra Leone's future since{" "}
              {company.founded}. Based in Freetown, we are a full-service construction and engineering
              company serving residential, commercial, and industrial clients across the country.
            </p>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              Our team of over 85 skilled professionals brings expertise, precision, and a genuine
              commitment to quality to every project we undertake — from a single-family home in
              Freetown to large-scale commercial developments nationwide.
            </p>

            {/* Values list */}
            <ul className="space-y-3 mb-10" role="list">
              {company.values.slice(0, 3).map((v) => (
                <li key={v.title} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-gold mt-0.5 shrink-0" />
                  <span className="text-gray-500 text-sm">
                    <strong className="text-white font-semibold">{v.title}:</strong>{" "}
                    {v.description}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-dark hover:bg-gold text-white hover:text-dark font-bold px-6 py-3.5 text-sm tracking-wide transition-all duration-200 group"
              aria-label="Learn more about HJ Construction"
            >
              Learn Our Story
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Statistics row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 mt-20 pt-8 border-t border-gray-800">
          {statistics.map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-4xl lg:text-5xl font-extrabold text-gray-400 mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-gray-100 mb-1">{stat.label}</p>
              <p className="text-xs text-gray-300">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
