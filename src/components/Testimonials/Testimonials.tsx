import { useState } from "react"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { testimonials } from "@/content/testimonials"

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  const t = testimonials[current]

  return (
    <section
      className="bg-dark-card py-20 lg:py-28 border-t border-dark-border"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="w-8 h-px bg-gold" />
            Client Testimonials
            <span className="w-8 h-px bg-gold" />
          </p>
          <h2
            id="testimonials-heading"
            className="text-white text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What Our Clients Say
          </h2>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        {/* Mobile slider */}
        <div className="lg:hidden">
          <TestimonialCard t={t} />
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 border border-dark-border hover:border-gold text-white/60 hover:text-gold flex items-center justify-center transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                    i === current ? "bg-gold w-4" : "bg-dark-border"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 border border-dark-border hover:border-gold text-white/60 hover:text-gold flex items-center justify-center transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="bg-dark-surface border border-dark-border p-7 relative">
      <Quote size={28} className="text-gold/30 absolute top-6 right-6" />
      <div className="flex mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={14} className="text-gold fill-gold" />
        ))}
      </div>
      <p className="text-white/80 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
      <div className="flex items-center gap-4 pt-5 border-t border-dark-border">
        <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shrink-0">
          <span
            className="text-dark text-xs font-extrabold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.initials}
          </span>
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{t.name}</p>
          <p className="text-text-muted text-xs">
            {t.title} · {t.location}
          </p>
        </div>
      </div>
    </div>
  )
}
