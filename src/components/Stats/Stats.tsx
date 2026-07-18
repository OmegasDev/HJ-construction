import { ShieldCheck, Users, Clock, BadgeDollarSign } from "lucide-react"
import { valueProps } from "@/content/statistics"

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  "shield-check": ShieldCheck,
  users: Users,
  clock: Clock,
  "badge-dollar-sign": BadgeDollarSign,
}

export default function Stats() {
  return (
    <section
      id="stats"
      className="bg-white lg:border-y lg:border-dark-border"
      aria-label="Key value propositions"
    >
      <div className="max-w-7xl mx-auto px-0 sm:px-2 lg:px-8 py-2 lg:py-10">
        <div className="grid grid-cols-4">
          {valueProps.map((prop, index) => {
            const Icon = iconMap[prop.icon] || ShieldCheck

            return (
              <div
                key={prop.title}
                className="relative px-2 sm:px-4 lg:px-3 py-3"
              >
                {index !== valueProps.length - 1 && (
                  <div className="absolute right-0 top-4 h-28 lg:top-0 lg:h-full w-px bg-gray-200" />
                )}

                <div className="w-10 h-10 sm:w-10 sm:h-10 lg:w-14 lg:h-14 rounded-xl bg-white shadow-md flex items-center justify-center mb-2 lg:mb-5">
                  <Icon
                    size={18}
                    className="text-gold sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                  />
                </div>

                <h3
                  className="text-[11px] sm:text-sm lg:text-lg font-semibold text-gray-900 leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {prop.title}
                </h3>

                <p className="mt-1 text-[9.5px] sm:text-xs lg:text-sm leading-relaxed text-gray-500">
                  {prop.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}