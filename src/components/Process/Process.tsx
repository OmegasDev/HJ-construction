import { constructionProcess } from "@/content/statistics"

export default function Process() {
  return (
    <section
      className="bg-white py-20 lg:py-28"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="w-8 h-px bg-gold" />
            How We Work
            <span className="w-8 h-px bg-gold" />
          </p>
          <h2
            id="process-heading"
            className="text-dark text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Construction Process
          </h2>
          <p className="text-gray-500 text-base mt-4 max-w-2xl mx-auto leading-relaxed">
            Every successful project starts with a clear, structured process. Here is how HJ
            Construction delivers results from consultation to handover.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {constructionProcess.map((step, index) => (
            <div
              key={step.step}
              className="group relative p-8 border border-gray-100 hover:border-gold/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Step number */}
              <div className="absolute -top-4 left-8">
                <span
                  className="bg-gold text-dark text-xs font-extrabold px-3 py-1 tracking-widest"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step.step}
                </span>
              </div>

              {/* Connector line (desktop only, not last row) */}
              {index < constructionProcess.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-px bg-gray-200 z-10" />
              )}

              <h3
                className="text-dark font-bold text-base mt-4 mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
