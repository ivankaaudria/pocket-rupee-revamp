import Link from "next/link";
import { PageHero, SectionHeader, Reveal } from "@/components/shared";
import { FaqAccordion } from "@/components/how-to-apply/faq-accordion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { PlayIcon } from "@/components/icons";
import { GOOGLE_PLAY } from "@/lib/constants";
import { APPLICATION_STEPS, LOAN_REQUIREMENTS, FREQUENTLY_ASKED_QUESTIONS, CTA_LABEL_CLASS, CTA_TITLE_CLASS } from "./constants";

export const metadata = {
  title: "How to Apply | PocketRupee – Fast Loan",
  description:
    "Apply for a personal loan in 5 digital steps on PocketRupee: download the app, register, complete KYC, get reviewed by AHFL, and receive funds directly to your bank account.",
};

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
            {APPLICATION_STEPS.map((step, idx) => (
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
            {LOAN_REQUIREMENTS.map((req) => (
              <Reveal key={req.title} delay={req.delay as 1|2|3|4}>
                <div className="bg-white h-full rounded-[var(--r-md)] p-6 border border-[var(--c-border)] flex gap-4 items-start transition-[border-color,box-shadow] duration-[250ms] hover:border-[rgba(26,94,196,0.2)] hover:shadow-[var(--shadow-card)]">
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
            <FaqAccordion faqs={FREQUENTLY_ASKED_QUESTIONS} />
          </div>
        </div>
      </section>

      {/* DOWNLOAD CTA */}
      <section className="py-24 text-center relative overflow-hidden bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(26,94,196,0.5),transparent_60%)] pointer-events-none" />
        <div className="max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
          <Reveal>
            <span className={CTA_LABEL_CLASS}>Get Started Now</span>
            <h2 className={CTA_TITLE_CLASS}>Download &amp; Apply in Minutes</h2>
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
