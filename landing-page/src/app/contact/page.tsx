import Link from "next/link";
import { PageHero, SectionHeader, Reveal, Card } from "@/components/shared";

export const metadata = { title: "Grievance Redressal | PocketRupee – Fast Loan" };

const tiers = [
  {
    num: "Tier 1", title: "Customer Support", desc: "First point of contact for all queries and complaints.",
    contacts: [
      { icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>, label: "Email", value: "support@pocketrupee.in", href: "mailto:support@pocketrupee.in" },
      { icon: <><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>, label: "In-App Support", value: "Help section inside the PocketRupee app" },
      { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, label: "Response Time", value: "1–3 Business Days" },
    ],
    red: false,
  },
  {
    num: "Tier 2", title: "Grievance Officer", desc: "Escalate if unresolved by customer support within 3 days.",
    contacts: [
      { icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>, label: "Designation", value: "Grievance Officer, PocketRupee" },
      { icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>, label: "Email", value: "grievance@pocketrupee.in", href: "mailto:grievance@pocketrupee.in" },
      { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, label: "Response Time", value: "Up to 5 Business Days" },
    ],
    red: false,
  },
  {
    num: "Tier 3", title: "Nodal Officer", desc: "Final escalation if unresolved after Grievance Officer.",
    contacts: [
      { icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>, label: "Designation", value: "Nodal Officer / Principal Officer" },
      { icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>, label: "Email", value: "nodal@pocketrupee.in", href: "mailto:nodal@pocketrupee.in" },
      { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, label: "Response Time", value: "Up to 7 Business Days" },
    ],
    red: false,
  },
];

