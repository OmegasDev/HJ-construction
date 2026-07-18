import { Link } from "react-router-dom"
import { ArrowRight, CalendarDays, ChevronDown } from "lucide-react"

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-dark"
      aria-label="Hero section"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
             src="/images/HJ-logo.png"
          alt="Construction workers on a building site in Sierra Leone"
          className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        object-[90%_center]
        sm:object-center
    "
          loading="eager"
          fetchPriority="high"
        />
        {/* Dark gradient overlay — left heavier for text legibility */}
       <div
    className="absolute inset-0"
    style={{
        background: `
            radial-gradient(
                ellipse 120% 100% at left center,
                rgba(0,0,0,.95) 0%,
                rgba(0,0,0,.85) 45%,
                rgba(0,0,0,.55) 68%,
                rgba(0,0,0,.20) 75%,
                transparent 100%
            )
        `
    }}
/>
        <div className="absolute inset-0 bg-linear-to-t from-dark/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 lg:pt-36 lg:pb-32">
        <div className="max-w-2xl">
          {/* Pre-heading tag */}
          <p
            className="inline-flex items-center gap-2 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="w-8 h-px bg-gold" />
            Building Dreams  <br /> Creating Reality.
            <span className="w-8 h-px bg-gold" />
          </p>

          {/* Main heading */}
          <h1
            className="text-4xl sm:text-4xl lg:text-7xl font-extrabold leading-[1.05] mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="text-white block">Building</span>
            <span className="text-white block">Tomorrow,</span>
            <span className="text-gold block">Together.</span>
          </h1>

          {/* Subtext */}
         <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-10 max-w-xl">
  We deliver high-quality construction solutions for residential, commercial, and
  industrial projects across{" "}
  <strong className="text-white font-medium">Sierra Leone</strong> with integrity and
  excellence.
</p>

          {/* CTA buttons */}
          <div className="flex gap-3">
  <Link
    to="/services"
    className="flex-1 inline-flex items-center justify-center gap-2 bg-gold text-dark font-bold px-3 py-3 text-xs sm:text-sm tracking-wide"
  >
    Our Services
    <ArrowRight size={14} />
  </Link>

  <Link
    to="/contact"
    className="flex-1 inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-3 py-3 text-xs sm:text-sm tracking-wide"
  >
    <CalendarDays size={14} />
    Quote
  </Link>
</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#stats"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/40 hover:text-gold transition-colors duration-200"
        aria-label="Scroll down"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
