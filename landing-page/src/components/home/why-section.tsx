import { Reveal } from "@/components/shared";
import { FeatureCard } from "./feature-card";
import { WHY_FEATURE_CARDS } from "./constants";


export function WhySection() {
  return (
    <section className="py-[100px] bg-pr-bg">
      <div className="max-w-[var(--max-w)] mx-auto px-5">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-14">
            <span className="block text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3 [font-family:var(--font-plus-jakarta)]">
              Why PocketRupee
            </span>
            <h2 className="font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18] text-[clamp(1.5rem,4vw,2.125rem)] [font-family:var(--font-plus-jakarta)]">
              Why Choose PocketRupee?
            </h2>
            <p className="text-[1rem] text-pr-muted leading-[1.78] mx-auto font-semibold">
              Transparent, fast, and secure personal loans from an RBI registered NBFC.
            </p>
          </div>
        </Reveal>

        {/* 4-col grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_FEATURE_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={((i + 1) as 1 | 2 | 3 | 4)}>
              <FeatureCard icon={card.icon} title={card.title} desc={card.desc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
