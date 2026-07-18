import { useState } from "react"
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle } from "lucide-react"
import { company } from "@/content/company"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, connect to a backend or email service
    setSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section
      className="bg-dark py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="w-8 h-px bg-gold" />
            Get In Touch
            <span className="w-8 h-px bg-gold" />
          </p>
          <h2
            id="contact-heading"
            className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let's Start Your Project
          </h2>
          <p className="text-text-muted text-base mt-4 max-w-2xl mx-auto leading-relaxed">
            Contact HJ Construction today for a free consultation and quote. We serve Freetown
            and all of Sierra Leone.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <ContactItem
              icon={<Phone size={18} className="text-gold" />}
              label="Phone"
              value={company.phone}
              href={`tel:${company.phone}`}
            />
            <ContactItem
              icon={<MessageCircle size={18} className="text-gold" />}
              label="WhatsApp"
              value={company.phone}
              href={`https://wa.me/${company.whatsapp}`}
              external
            />
            <ContactItem
              icon={<Mail size={18} className="text-gold" />}
              label="Email"
              value={company.email}
              href={`mailto:${company.email}`}
            />
            <ContactItem
              icon={<MapPin size={18} className="text-gold" />}
              label="Office Address"
              value={company.address}
            />

            {/* Business hours */}
            <div className="pt-4 border-t border-dark-border">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-gold" />
                <span
                  className="text-white font-semibold text-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Business Hours
                </span>
              </div>
              <ul className="space-y-2">
                {company.businessHours.map((h) => (
                  <li key={h.day} className="flex justify-between text-xs">
                    <span className="text-text-muted">{h.day}</span>
                    <span className="text-white font-medium">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service areas */}
            <div>
              <p
                className="text-white font-semibold text-sm mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Service Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {company.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="bg-dark-card border border-dark-border text-text-muted text-[10px] px-3 py-1 font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-dark-card border border-dark-border p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                  <CheckCircle size={32} className="text-gold" />
                </div>
                <h3
                  className="text-white text-xl font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Message Received!
                </h3>
                <p className="text-text-muted text-sm max-w-xs leading-relaxed">
                  Thank you for contacting HJ Construction. One of our team will be in touch within
                  24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ name: "", email: "", phone: "", service: "", message: "" })
                  }}
                  className="text-gold text-sm font-semibold hover:text-gold-light transition-colors mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Contact inquiry form">
                <h3
                  className="text-white font-bold text-base mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Send Us an Inquiry
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <FormField
                    label="Full Name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                  />
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <FormField
                    label="Phone / WhatsApp"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+232 ..."
                  />
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-white/70 text-xs font-medium mb-1.5 tracking-wide"
                    >
                      Service Required
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-dark border border-dark-border text-white text-sm px-3 py-2.5 focus:outline-none focus:border-gold transition-colors duration-200"
                    >
                      <option value="">Select a service</option>
                      <option value="Residential Construction">Residential Construction</option>
                      <option value="Commercial Construction">Commercial Construction</option>
                      <option value="Industrial Construction">Industrial Construction</option>
                      <option value="House Renovation">House Renovation</option>
                      <option value="Gypsum Ceiling Installation">Gypsum Ceiling Installation</option>
                      <option value="Painting Services">Painting Services</option>
                      <option value="Electrical Installation">Electrical Installation</option>
                      <option value="Plumbing Services">Plumbing Services</option>
                      <option value="Tiling">Tiling</option>
                      <option value="Interior Finishing">Interior Finishing</option>
                      <option value="General Maintenance">General Maintenance</option>
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-white/70 text-xs font-medium mb-1.5 tracking-wide"
                  >
                    Project Details <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe your project, location, and requirements..."
                    className="w-full bg-dark border border-dark-border text-white text-sm px-3 py-2.5 focus:outline-none focus:border-gold transition-colors duration-200 resize-none placeholder-text-muted"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-dark font-bold py-3.5 text-sm tracking-wide transition-all duration-200 group"
                >
                  Send Inquiry
                  <Send
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-14 border border-dark-border overflow-hidden h-64 lg:h-80">
          <iframe
            src={company.googleMapsEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="HJ Construction Company location in Freetown, Sierra Leone"
            aria-label="Map showing HJ Construction office location in Freetown, Sierra Leone"
          />
        </div>
      </div>
    </section>
  )
}

function ContactItem({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="w-9 h-9 rounded-sm bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <p className="text-text-muted text-xs mb-0.5">{label}</p>
        <p className="text-white text-sm font-medium leading-snug">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a
        href={href}
        className="block hover:opacity-80 transition-opacity"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        aria-label={`${label}: ${value}`}
      >
        {content}
      </a>
    )
  }
  return <div>{content}</div>
}

function FormField({
  label,
  name,
  type,
  value,
  onChange,
  required,
  placeholder,
}: {
  label: string
  name: string
  type: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  placeholder?: string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-white/70 text-xs font-medium mb-1.5 tracking-wide"
      >
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full bg-dark border border-dark-border text-white text-sm px-3 py-2.5 focus:outline-none focus:border-gold transition-colors duration-200 placeholder-text-muted"
      />
    </div>
  )
}
