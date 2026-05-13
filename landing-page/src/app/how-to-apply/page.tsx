import Link from "next/link";
import { PageHero, SectionHeader, Reveal } from "@/components/shared";
import { FaqAccordion } from "@/components/how-to-apply/faq-accordion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "How to Apply | PocketRupee – Fast Loan" };

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

const steps = [
  { num: "1", title: "Download the App", desc: "Install the PocketRupee app from Google Play Store on your Android device. The app is free to download and requires Android 6.0 or higher.", img: "/assets/img/step-download.png", badge: "Step 01 — Download", tips: ["Search \"PocketRupee\" on Google Play Store", "Compatible with Android 6.0+", "App size is lightweight — under 20MB"] },
  { num: "2", title: "Register Your Account", desc: "Create an account using your active mobile number. You'll receive an OTP for verification. This takes less than 2 minutes to complete.", img: "/assets/img/step-register.png", badge: "Step 02 — Register", tips: ["Enter your mobile number and verify via OTP", "Mobile number should be linked to your Aadhaar", "Set a secure 4-digit PIN for future logins"] },
  { num: "3", title: "Complete Your KYC", desc: "Submit your Know Your Customer documents digitally within the app. No physical documents or branch visit required.", img: "/assets/img/step-kyc.png", badge: "Step 03 — KYC", tips: ["Upload PAN card (clear photo, all details visible)", "Upload Aadhaar card (front & back)", "Take a live selfie as instructed by the app", "Upload 3-month bank statement (PDF format preferred)"] },
  { num: "4", title: "Get Reviewed", desc: "After submission, Allen's Housing & Finance Limited reviews your application. The result is shown directly in the app.", img: "/assets/img/step-review.png", badge: "Step 04 — Review", tips: ["Review is handled by AHFL (our NBFC partner)", "You'll receive a push notification when complete", "Review result and loan terms are shown in the app"] },
  { num: "5", title: "Receive Your Funds", desc: "Once your loan is approved and you accept the terms, the funds are disbursed directly to your registered bank account.", img: "/assets/img/step-disburse.png", badge: "Step 05 — Disbursement", tips: ["Review and accept the loan agreement in-app", "Funds credited directly to your bank account", "Repayment schedule provided upfront"] },
];

const requirements = [
  { icon: <><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></>, title: "PAN Card", desc: "Valid PAN card — clear, unlaminated photo where all details are legible.", delay: 1 },
  { icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>, title: "Aadhaar Card", desc: "Aadhaar linked to your active mobile number for OTP verification.", delay: 2 },
  { icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>, title: "Bank Account Details", desc: "Active bank account with valid IFSC code where funds will be disbursed.", delay: 3 },
  { icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>, title: "Bank Statement", desc: "Last 3 months' bank statement (PDF format, all pages visible).", delay: 4 },
];

const faqs = [
  { q: "How long does the loan approval take?", a: "Loan approval time depends on the completeness of your documents and AHFL's credit assessment. Typically, you can expect a decision within 1–3 business days after submitting all required documents." },
  { q: "Can I apply if I'm self-employed?", a: "Yes, self-employed individuals can apply. You may need to provide additional income proof such as bank statements showing business transactions or ITR documents. Final approval is at AHFL's discretion." },
  { q: "What if my loan application is rejected?", a: "If rejected, the reason will be communicated to you in the app. You may be able to reapply after addressing the reason for rejection. Rejection is at AHFL's sole discretion." },
  { q: "Is my personal data safe with PocketRupee?", a: "Yes. All data is transmitted via secure HTTPS encryption. We do not share your personal information with third parties without your explicit consent, except as required for loan processing by AHFL." },
  { q: "How do I repay my loan?", a: "Repayment is done through the PocketRupee app using UPI, net banking, or debit card. The repayment schedule is clearly shown in your loan agreement before you accept the loan." },
];

const ctaLabelCls =
  "block [font-family:var(--font-plus-jakarta)] text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase [color:rgba(255,255,255,0.5)] mb-4";
const ctaTitleCls =
  "[font-family:var(--font-plus-jakarta)] text-[clamp(1.5rem,4vw,2.125rem)] font-extrabold text-white mb-4 tracking-[-0.02em] leading-[1.18]";

