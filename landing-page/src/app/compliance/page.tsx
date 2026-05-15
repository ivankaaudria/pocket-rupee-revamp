import { PageHero, SectionHeader, Reveal } from "@/components/shared";
import { COMPLIANCE_CARDS, REGULATORY_DISCLOSURES } from "./constants";

export const metadata = {
  title: "Compliance | PocketRupee – Fast Loan",
  description:
    "PocketRupee complies with RBI's Digital Lending Guidelines (2022), Fair Practices Code, and KYC norms. View our mandatory regulatory disclosures and data privacy commitments.",
};

export default function CompliancePage() {
  return (
    <>
      <PageHero badge="Regulatory" title="Compliance"
        subtitle="PocketRupee operates transparently in compliance with applicable RBI guidelines and digital lending regulations in India."
        currentPage="Compliance" />

      {/* COMPLIANCE CARDS */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-12">
              <SectionHeader label="Regulatory Framework" title="Our Compliance Commitments"
                subtitle="We adhere strictly to all applicable RBI guidelines governing digital lending and Lending Service Providers."
                centered />
            </div>
          </Reveal>
          <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]">
            {COMPLIANCE_CARDS.map((card, i) => (
              <Reveal key={card.title} delayMs={i * 250} className="h-full">
                <div className="bg-white rounded-[var(--r-md)] shadow-[var(--shadow-card)] border border-[var(--c-border)] overflow-hidden h-full flex flex-col">
                  <div className="p-7 flex items-center gap-4 bg-gradient-to-br from-pr-primary to-pr-secondary">
                    <div className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center bg-white/15">
                      <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-white" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">{card.icon}</svg>
                    </div>
                    <h3 className="text-white text-[1.0625rem] font-bold">{card.title}</h3>
                  </div>
                  <div className="p-7 font-medium flex-1">
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.75] mb-3">{card.body}</p>
                    <ul className="flex flex-col gap-2.5 list-none">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-[0.9rem] text-pr-muted leading-[1.65]">
                          <span className="w-[18px] h-[18px] shrink-0 rounded-full bg-gradient-to-br from-pr-secondary to-pr-primary mt-[3px] inline-block" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DISCLOSURES TABLE */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader label="Key Disclosures" title="Mandatory Regulatory Disclosures" />
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-12 overflow-x-auto rounded-[var(--r-md)] shadow-[var(--shadow-card)] border border-[var(--c-border)]">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-pr-primary to-pr-secondary">
                    {["Disclosure Item", "Details", "Notes"].map((h) => (
                      <th key={h} className="p-4 px-5 text-left text-[0.75rem] font-bold tracking-[1px] uppercase text-white/85">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REGULATORY_DISCLOSURES.map((row, i) => (
                    <tr key={row.item} className={i < REGULATORY_DISCLOSURES.length - 1 ? "border-b border-[var(--c-border)]" : ""}>
                      <td className="p-4 px-5 text-[0.9rem] font-bold text-pr-primary align-top">{row.item}</td>
                      <td className="p-4 px-5 text-[0.9rem] text-pr-text align-top font-medium">{row.detail}</td>
                      <td className="p-4 px-5 text-[0.9rem] text-pr-muted align-top font-medium">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
