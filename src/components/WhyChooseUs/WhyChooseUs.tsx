import {
  Award,
  Truck,
  HardHat,
  Headphones,
  Building2,
  Users,
  Sparkles,
} from "lucide-react";
import { whyChooseIntro, whyChooseUs } from "@/content/statistics";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  award: Award,
  truck: Truck,
  "hard-hat": HardHat,
  headphones: Headphones,
  building: Building2,
  users: Users,
  sparkles: Sparkles,
};

export default function WhyChooseUs() {
  return (
    <section
      className="bg-dark border-t border-b border-dark-border py-14 lg:py-16"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

  <div className="max-w-3xl mb-12">
     <p
              className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="w-8 h-px bg-gold" />
              why choose us
              <span className="w-8 h-px bg-gold" />
            </p>

    <h2
      id="why-choose-heading"
      className="text-gray-200 text-[0.9rem] sm:text-2xl lg:text-5xl font-extrabold leading-tight tracking-tight whitespace-nowrap"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {whyChooseIntro.heading}
    </h2>

    <p className="text-text-muted text-[0.8rem] mt-4 max-w-2xl mx-auto leading-relaxed">
      {whyChooseIntro.description}
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {whyChooseUs.map((item) => {
      const Icon = iconMap[item.icon] || Award

      return (
        <div
          key={item.title}
          className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-gold/40 transition-colors"
        >
          <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-5">
            <Icon className="text-gold" size={22} />
          </div>

          <h3
            className="text-white font-bold text-lg mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.title}
          </h3>

          <p className="text-text-muted leading-7">
            {item.description}
          </p>
        </div>
      )
    })}
  </div>
</div>
    </section>
  );
}
