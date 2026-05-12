import { Reveal } from "@/components/shared";

const STATS = [
  { num: "₹1,20,000", label: "Maximum Loan Amount" },
  { num: "35%",       label: "Max APR Per Year" },
  { num: "180 Days",  label: "Maximum Loan Tenure" },
];

export function StatsSection() {
  return (
    <section
      className="py-14"
      style={{ background: "linear-gradient(135deg, var(--c-primary) 0%, var(--c-primary-light) 100%)" }}
    >
      <div className="max-w-[var(--max-w)] mx-auto px-5">
        <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <Reveal key={i} delay={(i * 2) as 0 | 2 | 4}>
              <div
                className="font-extrabold mb-1.5 bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent"
                style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontFamily: "var(--font-plus-jakarta)" }}
              >
                {stat.num}
              </div>
              <div className="text-[0.9rem] text-white/65 font-medium">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
