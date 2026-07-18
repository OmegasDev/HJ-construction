import { useEffect } from "react"
import { Link } from "react-router-dom"
import { company } from "@/content/company"

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  return (
    <main className="bg-white min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-gray-500">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li>/</li>
            <li className="text-gray-900">Privacy Policy</li>
          </ol>
        </nav>

        <h1
          className="text-dark text-3xl sm:text-4xl font-extrabold mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Privacy Policy
        </h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: July 2026</p>

        <div className="prose prose-sm max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-dark text-lg font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
              1. Information We Collect
            </h2>
            <p>
              When you contact HJ Construction Company SL Ltd. through our website, we may collect
              your name, email address, phone number, and details about your project. We only collect
              information that you voluntarily provide.
            </p>
          </section>
          <section>
            <h2 className="text-dark text-lg font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
              2. How We Use Your Information
            </h2>
            <p>
              We use your information solely to respond to your inquiry, provide quotations, and
              deliver construction services. We do not sell, rent, or share your personal data with
              third parties except where required by law.
            </p>
          </section>
          <section>
            <h2 className="text-dark text-lg font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
              3. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal
              data against unauthorized access, loss, or disclosure.
            </p>
          </section>
          <section>
            <h2 className="text-dark text-lg font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
              4. Contact
            </h2>
            <p>
              For any privacy-related questions, contact us at{" "}
              <a href={`mailto:${company.email}`} className="text-gold hover:underline">
                {company.email}
              </a>{" "}
              or {company.address}.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
