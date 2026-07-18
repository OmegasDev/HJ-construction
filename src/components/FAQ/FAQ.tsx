import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { faqs } from "@/content/faq"

interface FAQProps {
  limit?: number
}

export default function FAQ({ limit }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const displayed = limit ? faqs.slice(0, limit) : faqs

  return (
    <section
      className="bg-white py-20 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="w-8 h-px bg-gold" />
            Frequently Asked Questions
            <span className="w-8 h-px bg-gold" />
          </p>
          <h2
            id="faq-heading"
            className="text-dark text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Questions We Get Asked
          </h2>
          <p className="text-gray-500 text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about working with HJ Construction in Freetown and across
            Sierra Leone.
          </p>
        </div>

        <dl className="space-y-3">
          {displayed.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-100 hover:border-gold/20 transition-colors duration-200"
            >
              <dt>
                <button
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span
                    className="text-dark font-semibold text-sm leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {faq.question}
                  </span>
                  <span className="shrink-0 w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center">
                    {openIndex === index ? (
                      <Minus size={12} className="text-gold" />
                    ) : (
                      <Plus size={12} className="text-gray-400" />
                    )}
                  </span>
                </button>
              </dt>
              <dd
                id={`faq-answer-${index}`}
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-80" : "max-h-0"
                }`}
              >
                <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
