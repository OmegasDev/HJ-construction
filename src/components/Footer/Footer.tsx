import { Link } from "react-router-dom"
import { Phone, Mail, MapPin } from "lucide-react"
import { company } from "@/content/company"
import logoImg from "@/imports/IMG-20260717-WA0000.jpg"

const serviceLinks = [
  { label: "Residential Construction", href: "/services#residential-construction" },
  { label: "Commercial Construction", href: "/services#commercial-construction" },
  { label: "House Renovation", href: "/services#house-renovation" },
  { label: "Gypsum Ceiling Installation", href: "/services#gypsum-ceiling-installation" },
  { label: "Interior Finishing", href: "/services#interior-finishing" },
  { label: "Painting Services", href: "/services#painting-services" },
]

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

const seoLinks = [
  { label: "Construction Company Freetown", href: "/construction-company-freetown" },
  { label: "Building Contractor Freetown", href: "/building-contractor-freetown" },
  { label: "House Renovation Freetown", href: "/house-renovation-freetown" },
  { label: "Gypsum Ceiling Freetown", href: "/gypsum-ceiling-installation-freetown" },
  { label: "Interior Finishing Freetown", href: "/interior-finishing-freetown" },
  { label: "Painting Services Freetown", href: "/painting-services-freetown" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark border-t border-dark-border" role="contentinfo">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5" aria-label="HJ Construction - Home">
              <img
                src={logoImg}
                alt="HJ Construction Company Logo"
                className="w-10 h-10 object-contain rounded"
                loading="lazy"
              />
              <div className="leading-none">
                <span
                  className="block text-xs font-bold tracking-widest text-gold uppercase"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  HJ Construction
                </span>
                <span className="block text-[10px] text-white/50 tracking-wider uppercase">
                  Company SL Ltd.
                </span>
              </div>
            </Link>
            <p className="text-text-muted text-xs leading-relaxed mb-6">
              Sierra Leone's trusted construction company. Building residential, commercial, and
              industrial projects across Freetown and nationwide with excellence.
            </p>

            {/* Contact quick access */}
            <address className="not-italic space-y-2.5">
              <a
                href={`tel:${company.phone}`}
                className="flex items-center gap-2 text-text-muted hover:text-gold text-xs transition-colors group"
                aria-label={`Call us: ${company.phone}`}
              >
                <Phone size={12} className="text-gold shrink-0" />
                <span>{company.phone}</span>
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 text-text-muted hover:text-gold text-xs transition-colors group"
                aria-label={`Email us: ${company.email}`}
              >
                <Mail size={12} className="text-gold shrink-0" />
                <span>{company.email}</span>
              </a>
              <div className="flex items-start gap-2 text-text-muted text-xs">
                <MapPin size={12} className="text-gold shrink-0 mt-0.5" />
                <span>{company.address}</span>
              </div>
            </address>

            {/* Social */}
            <div className="flex gap-3 mt-6">
                      <SocialLink href={company.socialMedia.facebook} label="Facebook">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </SocialLink>
              <SocialLink href={company.socialMedia.instagram} label="Instagram">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </SocialLink>
              <SocialLink href={company.socialMedia.linkedin} label="LinkedIn">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </SocialLink>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className="text-white font-bold text-xs tracking-widest uppercase mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-muted hover:text-gold text-xs transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-white font-bold text-xs tracking-widest uppercase mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Services
            </h3>
            <ul className="space-y-2.5" role="list">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-muted hover:text-gold text-xs transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas / SEO links */}
          <div>
            <h3
              className="text-white font-bold text-xs tracking-widest uppercase mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Service Areas
            </h3>
            <ul className="space-y-2.5" role="list">
              {seoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-muted hover:text-gold text-xs transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-text-dim text-[11px] flex flex-wrap items-center justify-center gap-1">
  <span>© {year} HJ Construction Company SL Ltd. All rights reserved.</span>
  <span>•</span>
  <span>
    Developed by{" "}
    <a
      href="https://octadevs.com.ng"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gold hover:underline transition-colors"
    >
      OctaDevs
    </a>
  </span>
</p>
          <div className="flex items-center gap-2 text-text-dim text-[11px]">
            <span>Freetown, Sierra Leone</span>
            <span>·</span>
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-8 h-8 rounded-sm border border-dark-border hover:border-gold text-text-muted hover:text-gold flex items-center justify-center transition-all duration-200"
      aria-label={label}
    >
      {children}
    </a>
  )
}
