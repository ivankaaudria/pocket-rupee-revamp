import { ExternalLink, Info, CheckSquare, Phone } from "lucide-react";
import { PageHero, SectionHeader, Reveal, StaggerGrid } from "@/components/shared";
import { EMAIL_SUPPORT } from "@/lib/constants";
import { GRIEVANCE_TIERS, REGULATORY_ESCALATION_PORTALS, GRIEVANCE_FILING_STEPS } from "./constants";

export const metadata = {
  title: "Grievance Redressal | PocketRupee – Fast Loan",
  description:
    "Raise a complaint with PocketRupee via our 4-tier grievance redressal system. Tier 1 responds within 1–3 business days. Escalate to the RBI Complaint Portal if unresolved within 30 days.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero badge="Customer Support" title="Grievance Redressal"
        subtitle="We take your concerns seriously. Use the channels below to raise complaints — we'll respond promptly and fairly."
        currentPage="Grievance" />

      {/* TIER CARDS 1–3 */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-14">
              <SectionHeader label="Contact Channels" title="Raise Your Grievance"
                subtitle="Please follow the escalation path — start with Tier 1 before escalating." centered />
            </div>
          </Reveal>
          <StaggerGrid cardClass="card-anim" className="grid gap-6 grid-cols-1 md:grid-cols-3" stagger={150} threshold={0.12}>
            {GRIEVANCE_TIERS.map((tier) => (
              <div key={tier.num} className="tier-card card-anim bg-white rounded-[var(--r-lg)] border border-[var(--c-border)] shadow-[var(--shadow-card)] overflow-hidden [transition:transform_250ms_ease,box-shadow_250ms_ease] [&.card-in:hover]:[transform:translateY(-5px)] [&.card-in:hover]:[box-shadow:var(--shadow-hover)] opacity-0 [transform:translateY(28px)] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)] [&.card-in]:[animation:card-fade_0.8s_ease-in-out,card-rise_0.65s_cubic-bezier(0.22,1,0.36,1)]">
                <div className="p-7 relative overflow-hidden bg-gradient-to-br from-pr-primary to-pr-secondary">
                  <div className="absolute -top-8 -right-8 w-[120px] h-[120px] rounded-full bg-white/[0.07]" />
                  <div className="text-[0.6875rem] font-extrabold tracking-[2px] uppercase text-white/50 mb-1.5">{tier.num}</div>
                  <h3 className="text-white text-[1.125rem] font-bold mb-1">{tier.title}</h3>
                  <p className="text-white/65 text-[0.875rem]">{tier.desc}</p>
                </div>
                <div className="p-7">
                  {tier.contacts.map((c) => (
                    <div key={c.label} className="flex items-start gap-3 py-3 border-b border-[var(--c-border)] last:border-b-0 last:pb-0">
                      <div className="w-8 h-8 shrink-0 rounded-[6px] bg-[rgba(26,94,196,0.08)] flex items-center justify-center">
                        <c.Icon size={15} color="var(--c-secondary)" strokeWidth={2} />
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
            ))}
          </StaggerGrid>

          {/* TIER 4 */}
          <div className="mt-10">
            <Reveal>
              <div className="text-center mb-8">
                <span className="block text-[0.75rem] font-bold tracking-[1.5px] uppercase mb-3 text-[#DC2626]">Tier 4 — Regulatory Escalation</span>
                <p className="text-pr-muted max-w-[560px] mx-auto text-[1rem] leading-[1.78]">
                  If your complaint is not resolved within <strong>30 days</strong>, you may escalate to the following regulatory portals.
                </p>
              </div>
            </Reveal>
            <StaggerGrid cardClass="card-anim" className="grid gap-6 grid-cols-1 md:grid-cols-2" stagger={150} threshold={0.12}>
              {REGULATORY_ESCALATION_PORTALS.map((t) => (
                <div key={t.title} className="tier-card card-anim bg-white rounded-[var(--r-lg)] border border-[var(--c-border)] shadow-[var(--shadow-card)] overflow-hidden [transition:transform_250ms_ease,box-shadow_250ms_ease] [&.card-in:hover]:[transform:translateY(-5px)] [&.card-in:hover]:[box-shadow:var(--shadow-hover)] opacity-0 [transform:translateY(28px)] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)] [&.card-in]:[animation:card-fade_0.8s_ease-in-out,card-rise_0.65s_cubic-bezier(0.22,1,0.36,1)]">
                  <div className="p-7 relative overflow-hidden bg-[linear-gradient(135deg,#7F1D1D,#DC2626)]">
                    <div className="absolute -top-8 -right-8 w-[120px] h-[120px] rounded-full bg-white/[0.07]" />
                    <div className="text-[0.6875rem] font-extrabold tracking-[2px] uppercase text-white/50 mb-1.5">Tier 4</div>
                    <h3 className="text-white text-[1.125rem] font-bold mb-1">{t.title}</h3>
                    <p className="text-white/65 text-[0.875rem]">{t.desc}</p>
                  </div>
                  <div className="p-7">
                    <div className="flex items-start gap-3 py-3 border-b border-[var(--c-border)] last:border-b-0 last:pb-0">
                      <div className="w-8 h-8 shrink-0 rounded-[6px] bg-[rgba(220,38,38,0.08)] flex items-center justify-center">
                        <ExternalLink size={15} color="#DC2626" strokeWidth={2} />
                      </div>
                      <div>
                        <div className="text-[0.75rem] font-semibold text-pr-muted mb-0.5">Portal</div>
                        <a href={t.href} target="_blank" rel="noopener" className="text-[0.9375rem] font-semibold no-underline hover:underline text-[#DC2626]">{t.portal}</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 py-3 border-b border-[var(--c-border)] last:border-b-0 last:pb-0">
                      <div className="w-8 h-8 shrink-0 rounded-[6px] bg-[rgba(220,38,38,0.08)] flex items-center justify-center">
                        <Info size={15} color="#DC2626" strokeWidth={2} />
                      </div>
                      <div>
                        <div className="text-[0.75rem] font-semibold text-pr-muted mb-0.5">When to Escalate</div>
                        <div className="text-[0.9375rem] font-semibold text-[#DC2626]">After 30 days unresolved</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </StaggerGrid>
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
          <StaggerGrid cardClass="card-anim" className="grid gap-6 grid-cols-1 md:grid-cols-2" stagger={150} threshold={0.12}>
            <div className="pr-card card-anim relative bg-white rounded-[var(--r-md)] p-7 shadow-[var(--shadow-card)] border border-[var(--c-border)] [transition:translate_250ms_ease] hover:-translate-y-[5px] after:content-[''] after:absolute after:inset-0 after:rounded-[var(--r-md)] after:[box-shadow:var(--shadow-hover)] after:opacity-0 after:pointer-events-none after:[transition:opacity_320ms_cubic-bezier(0.22,1,0.36,1)] hover:after:opacity-100 opacity-0 [transform:translateY(28px)] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)] [&.card-in]:[animation:card-fade_0.8s_ease-in-out,card-rise_0.65s_cubic-bezier(0.22,1,0.36,1)]">
              <div className="w-12 h-12 rounded-[var(--r-sm)] bg-[linear-gradient(135deg,var(--c-primary),var(--c-secondary))] flex items-center justify-center mb-5 shrink-0">
                <CheckSquare size={20} color="#fff" strokeWidth={2} />
              </div>
              <h3 className="[font-family:var(--font-plus-jakarta)] text-[1rem] font-bold text-pr-text mb-2">Required Information</h3>
              <ul className="flex flex-col gap-2.5 mt-3">
                {["Full name as registered on your account","Registered mobile number","Loan ID or application number (if applicable)","Complete address and email ID","Clear description of the issue","Supporting documents (if any)"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.9rem] text-pr-muted">
                    <span className="text-pr-accent font-bold shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pr-card card-anim relative bg-white rounded-[var(--r-md)] p-7 shadow-[var(--shadow-card)] border border-[var(--c-border)] [transition:translate_250ms_ease] hover:-translate-y-[5px] after:content-[''] after:absolute after:inset-0 after:rounded-[var(--r-md)] after:[box-shadow:var(--shadow-hover)] after:opacity-0 after:pointer-events-none after:[transition:opacity_320ms_cubic-bezier(0.22,1,0.36,1)] hover:after:opacity-100 opacity-0 [transform:translateY(28px)] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)] [&.card-in]:[animation:card-fade_0.8s_ease-in-out,card-rise_0.65s_cubic-bezier(0.22,1,0.36,1)]">
              <div className="w-12 h-12 rounded-[var(--r-sm)] bg-[linear-gradient(135deg,var(--c-primary),var(--c-secondary))] flex items-center justify-center mb-5 shrink-0">
                <Phone size={20} color="#fff" strokeWidth={2} />
              </div>
              <h3 className="[font-family:var(--font-plus-jakarta)] text-[1rem] font-bold text-pr-text mb-2">Contact Channels</h3>
              <ul className="flex flex-col gap-2.5 mt-3">
                {[
                  { label: "Email", detail: "written complaints reviewed during business hours (Mon–Fri, 9:30 AM – 6:30 PM)" },
                  { label: "Postal mail", detail: "for formal written submissions to the registered office" },
                  { label: "In-app Help", detail: "use the Help section inside the PocketRupee app" },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-2 text-[0.9rem] text-pr-muted">
                    <span className="text-pr-accent font-bold shrink-0">•</span>
                    <span><strong>{item.label}:</strong> {item.detail}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 p-3.5 rounded-[var(--r-sm)] bg-[rgba(245,158,11,0.08)] border border-[rgba(245,158,11,0.2)]">
                <p className="text-[0.8125rem] text-pr-muted m-0">
                  <strong className="text-pr-accent">Important:</strong> All complaints will be acknowledged and worked on within 30 days from receipt, subject to complete information being provided.
                </p>
              </div>
            </div>
          </StaggerGrid>
        </div>
      </section>

      {/* GRIEVANCE FILING PROCESS */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-12">
              <SectionHeader label="How to File" title="Grievance Filing Process"
                subtitle="Follow these simple steps to raise and track your complaint effectively." centered />
            </div>
          </Reveal>
          <StaggerGrid cardClass="card-anim" className="process-steps flex flex-col relative max-w-[640px] mx-auto before:content-[''] before:absolute before:left-[27px] before:top-7 before:bottom-7 before:w-[2px] before:bg-[linear-gradient(to_bottom,var(--c-secondary),rgba(26,94,196,0.1))] before:hidden sm:before:block" stagger={150} threshold={0.12}>
            {GRIEVANCE_FILING_STEPS.map((step) => (
              <div key={step.num} className="process-step card-anim flex gap-6 pb-8 last:pb-0 opacity-0 [transform:translateY(28px)] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)] [&.card-in]:[animation:card-fade_0.8s_ease-in-out,card-rise_0.65s_cubic-bezier(0.22,1,0.36,1)]">
                <div className="w-14 h-14 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--c-primary),var(--c-secondary))] flex items-center justify-center [font-family:var(--font-plus-jakarta)] font-extrabold text-[1rem] text-white relative z-[1] shadow-[0_4px_16px_rgba(26,94,196,0.3)]">{step.num}</div>
                <div className="pt-3">
                  <h3 className="[font-family:var(--font-plus-jakarta)] text-[1rem] font-bold text-pr-text mb-1.5">{step.title}</h3>
                  {step.emailStep ? (
                    <p className="text-[0.9rem] text-pr-muted leading-[1.65]">Email{" "}<a href={`mailto:${EMAIL_SUPPORT}`} className="text-pr-secondary font-semibold">{EMAIL_SUPPORT}</a>{" "}or use the in-app help section with all relevant details.</p>
                  ) : (
                    <p className="text-[0.9rem] text-pr-muted leading-[1.65]">{step.desc}</p>
                  )}
                </div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
