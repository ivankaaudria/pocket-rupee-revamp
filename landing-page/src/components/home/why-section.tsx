import { Reveal } from "@/components/shared";
import { FeatureCard } from "./feature-card";
import { NBFC_NAME, NBFC_RBI_REG } from "@/lib/constants";

const CARDS = [
  {
    icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
    title: "Compliance & Transparency",
    desc: `Provided by ${NBFC_NAME}, an NBFC registered with RBI Registration No. ${NBFC_RBI_REG}.`,
  },
  {
    icon: <path d="M13 10V3L4 14h7v7l9-11h-7z" />,
    title: "Convenient & Efficient",
    desc: "A fully online process that saves time and effort. No paperwork required, apply from your phone.",
  },
  {
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    title: "Safe & Reliable",
    desc: "User data is transmitted through secure HTTPS encryption and will not be shared without your consent.",
  },
  {
    icon: <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
    title: "User-Centric Experience",
    desc: "Unnecessary steps are minimized to improve your application experience at every stage.",
  },
];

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
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={((i + 1) as 1 | 2 | 3 | 4)}>
              <FeatureCard icon={card.icon} title={card.title} desc={card.desc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
