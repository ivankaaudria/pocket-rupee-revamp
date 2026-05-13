import { PageHero, SectionHeader, Reveal } from "@/components/shared";
import { NBFC_NAME, NBFC_RBI_REG } from "@/lib/constants";

export const metadata = { title: "Compliance | PocketRupee – Fast Loan" };

const complianceCards = [
  {
    icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>,
    title: "RBI Digital Lending Guidelines",
    body: "PocketRupee complies with the RBI's Guidelines on Digital Lending (September 2022) and all subsequent circulars. Key compliance areas include:",
    points: ["Loan disbursement only to borrower's bank account — no pass-through accounts", "Key Fact Statement (KFS) provided to borrower before loan execution", "Annual Percentage Rate (APR) disclosed upfront", "Cooling-off period provided as per guidelines"],
    delay: 1,
  },
  {
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
    title: "Fair Practices Code",
    body: "Our NBFC partner, Allen's Housing & Finance Limited, operates under RBI's Fair Practices Code for NBFCs. Key principles:",
    points: ["Transparent communication of loan terms, fees, and charges", "No misleading advertisements or misrepresentation", "Ethical recovery practices — no harassment or coercion", "Proper grievance redressal mechanism in place"],
    delay: 2,
  },
  {
    icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    title: "KYC Norms",
    body: "We follow RBI's Know Your Customer (KYC) norms as mandated for digital lending. KYC verification includes:",
    points: ["Aadhaar-based OTP verification", "PAN card verification through NSDL/UTIISL", "Liveness check via selfie verification", "Bank account verification via penny drop or NACH"],
    delay: 3,
  },
  {
    icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></>,
    title: "Data Privacy & Security",
    body: "User data is handled in compliance with applicable data protection laws and RBI's data security norms:",
    points: ["All data transmission via 256-bit HTTPS encryption", "User data not shared without explicit consent", "Data stored on secure servers in India", "Users can request data deletion as per applicable law"],
    delay: 4,
  },
];

const disclosures = [
  { item: "Platform Type", detail: "Lending Service Provider (LSP)", note: "Not a lender; not regulated by RBI as a lending institution" },
  { item: "NBFC Partner", detail: NBFC_NAME, note: `RBI Registration No. ${NBFC_RBI_REG}` },
  { item: "Loan Disbursement", detail: "Directly to borrower's bank account", note: "No intermediate or pass-through accounts used" },
  { item: "Interest Rate (APR)", detail: "Maximum 35% per annum", note: "Disclosed in Key Fact Statement before loan acceptance" },
  { item: "Processing Fee", detail: "Variable — based on loan amount & tenure", note: "18% GST applicable on processing fee" },
  { item: "Grievance Redressal", detail: "Four tier escalation system", note: "See Grievance page for contact details" },
  { item: "Cooling-off Period", detail: "As per RBI guidelines", note: "Disclosed in loan agreement" },
  { item: "Data Storage", detail: "India-based servers only", note: "No cross-border transfer of personal data" },
];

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
            {complianceCards.map((card, i) => (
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
                  {disclosures.map((row, i) => (
                    <tr key={row.item} className={i < disclosures.length - 1 ? "border-b border-[var(--c-border)]" : ""}>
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