export default function HowToApplyPage() {
  return (
    <>
      <PageHero badge="Step by Step" title="How to Apply"
        subtitle="A simple, fully digital process from download to disbursement — no branch visit required."
        currentPage="How to Apply" />

      {/* STEPS */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-16">
              <SectionHeader label="Application Process" title="5 Simple Steps to Your Loan" centered />
            </div>
          </Reveal>
          <div className="flex flex-col gap-16">
            {steps.map((step, idx) => (
              <Reveal key={step.num}>
                <div className="grid gap-12 items-center md:grid-cols-2">
                  <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pr-primary to-pr-secondary text-white font-extrabold text-[1.25rem] flex items-center justify-center mb-5 shadow-[0_8px_24px_rgba(26,94,196,0.28)]">
                      {step.num}
                    </div>
                    <h2 className="font-extrabold text-pr-text mb-4 text-[clamp(1.5rem,3vw,2rem)]">{step.title}</h2>
                    <p className="text-[1rem] text-pr-muted leading-[1.78] mb-5">{step.desc}</p>
                    <div className="flex flex-col gap-2.5">
                      {step.tips.map((tip) => (
                        <div key={tip} className="flex items-start gap-2.5 text-[0.9rem] text-pr-text">
                          <span className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center mt-0.5 bg-pr-secondary/10 border-2 border-pr-secondary/20">
                            <span className="w-[7px] h-[7px] bg-pr-secondary rounded-full inline-block" />
                          </span>
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`relative rounded-[var(--r-xl)] overflow-hidden shadow-[0_24px_60px_rgba(12,31,63,0.12)] bg-pr-bg-alt ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                    <span className="absolute top-5 left-5 z-[1] text-white rounded-full text-[0.75rem] font-extrabold px-4 py-[7px] tracking-[0.5px] bg-gradient-to-br from-pr-primary to-pr-secondary">
                      {step.badge}
                    </span>
                    <img src={step.img} alt={step.title} width={520} height={340}
                      className="w-full h-auto rounded-[var(--r-xl)]" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-10">
              <SectionHeader label="Before You Apply" title="What You Need"
                subtitle="Have these ready before starting your application to make it seamless." centered />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {requirements.map((req) => (
              <Reveal key={req.title} delay={req.delay as 1|2|3|4}>
                <div className="bg-white rounded-[var(--r-md)] p-6 border border-[var(--c-border)] flex gap-4 items-start transition-[border-color,box-shadow] duration-[250ms] hover:border-[rgba(26,94,196,0.2)] hover:shadow-[var(--shadow-card)]">
                  <div className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br from-pr-primary to-pr-secondary">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] stroke-white">{req.icon}</svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[0.9375rem] text-pr-text mb-1">{req.title}</h4>
                    <p className="text-[0.875rem] text-pr-muted leading-[1.6]">{req.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center">
              <SectionHeader label="FAQ" title="Frequently Asked Questions" centered />
            </div>
          </Reveal>
          <div className="max-w-[720px] mx-auto mt-12">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* DOWNLOAD CTA */}
      <section className="py-24 text-center relative overflow-hidden bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(26,94,196,0.5),transparent_60%)] pointer-events-none" />
        <div className="max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
          <Reveal>
            <span className={ctaLabelCls}>Get Started Now</span>
            <h2 className={ctaTitleCls}>Download &amp; Apply in Minutes</h2>
            <p className="text-white/65 max-w-[480px] mx-auto mb-9">Join thousands of Indians who&apos;ve taken control of their finances with PocketRupee.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "play", size: "lg" }))} data-ripple>
                <PlayIcon /> Download on Google Play
              </a>
              <Link href="/products" className={cn(buttonVariants({ variant: "outline-white", size: "lg" }))} data-ripple>
                View Loan Products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-[22px] h-[22px] shrink-0">
      <path d="M3.18 23.76c.32.18.67.24 1.03.18l12.37-7.14-2.72-2.72-10.68 9.68zM2.12 3.46C2.05 3.6 2 3.78 2 4v16c0 .22.05.4.12.56l.06.06L10.6 12 2.18 3.4l-.06.06zM20.72 10.2l-2.2-1.27-3.08 3.08 3.08 3.08 2.22-1.28C21.54 13.33 22 12.73 22 12s-.46-1.33-1.28-1.8zM4.21.06c-.36-.06-.71 0-1.03.18l10.68 9.7 2.72-2.72L4.21.06z"/>
    </svg>
  );
}
