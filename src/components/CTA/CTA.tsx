import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import logoImg from "@/imports/IMG-20260717-WA0000.jpg"

export default function CTA() {
  return (
    <section
      className="relative overflow-hidden bg-dark py-16 lg:py-20"
      aria-labelledby="cta-heading"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center shrink-0">
              <img
                src={logoImg}
                alt="HJ Construction Logo"
                className="w-10 h-10 object-contain rounded-full"
                loading="lazy"
              />
            </div>
            <div>
              <h2
                id="cta-heading"
                className="text-white text-xl sm:text-2xl lg:text-3xl font-extrabold leading-tight tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ready to Build Your Dream Project?
              </h2>
              <p className="text-white/60 text-sm mt-1">
                Let's bring your vision to life with excellence and integrity.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-bold px-8 py-4 text-sm tracking-wide transition-all duration-200 group"
            aria-label="Get a free construction consultation"
          >
            Get a Free Consultation
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
