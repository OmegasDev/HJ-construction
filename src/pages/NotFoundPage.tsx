import { Link } from "react-router-dom"
import { ArrowRight, Home } from "lucide-react"

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-dark flex items-center justify-center px-4">
      <div className="text-center">
        <p
          className="text-[120px] sm:text-[180px] font-extrabold leading-none text-dark-border select-none"
          style={{ fontFamily: "var(--font-display)" }}
          aria-hidden="true"
        >
          404
        </p>
        <h1
          className="text-white text-2xl sm:text-3xl font-extrabold mb-4 -mt-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Page Not Found
        </h1>
        <p className="text-text-muted text-base mb-10 max-w-md mx-auto leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-dark font-bold px-7 py-4 text-sm tracking-wide transition-all duration-200 group"
          >
            <Home size={15} />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 border border-dark-border hover:border-gold text-white font-semibold px-7 py-4 text-sm tracking-wide transition-all duration-200 group"
          >
            Contact Us
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  )
}