const tier4 = [
  { title: "RBI Complaint Management System", desc: "For complaints not resolved within 30 days by the Regulated Entity.", portal: "cms.rbi.org.in", href: "https://cms.rbi.org.in" },
  { title: "Sachet Portal", desc: "RBI's portal to report unauthorised digital lending practices.", portal: "sachet.rbi.org.in", href: "https://sachet.rbi.org.in" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero badge="Grievance Redressal" title="Grievance Redressal"
        subtitle="We take your concerns seriously. Use the channels below to raise complaints, and we will respond promptly and fairly."
        currentPage="Grievance" />

      {/* INTRO */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid gap-16 items-start md:grid-cols-2">
            <Reveal>
              <SectionHeader label="Our Commitment" title="We Resolve Complaints Fairly"
                subtitle="PocketRupee is committed to resolving all customer grievances in a timely, fair, and transparent manner, in compliance with RBI's Guidelines on Digital Lending." />
              <p className="text-[0.9375rem] text-pr-muted leading-[1.75] mt-6">
                We have a structured four-tier escalation system to ensure that every complaint is addressed. Start with Tier 1 and escalate only if unresolved within the stated timeline.
              </p>
              <div className="flex flex-col gap-3 mt-6">
                {[
                  { color: "bg-pr-accent", label: "Tier 1 (Customer Support): 1–3 business days" },
                  { color: "bg-pr-secondary", label: "Tier 2 (Grievance Officer): Up to 5 business days" },
                  { color: "bg-pr-primary", label: "Tier 3 (Nodal Officer): Up to 7 business days" },
                  { color: "bg-[#DC2626]", label: "Tier 4 (RBI CMS / Sachet): After 30 days unresolved" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-[0.875rem] text-pr-muted">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${item.color}`} />
                    {item.label}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={2}>
              <Card
                icon={<svg viewBox="0 0 24 24" className="w-5 h-5 stroke-pr-secondary" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                title="Response Timeline"
                description="We aim to acknowledge all grievances within 24 hours and resolve them within the statutory timeframe per RBI's Guidelines on Digital Lending."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* TIER CARDS 1–3 */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-14">
              <SectionHeader label="Contact Channels" title="Raise Your Grievance"
                subtitle="Please follow the escalation path — start with Tier 1 before escalating." centered />
            </div>
          </Reveal>
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
            {tiers.map((tier, i) => (
              <Reveal key={tier.num} delay={(i + 1) as 1|2|3}>
                <div className="bg-white rounded-[var(--r-lg)] border border-[var(--c-border)] shadow-[var(--shadow-card)] overflow-hidden">
                  <div className="p-7 relative overflow-hidden bg-gradient-to-br from-pr-primary to-pr-secondary">
                    <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/[0.07]" />
                    <div className="text-[0.6875rem] font-extrabold tracking-[2px] uppercase text-white/50 mb-1.5">{tier.num}</div>
                    <h3 className="text-white text-[1.125rem] font-bold mb-1">{tier.title}</h3>
                    <p className="text-white/65 text-[0.875rem]">{tier.desc}</p>
                  </div>
                  <div className="p-7 flex flex-col gap-0">
                    {tier.contacts.map((c, ci) => (
                      <div key={ci} className={`flex items-start gap-3 py-3 ${ci < tier.contacts.length - 1 ? "border-b border-[var(--c-border)]" : ""}`}>
                        <div className="w-7 h-7 shrink-0 rounded-md flex items-center justify-center bg-pr-secondary/10 mt-0.5">
                          <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] stroke-pr-secondary" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>{c.icon}</svg>
                        </div>
                        <div>
                          <div className="text-[0.75rem] font-semibold text-pr-muted mb-0.5">{c.label}</div>
                          {c.href
                            ? <a href={c.href} className="text-[0.9375rem] font-semibold text-pr-secondary no-underline hover:underline">{c.value}</a>
                            : <div className="text-[0.9375rem] font-semibold text-pr-text">{c.value}</div>
                          }
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* TIER 4 */}
          <div className="mt-10">
            <Reveal>
              <div className="text-center mb-8">
                <span className="inline-block text-[0.75rem] font-bold tracking-[1.5px] uppercase text-[#DC2626] mb-3">Tier 4 — Regulatory Escalation</span>
                <p className="text-pr-muted max-w-[560px] mx-auto">
                  If your complaint is not resolved within <strong>30 days</strong>, you may escalate to the following regulatory portals.
                </p>
              </div>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {tier4.map((t, i) => (
                <Reveal key={t.title} delay={(i + 1) as 1|2}>
                  <div className="bg-white rounded-[var(--r-lg)] border border-[var(--c-border)] shadow-[var(--shadow-card)] overflow-hidden">
                    <div className="p-7 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #7F1D1D, #DC2626)" }}>
                      <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/[0.07]" />
                      <div className="text-[0.6875rem] font-extrabold tracking-[2px] uppercase text-white/50 mb-1.5">Tier 4</div>
                      <h3 className="text-white text-[1.125rem] font-bold mb-1">{t.title}</h3>
                      <p className="text-white/65 text-[0.875rem]">{t.desc}</p>
                    </div>
                    <div className="p-7 flex flex-col gap-0">
                      <div className="flex items-start gap-3 py-3 border-b border-[var(--c-border)]">
                        <div className="w-7 h-7 shrink-0 rounded-md flex items-center justify-center mt-0.5" style={{ background: "rgba(220,38,38,0.08)" }}>
                          <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" style={{ stroke: "#DC2626", fill: "none", strokeWidth: 2 }}><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </div>
                        <div>
                          <div className="text-[0.75rem] font-semibold text-pr-muted mb-0.5">Portal</div>
                          <a href={t.href} target="_blank" rel="noopener" className="text-[0.9375rem] font-semibold no-underline hover:underline" style={{ color: "#DC2626" }}>{t.portal}</a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 py-3">
                        <div className="w-7 h-7 shrink-0 rounded-md flex items-center justify-center mt-0.5" style={{ background: "rgba(220,38,38,0.08)" }}>
                          <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" style={{ stroke: "#DC2626", fill: "none", strokeWidth: 2 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        </div>
                        <div>
                          <div className="text-[0.75rem] font-semibold text-pr-muted mb-0.5">When to Escalate</div>
                          <div className="text-[0.9375rem] font-semibold" style={{ color: "#DC2626" }}>After 30 days unresolved</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO FILE */}
      <section className="py-20 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-12">
              <SectionHeader label="Filing Guide" title="How to File a Complaint"
                subtitle="To help us resolve your complaint faster, please have the following ready when you reach out." centered />
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal delay={1}>
              <Card
                icon={<svg viewBox="0 0 24 24" className="w-5 h-5 stroke-pr-secondary" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>}
                title="Required Information"
                description="Your registered mobile number, loan ID or application number, date of transaction, clear description of the issue, and supporting documents."
              />
            </Reveal>
            <Reveal delay={2}>
              <Card
                icon={<svg viewBox="0 0 24 24" className="w-5 h-5 stroke-pr-secondary" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
                title="Escalation Path"
                description="Always start with Tier 1. Escalate to Tier 2 only if unresolved in 3 days, Tier 3 after 5 days, and Tier 4 (RBI) only after 30 days."
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
