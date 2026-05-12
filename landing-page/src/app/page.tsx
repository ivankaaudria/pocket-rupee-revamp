import Link from "next/link";
import Image from "next/image";
import { Reveal, SectionHeader, Card } from "@/components/shared";

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

function PlayIcon({ className = "w-[22px] h-[22px]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={`${className} shrink-0`}>
      <path d="M3.18 23.76c.32.18.67.24 1.03.18l12.37-7.14-2.72-2.72-10.68 9.68zm-1.06-20.3C2.05 3.6 2 3.78 2 4v16c0 .22.05.4.12.56l.06.06L10.6 12 2.18 3.4l-.06.06zM20.72 10.2l-2.2-1.27-3.08 3.08 3.08 3.08 2.22-1.28C21.54 13.33 22 12.73 22 12s-.46-1.33-1.28-1.8zM4.21.06c-.36-.06-.71 0-1.03.18l10.68 9.7 2.72-2.72L4.21.06z"/>
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden flex items-center pt-[calc(var(--nav-h)+80px)] pb-20"
        style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0C1F3F 0%, #163561 55%, #0C1F3F 100%)" }}
      >
        {/* Decorative orbs */}
        <div className="pointer-events-none absolute rounded-full" style={{ width: 520, height: 520, background: "radial-gradient(circle, rgba(26,94,196,0.55) 0%, transparent 70%)", filter: "blur(80px)", top: -160, right: -120 }} />
        <div className="pointer-events-none absolute rounded-full" style={{ width: 380, height: 380, background: "radial-gradient(circle, rgba(245,158,11,0.28) 0%, transparent 70%)", filter: "blur(80px)", bottom: -100, left: "18%" }} />
        <div className="pointer-events-none absolute rounded-full" style={{ width: 260, height: 260, background: "radial-gradient(circle, rgba(75,142,216,0.45) 0%, transparent 70%)", filter: "blur(80px)", top: "45%", left: "4%" }} />

        <div className="w-full max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
          <div className="grid items-center gap-16 md:grid-cols-2">
            {/* Content */}
            <div className="max-w-[560px]">
              <div className="inline-flex items-center gap-2 mb-7 rounded-full px-4 py-2 text-[0.75rem] font-bold text-pr-accent tracking-[0.4px]"
                style={{ background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.3)" }}>
                <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] shrink-0" style={{ stroke: "#F59E0B", fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
                RBI Registered NBFC Partner
              </div>

              <h1 className="font-extrabold text-white mb-6 leading-[1.1] tracking-[-0.025em]"
                style={{ fontSize: "clamp(2.4rem, 6vw, 3.75rem)" }}>
                PocketRupee –<br />
                <span className="bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent">Fast Loan</span>
              </h1>

              <p className="text-[1.0625rem] text-white/[0.78] leading-[1.78] mb-3 max-w-[480px]">
                A safe and reliable online personal loan platform with a simple process and quick disbursement.
              </p>
              <p className="text-[0.8rem] text-white/40 leading-[1.7] mb-9 max-w-[460px]">
                PocketRupee is a Lending Service Provider (LSP), not a lender. All loans are sanctioned and disbursed solely by our RBI registered NBFC partner. PocketRupee is not regulated by RBI as a lending institution.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="inline-flex items-center gap-2 bg-gradient-to-br from-pr-accent to-pr-accent-h text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-sm)] no-underline shadow-[0_4px_16px_rgba(245,158,11,0.3)]">
                  View Loan Products
                </Link>
                <Link href="/how-to-apply" className="inline-flex items-center gap-2 bg-transparent text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-sm)] no-underline border-2 border-white/30">
                  How to Apply
                </Link>
              </div>
            </div>

            {/* Phone visual */}
            <div className="flex justify-center items-center">
              <div className="relative inline-block">
                <div className="absolute rounded-full" style={{ inset: -30, background: "radial-gradient(ellipse, rgba(245,158,11,0.22) 0%, transparent 68%)", filter: "blur(16px)" }} />
                <Image src="/assets/img/gp-7.png" alt="PocketRupee app on smartphone" width={340} height={620}
                  className="rounded-[28px] relative z-[1]" style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.55)" }} priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-14 bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { num: "₹1,20,000", label: "Maximum Loan Amount" },
              { num: "35%", label: "Max APR Per Year" },
              { num: "180 Days", label: "Maximum Loan Tenure" },
            ].map((stat, i) => (
              <Reveal key={i} delay={i as 0|1|2}>
                <div className="font-extrabold mb-1.5 bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent"
                  style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>
                  {stat.num}
                </div>
                <div className="text-[0.9rem] text-white/65 font-medium">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-[100px] bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-14">
              <SectionHeader label="Why PocketRupee" title="Why Choose PocketRupee?" subtitle="Transparent, fast, and secure personal loans from an RBI registered NBFC." centered />
            </div>
          </Reveal>
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {[
              { icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>, title: "Compliance & Transparency", desc: "Provided by Allen's Housing & Finance Limited, an NBFC registered with RBI Registration No. B.05.06399.", delay: 1 },
              { icon: <path d="M13 10V3L4 14h7v7l9-11h-7z"/>, title: "Convenient & Efficient", desc: "A fully online process that saves time and effort. No paperwork required, apply from your phone.", delay: 2 },
              { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>, title: "Safe & Reliable", desc: "User data is transmitted through secure HTTPS encryption and will not be shared without your consent.", delay: 3 },
              { icon: <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>, title: "User-Centric Experience", desc: "Unnecessary steps are minimized to improve your application experience at every stage.", delay: 4 },
            ].map((item) => (
              <Reveal key={item.title} delay={item.delay as 1|2|3|4}>
                <Card
                  icon={<svg viewBox="0 0 24 24" className="w-5 h-5 stroke-pr-secondary" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>{item.icon}</svg>}
                  title={item.title}
                  description={item.desc}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOAN PRODUCTS ── */}
      <section className="py-[100px] bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid gap-16 items-center md:grid-cols-2">
            <Reveal>
              <div>
                <SectionHeader label="Loan Products" title="Simple, Transparent Loan Terms" subtitle="No hidden charges, what you see is what you get." />
                <ul className="flex flex-col gap-3 mt-8 mb-8 list-none">
                  {[
                    { icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>, text: <><strong>Loan Amount:</strong> INR 3,000 – INR 1,20,000</> },
                    { icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>, text: <><strong>Loan Tenure:</strong> 15 days – 180 days</> },
                    { icon: <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>, text: <><strong>Maximum APR:</strong> Not exceeding 35% per year</> },
                    { icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></>, text: <><strong>Processing Fee:</strong> Based on amount and tenure; 18% GST applies.</> },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[1rem] text-pr-text leading-[1.6]">
                      <div className="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, rgba(26,94,196,0.12), rgba(245,158,11,0.08))", border: "1px solid rgba(26,94,196,0.12)" }}>
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-pr-secondary" style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>{item.icon}</svg>
                      </div>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/products" className="inline-flex items-center gap-2 bg-pr-secondary text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-sm)] no-underline">
                  See Full Details
                </Link>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <Image src="/assets/img/gp-7.png" alt="Loan products overview" width={520} height={400}
                className="w-full h-auto rounded-[20px] shadow-[0_24px_60px_rgba(12,31,63,0.12)]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── HOW TO USE ── */}
      <section className="py-[100px] bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-16">
              <SectionHeader label="Simple Process" title="How to Use PocketRupee" subtitle="Complete your application on your phone in a few simple steps." centered />
            </div>
          </Reveal>
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
            {[
              { num: "1", img: "/assets/img/step-download.png", title: "Download the App", desc: "Install the PocketRupee App on your Android device from Google Play." },
              { num: "2", img: "/assets/img/step-register.png", title: "Register", desc: "Create an account using your mobile number — quick and easy." },
              { num: "3", img: "/assets/img/step-kyc.png", title: "Submit KYC", desc: "Provide identity proof, address proof, PAN card, and more." },
              { num: "4", img: "/assets/img/step-review.png", title: "Get Reviewed", desc: "We review your application; result is shown directly in the app." },
              { num: "5", img: "/assets/img/step-disburse.png", title: "Receive Funds", desc: "Once approved, the loan amount is disbursed to your bank account." },
            ].map((step, i) => (
              <Reveal key={step.num} delay={Math.min(i, 4) as 0|1|2|3|4}>
                <div className="bg-white rounded-[var(--r-md)] shadow-[var(--shadow-card)] border border-[var(--c-border)] p-7 text-center">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pr-primary to-pr-secondary text-white font-extrabold text-[0.9375rem] flex items-center justify-center mx-auto mb-4">
                    {step.num}
                  </div>
                  <Image src={step.img} alt={step.title} width={160} height={120}
                    className="w-full rounded-[var(--r-sm)] mb-4 shadow-[0_4px_16px_rgba(12,31,63,0.08)]" />
                  <h3 className="font-bold text-[0.9375rem] text-pr-text mb-2">{step.title}</h3>
                  <p className="text-[0.85rem] text-pr-muted leading-[1.6]">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Reveal>
              <a href={GOOGLE_PLAY} target="_blank" rel="noopener"
                className="inline-flex items-center gap-2.5 text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-md)] no-underline shadow-[0_4px_20px_rgba(26,94,196,0.35)]"
                style={{ background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)" }}>
                <PlayIcon /> Download on Google Play
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── APP SCREENSHOTS MARQUEE ── */}
      <section className="py-[100px] pb-20 bg-white overflow-hidden">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <div className="text-center mb-14">
              <SectionHeader label="In-App Experience" title="See PocketRupee in Action" subtitle="A clean, guided flow — from login to loan disbursement in minutes." centered />
            </div>
          </Reveal>
        </div>
        <div className="overflow-hidden py-6 pb-8" style={{ WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)", maskImage: "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)" }}>
          <div className="flex gap-7" style={{ width: "max-content", animation: "marquee-scroll 28s linear infinite", willChange: "transform" }}>
            {[...Array(2)].flatMap(() =>
              [
                { src: "/assets/img/gp-1.png", label: "Home" },
                { src: "/assets/img/gp-2.png", label: "Apply" },
                { src: "/assets/img/gp-3.png", label: "KYC" },
                { src: "/assets/img/gp-4.png", label: "Approval" },
                { src: "/assets/img/gp-5.png", label: "Repayment" },
                { src: "/assets/img/gp-6.png", label: "Dashboard" },
                { src: "/assets/img/gp-7.png", label: "Overview" },
              ]
            ).map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-4 shrink-0" aria-hidden={i >= 7 ? "true" : undefined}>
                <Image src={item.src} alt={`PocketRupee – ${item.label}`} width={200} height={356}
                  className="rounded-3xl border-[6px] border-white outline outline-1 outline-[rgba(12,31,63,0.08)]"
                  style={{ width: 200, height: 356, objectFit: "cover", objectPosition: "top", boxShadow: "0 20px 60px rgba(12,31,63,0.18)" }} />
                <span className="text-[0.8rem] font-bold tracking-widest uppercase text-pr-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOWNLOAD CTA ── */}
      <section className="py-24 text-center relative overflow-hidden bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(26,94,196,0.5), transparent 60%)" }} />
        <div className="max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
          <Reveal>
            <span className="inline-block text-[0.75rem] font-bold tracking-[1.5px] uppercase text-white/50 mb-4">Get Started</span>
            <h2 className="font-extrabold text-white mb-4" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>Apply for a Loan Today</h2>
            <p className="text-white/65 max-w-[480px] mx-auto mb-9">Download the PocketRupee app and complete your loan application in minutes from your smartphone.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href={GOOGLE_PLAY} target="_blank" rel="noopener"
                className="inline-flex items-center gap-2.5 text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-md)] no-underline shadow-[0_4px_20px_rgba(26,94,196,0.35)]"
                style={{ background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)" }}>
                <PlayIcon /> Download on Google Play
              </a>
              <Link href="/products" className="inline-flex items-center gap-2 bg-transparent text-white font-bold text-[0.9375rem] px-7 py-3.5 rounded-[var(--r-md)] no-underline border-2 border-white/30">
                View Loan Products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
