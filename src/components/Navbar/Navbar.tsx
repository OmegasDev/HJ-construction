import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Phone, Menu, X } from "lucide-react"
import { company } from "@/content/company"
import logoImg from "@/imports/IMG-20260717-WA0000.jpg"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-dark/95 backdrop-blur-md shadow-lg shadow-black/40" : "bg-dark"
      }`}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="HJ Construction Company - Home"
        >
          <img
            src={logoImg}
            alt="HJ Construction Company Logo"
            className="w-10 h-10 lg:w-12 lg:h-12 object-contain rounded"
            loading="eager"
          />
          <div className="hidden sm:block leading-none">
            <span
              className="block text-xs font-bold tracking-widest text-gold uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              HJ Construction
            </span>
            <span className="block text-[10px] text-white/60 tracking-wider uppercase">
              Company SL Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8" role="list">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(link.href)
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-200 pb-1 ${
                    active ? "text-gold" : "text-white/80 hover:text-white"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gold" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* CTA Phone */}
        <a
          href={`tel:${company.phone}`}
          className="hidden lg:flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-dark px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 rounded-sm"
          aria-label={`Call HJ Construction: ${company.phone}`}
        >
          <Phone size={14} />
          <span>{company.phone}</span>
        </a>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white/80 hover:text-white p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden border-t border-dark-border overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="bg-dark px-4 py-4 space-y-1">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`block py-3 px-4 text-sm font-medium tracking-wide border-l-2 transition-all duration-200 ${
                  active
                    ? "text-gold border-gold bg-gold/5"
                    : "text-white/80 border-transparent hover:text-white hover:border-gold/40"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            )
          })}
          <a
            href={`tel:${company.phone}`}
            className="flex items-center gap-2 mt-4 bg-gold text-dark px-4 py-3 text-sm font-bold rounded-sm"
            aria-label={`Call HJ Construction: ${company.phone}`}
          >
            <Phone size={14} />
            <span>{company.phone}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
