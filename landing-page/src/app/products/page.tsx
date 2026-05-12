import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionHeader, Reveal } from "@/components/shared";
import { RepaymentCalculator } from "@/components/products/repayment-calculator";

export const metadata = { title: "Loan Products | PocketRupee – Fast Loan" };

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

const stats = [
  { label: "Loan Amount", value: "₹3,000", accent: "– ₹1,20,000" },
  { label: "Loan Tenure", value: "15 days", accent: "– 180 days" },
  { label: "Max APR", value: "35%", accent: "per year" },
  { label: "Processing Fee", value: "Variable", accent: "+ 18% GST" },
];

const feeRows = [
  { loan: "₹3,000 – ₹10,000", tenure: "15–30 days", fee: "Based on tenure", note: "18% GST on fee" },
  { loan: "₹10,001 – ₹30,000", tenure: "30–90 days", fee: "Based on tenure", note: "18% GST on fee" },
  { loan: "₹30,001 – ₹60,000", tenure: "90–180 days", fee: "Based on tenure", note: "18% GST on fee" },
  { loan: "₹60,001 – ₹1,20,000", tenure: "90–180 days", fee: "Based on tenure", note: "18% GST on fee" },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero badge="Loan Products" title="Our Loan Products"
        subtitle="Transparent, short-term personal loans with no hidden charges — from ₹3,000 to ₹1,20,000."
        currentPage="Products" />

      {/* PRODUCT HIGHLIGHT */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="rounded-[var(--r-xl)] p-12 relative overflow-hidden shadow-[0_32px_80px_rgba(12,31,63,0.28)] bg-gradient-to-br from-pr-primary to-pr-primary-light">
              <div className="absolute rounded-full pointer-events-none" style={{ top: -80, right: -80, width: 320, height: 320, background: "radial-gradient(circle, rgba(26,94,196,0.5), transparent 70%)" }} />
              <div className="absolute rounded-full pointer-events-none" style={{ bottom: -40, left: "20%", width: 200, height: 200, background: "radial-gradient(circle, rgba(245,158,11,0.2), transparent 70%)" }} />

              <h2 className="text-white font-extrabold mb-2 relative z-[1]" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>Personal Loan — PocketRupee</h2>
              <p className="text-white/55 text-[0.9375rem] mb-10 relative z-[1]">Powered by Allen&apos;s Housing &amp; Finance Limited, RBI Registered NBFC</p>

              <div className="grid gap-4 relative z-[1]" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[var(--r-md)] p-5 bg-white/10 border border-white/15">
                    <div className="text-[0.75rem] font-bold uppercase tracking-[1px] text-white/50 mb-2">{stat.label}</div>
                    <div className="font-extrabold text-white text-[1.375rem]">{stat.value}</div>
                    <div className="text-pr-accent text-[0.8125rem] font-semibold mt-0.5">{stat.accent}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* REPAYMENT CALCULATOR */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid gap-16 items-start md:grid-cols-2">
            <Reveal>
              <SectionHeader label="Estimate Repayment" title="Repayment Calculator"
                subtitle="Use this calculator to estimate your repayment. Actual amounts are confirmed in your loan agreement before disbursement." />
              <div className="flex flex-col gap-5 mt-8">
                {[
                  { icon: <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>, title: "Transparent APR", desc: "Maximum Annual Percentage Rate (APR) does not exceed 35% per year, disclosed upfront." },
                  { icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></>, title: "Key Fact Statement", desc: "You receive a KFS before accepting any loan — showing exact interest, fees, and repayment schedule." },
                  { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>, title: "No Hidden Charges", desc: "Only processing fee (+ 18% GST) and interest are charged. No prepayment penalty for early closure." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br from-pr-primary to-pr-secondary">
                      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-white" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>{item.icon}</svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-[0.9375rem] text-pr-text mb-1">{item.title}</h4>
                      <p className="text-[0.875rem] text-pr-muted leading-[1.65]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={2}>
              <RepaymentCalculator />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-12">
              <SectionHeader label="Eligibility" title="Who Can Apply?" centered />
            </div>
          </Reveal>
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
            {[
              { icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>, title: "Indian Resident", desc: "Must be an Indian citizen residing in India." },
              { icon: <><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></>, title: "PAN & Aadhaar", desc: "Valid PAN card and Aadhaar linked to mobile number." },
              { icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>, title: "Active Bank Account", desc: "Bank account with valid IFSC for loan disbursement." },
              { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, title: "Age 18+", desc: "Minimum 18 years of age at the time of application." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={((i % 4) + 1) as 1|2|3|4}>
                <div className="bg-white rounded-[var(--r-md)] p-6 border border-[var(--c-border)] shadow-[var(--shadow-card)] text-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-gradient-to-br from-pr-primary to-pr-secondary">
                    <svg viewBox="0 0 24 24" className="w-[20px] h-[20px] stroke-white" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>{item.icon}</svg>
                  </div>
                  <h3 className="font-bold text-[0.9375rem] text-pr-text mb-2">{item.title}</h3>
                  <p className="text-[0.85rem] text-pr-muted leading-[1.6]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEE TABLE */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader label="Fee Structure" title="Loan Fee Overview"
              subtitle="Processing fees are variable and depend on the loan amount and tenure. Exact fees are disclosed in the Key Fact Statement before loan acceptance." />
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 overflow-x-auto rounded-[var(--r-md)] shadow-[var(--shadow-card)] border border-[var(--c-border)]">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-pr-primary to-pr-secondary">
                    {["Loan Amount", "Tenure Range", "Processing Fee", "Note"].map((h) => (
                      <th key={h} className="p-4 px-5 text-left text-[0.75rem] font-bold tracking-[1px] uppercase text-white/85">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {feeRows.map((row, i) => (
                    <tr key={i} className={i < feeRows.length - 1 ? "border-b border-[var(--c-border)]" : ""}>
                      <td className="p-4 px-5 text-[0.9rem] font-bold text-pr-primary">{row.loan}</td>
                      <td className="p-4 px-5 text-[0.9rem] text-pr-text">{row.tenure}</td>
                      <td className="p-4 px-5 text-[0.9rem] text-pr-text">{row.fee}</td>
                      <td className="p-4 px-5 text-[0.9rem] text-pr-muted">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center relative overflow-hidden bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(26,94,196,0.5), transparent 60%)" }} />
        <div className="max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
          <Reveal>
            <h2 className="font-extrabold text-white mb-4" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>Ready to Apply?</h2>
            <p className="text-white/65 max-w-[480px] mx-auto mb-9">Download the PocketRupee app and apply for a personal loan in minutes.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href={GOOGLE_PLAY} target="_blank" rel="noopener"
                className="inline-flex items-center gap-2 text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-md)] no-underline shadow-[0_4px_20px_rgba(26,94,196,0.35)]"
                style={{ background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)" }}>
                Download on Google Play
              </a>
              <Link href="/how-to-apply" className="inline-flex items-center bg-transparent text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-md)] no-underline border-2 border-white/30">
                How to Apply
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
