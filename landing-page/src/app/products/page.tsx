import Link from "next/link";
import { PageHero, SectionHeader, Reveal } from "@/components/shared";
import { RepaymentCalculator } from "@/components/products/repayment-calculator";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { PlayIcon } from "@/components/icons";
import Image from "next/image";
import { GOOGLE_PLAY } from "@/lib/constants";

export const metadata = { title: "Loan Products | PocketRupee – Fast Loan" };


const stats = [
  { label: "Loan Amount", value: "₹3,000 – ₹1,20,000", sub: null, amber: true },
  { label: "Loan Tenure", value: "15 – 180 Days", sub: null, amber: false },
  { label: "Maximum APR", value: "≤ 35% / Year", sub: null, amber: true },
  {
    label: "Processing Fee",
    value: "Based on Amount",
    sub: "+ 18% GST",
    amber: false,
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        badge="Loan Products"
        title="Loan Products"
        subtitle="Clear rates, no hidden fees, and no surprises. Everything you need to know about your loan is provided upfront."
        currentPage="Products"
      />

      {/* PRODUCT HIGHLIGHT */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="rounded-[var(--r-xl)] p-12 relative overflow-hidden shadow-[0_32px_80px_rgba(12,31,63,0.28)] bg-gradient-to-br from-pr-primary to-pr-primary-light">
              <div className="absolute rounded-full pointer-events-none -top-[80px] -right-[80px] w-[320px] h-[320px] bg-[radial-gradient(circle,rgba(26,94,196,0.5),transparent_70%)]" />
              <div className="absolute rounded-full pointer-events-none -bottom-[40px] left-[20%] w-[200px] h-[200px] bg-[radial-gradient(circle,rgba(245,158,11,0.2),transparent_70%)]" />

              <h2 className="text-white font-extrabold mb-2 relative z-[1] text-[clamp(1.5rem,4vw,2.25rem)]">
                Personal Loan
              </h2>
              <p className="text-white/55 text-[0.9375rem] mb-10 relative z-[1]">
                Fast disbursal • 100% online • RBI registered NBFC lender
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-[1]">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[var(--r-md)] px-[18px] py-5 bg-white/[0.08] border border-white/[0.12] backdrop-blur-[10px]"
                  >
                    <div className="text-[0.6875rem] font-bold tracking-[1.5px] uppercase text-white/45 mb-2">
                      {stat.label}
                    </div>
                    <div
                      className={`[font-family:var(--font-plus-jakarta)] text-[1.25rem] font-extrabold leading-[1.2] ${stat.amber ? "bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent" : "text-white"}`}
                    >
                      {stat.value}
                    </div>
                    {stat.sub && (
                      <div className="text-white/60 text-[0.8rem] mt-0.5">
                        {stat.sub}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* REPAYMENT CALCULATOR */}
      <section className="py-24 bg-white">
        <div className="flex flex-col gap-4 max-w-(--max-w) mx-auto px-5">
          <Reveal>
            <SectionHeader
              label="Estimate Repayment"
              title="Repayment Calculator"
              subtitle="Use this calculator to estimate your repayment. Actual amounts are confirmed in your loan agreement before disbursement."
            />
          </Reveal>
          <div className="grid gap-16 items-start md:grid-cols-2">
            <Reveal delay={2}>
              <RepaymentCalculator />
            </Reveal>
            <Reveal delay={3} className="hidden md:block">
              <div className="flex justify-center items-center relative">
                <div className="absolute w-100 h-100 bg-[radial-gradient(circle,rgba(26,94,196,0.15)_0%,transparent_20%)] blur-[32px] rounded-full" />
                <div className="absolute w-[260px] h-[260px] -bottom-[40px] right-[10%] bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,transparent_70%)] blur-[24px] rounded-full" />
                <Image
                  src="/assets/img/illustration.png"
                  alt="Illustration of Repayment Calculator"
                  width={500}
                  height={400}
                  className="w-full h-auto top-[100px] max-w-[520px] relative z-1 animate-[illus-float_7s_ease-in-out_infinite]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY & DOCUMENTS */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <SectionHeader
                label="Who Can Apply"
                title="Eligibility Criteria"
              />
              <ul className="flex flex-col gap-3 mt-6 list-none p-0">
                {[
                  "Indian citizen (resident)",
                  "Age 18 years and above",
                  "Valid KYC documents (Aadhaar & PAN)",
                  "Active bank account with valid IFSC",
                  "Active mobile number linked to Aadhaar",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 bg-white rounded-[var(--r-sm)] px-5 py-4 border border-[var(--c-border)] text-[0.9375rem] text-pr-text"
                  >
                    <span className="w-[22px] h-[22px] shrink-0 rounded-full flex items-center justify-center bg-gradient-to-br from-pr-secondary to-pr-primary mt-px">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3 h-3 stroke-white"
                        fill="none"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={2}>
              <SectionHeader label="What You Need" title="Documents Required" />
              <ul className="flex flex-col gap-3 mt-6 list-none p-0">
                {[
                  "PAN Card",
                  "Aadhaar Card (identity & address proof)",
                  "Latest 3-month bank statement",
                  "Recent selfie photo",
                  "Employment / income proof (if applicable)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 bg-white rounded-[var(--r-sm)] px-5 py-4 border border-[var(--c-border)] text-[0.9375rem] text-pr-text"
                  >
                    <span className="w-[22px] h-[22px] shrink-0 rounded-full flex items-center justify-center bg-gradient-to-br from-pr-secondary to-pr-primary mt-px">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3 h-3 stroke-white"
                        fill="none"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader
              label="Apply Now"
              title="Ready to Get Your Loan?"
              subtitle="Download the PocketRupee app and apply for a loan in minutes. 100% online, no branch visit needed."
              centered
            />
            <div className="flex flex-wrap gap-4 justify-center mt-9">
              <a
                href={GOOGLE_PLAY}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "indigo", size: "lg" }),
                )}
                data-ripple
              >
                <PlayIcon />
                Download on Google Play
              </a>
              <Link
                href="/how-to-apply"
                className={cn(
                  buttonVariants({ variant: "indigo-outline", size: "lg" }),
                )}
                data-ripple
              >
                How to Apply
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
