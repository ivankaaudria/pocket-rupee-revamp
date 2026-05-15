import Image from "next/image";
import { PageHero, SectionHeader, Reveal, Card } from "@/components/shared";
import { NBFC_NAME, NBFC_RBI_REG } from "@/lib/constants";

export const metadata = {
  title: "NBFC Partner | PocketRupee – Fast Loan",
  description:
    "Allen's Housing & Finance Limited is PocketRupee's sole lending NBFC, registered with the Reserve Bank of India. All loan sanctions and disbursements are made exclusively by AHFL.",
};

export default function PartnerPage() {
  return (
    <>
      <PageHero badge="NBFC Partnership" title="Digital Lending Partner"
        subtitle="PocketRupee is a Lending Service Provider. All loans are sanctioned and disbursed by our trusted RBI registered NBFC partner."
        currentPage="Partner" />

      {/* PARTNER SHOWCASE */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid gap-16 items-center md:grid-cols-2">
            <Reveal>
              <div className="rounded-[var(--r-xl)] p-10 text-center relative overflow-hidden shadow-[0_32px_80px_rgba(12,31,63,0.3)] bg-[linear-gradient(135deg,var(--c-primary)_0%,var(--c-primary-light)_100%)]">
                <div className="absolute rounded-full pointer-events-none -top-[60px] -right-[60px] w-[280px] h-[280px] bg-[radial-gradient(circle,rgba(26,94,196,0.45),transparent_70%)]" />
                <div className="absolute rounded-full pointer-events-none -bottom-[40px] left-[10%] w-[180px] h-[180px] bg-[radial-gradient(circle,rgba(245,158,11,0.18),transparent_70%)]" />

                <Image src="/assets/img/ahfl.png" alt={NBFC_NAME} width={140} height={70}
                  className="max-w-[140px] mx-auto mb-6 opacity-90 relative z-[1]" />
                <h3 className="text-white font-bold text-[1.375rem] mb-2 relative z-[1]">{NBFC_NAME}</h3>
                <p className="text-white/60 text-[0.9rem] leading-[1.6] mb-7 relative z-[1]">
                  Non-Banking Financial Company registered with the Reserve Bank of India. The sole lender for all loans facilitated through PocketRupee.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.8125rem] font-bold text-pr-accent relative z-[1] bg-[rgba(245,158,11,0.16)] border border-[rgba(245,158,11,0.32)]">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-pr-accent" fill="none" strokeWidth={2}>
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                  RBI Reg. No. {NBFC_RBI_REG}
                </div>
                <div className="flex items-center justify-center gap-1.5 mt-3 relative z-[1]">
                  <span className="text-[0.75rem] text-white/45">Website:</span>
                  <a href="https://allenhf.in" target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-[0.8125rem] font-bold text-pr-accent no-underline transition-opacity hover:opacity-70">
                    allenhf.in
                    <svg viewBox="0 0 24 24" className="w-3 h-3" stroke="currentColor" fill="none" strokeWidth={2}>
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </div>
                <div className="flex flex-wrap justify-center gap-2 mt-5 relative z-[1]">
                  {[
                    { label: "Terms & Conditions", href: "https://allenhf.in/policy.html" },
                    { label: "Privacy Policy", href: "https://allenhf.in/policy.html" },
                    { label: "DLP Partner Page", href: "https://allenhf.in/digital-lending-platform-partner.html" },
                  ].map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener"
                      className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[0.75rem] font-semibold text-white no-underline transition-colors duration-150 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.22)] hover:bg-[rgba(255,255,255,0.2)] hover:border-[rgba(255,255,255,0.45)]">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <SectionHeader label="About the Partnership" title="Trusted NBFC Since Registration"
                subtitle="Allen's Housing & Finance Limited is a Non-Banking Financial Company registered and supervised by the Reserve Bank of India. All credit decisions, loan sanctions, and disbursements are made solely by AHFL." />
              <div className="flex flex-col gap-4 mt-8">
                <Card
                  icon={<svg viewBox="0 0 24 24" className="w-5 h-5 stroke-white" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>}
                  title="RBI Supervised"
                  description="Operates under the Reserve Bank of India's regulatory framework for Non-Banking Financial Companies."
                />
                <Card
                  icon={<svg viewBox="0 0 24 24" className="w-5 h-5 stroke-white" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
                  title="Fair Practices Code"
                  description="Committed to RBI's Fair Practices Code, ensuring transparency, ethical practices, and customer protection in every loan."
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP MODEL */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-14">
              <SectionHeader label="How It Works" title="The LSP–NBFC Partnership Model"
                subtitle="PocketRupee connects borrowers to AHFL. Each entity plays a distinct, defined role." centered />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="flex flex-wrap items-stretch gap-0">
              {[
                { icon: <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>, title: "Borrower", desc: "Applies for a loan through the PocketRupee mobile app.", tag: "You", primary: false },
                { icon: <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>, title: "PocketRupee", desc: "Collects application, performs initial verification, forwards to AHFL.", tag: "Platform (LSP)", primary: true },
                { icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>, title: "Allen's Housing & Finance Ltd.", desc: "Reviews, approves or rejects, and disburses funds directly to borrower.", tag: "Sole Lender (NBFC)", primary: false },
              ].reduce<React.ReactNode[]>((acc, node, i) => {
                if (i > 0) {
                  acc.push(
                    <div key={`arrow-${i}`} className="flex items-center justify-center px-4 shrink-0">
                      <svg viewBox="0 0 24 24" className="w-8 h-8 stroke-pr-secondary opacity-50" fill="none" strokeWidth={2}>
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                    </div>
                  );
                }
                acc.push(
                  <div key={node.title} className={`flex-1 rounded-[var(--r-md)] p-8 text-center border relative min-w-[180px] ${node.primary ? "border-transparent bg-gradient-to-br from-pr-primary to-pr-primary-light" : "border-[var(--c-border)] bg-pr-bg-alt"}`}>
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 border-2 ${node.primary ? "bg-white/10 border-white/20" : "bg-pr-secondary/10 border-pr-secondary/20"}`}>
                      <svg viewBox="0 0 24 24" className={`w-6 h-6 ${node.primary ? "stroke-white" : "stroke-pr-secondary"}`} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">{node.icon}</svg>
                    </div>
                    <h3 className={`font-extrabold text-[1.0625rem] mb-2 ${node.primary ? "text-white" : "text-pr-text"}`}>{node.title}</h3>
                    <p className={`text-[0.875rem] leading-[1.65] ${node.primary ? "text-white/60" : "text-pr-muted"}`}>{node.desc}</p>
                    <span className={`inline-block mt-4 text-[0.6875rem] font-extrabold tracking-[1.5px] uppercase rounded-full px-3 py-1 ${node.primary ? "text-pr-accent bg-pr-accent/15" : "text-pr-secondary bg-pr-secondary/[0.08]"}`}>
                      {node.tag}
                    </span>
                  </div>
                );
                return acc;
              }, [])}
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMPLIANCE NOTE */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader label="Important Notice" title="Regulatory Disclaimer" />
            <div className="bg-white rounded-[var(--r-lg)] p-9 shadow-[var(--shadow-card)] flex items-start gap-5 mt-8 border border-[var(--c-border)] border-l-4 border-l-pr-accent">
              <div className="w-12 h-12 shrink-0 rounded-[var(--r-sm)] flex items-center justify-center bg-gradient-to-br from-pr-accent to-pr-accent-h">
                <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-white" fill="none" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>
              <div>
                <h3 className="font-extrabold text-[1.0625rem] text-pr-text mb-2">PocketRupee is Not a Lender</h3>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.72]">
                  PocketRupee is a Lending Service Provider (LSP) and is <strong>not</strong> regulated by the Reserve Bank of India as a lending institution. All credit decisions, loan sanctions, and disbursements are made exclusively by Allen&apos;s Housing &amp; Finance Limited, an RBI registered NBFC (Reg. No. {NBFC_RBI_REG}). Loan approval is subject to AHFL&apos;s credit policy and eligibility criteria.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
