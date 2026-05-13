import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionHeader, Reveal, ValueItem, StaggerGrid } from "@/components/shared";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "About Us | PocketRupee – Fast Loan" };

const companyDetails = [
  { label: "Company Name", value: "Phrenological info Audit and App Solution Private Limited" },
  { label: "CIN Number", value: "U72900UP2022PTC168652" },
  { label: "Registered Office", value: "Shop No.270, Sahara Shopping Centre, Lekhraj Market, Faizabad Road, Lucknow, Uttar Pradesh – 226016" },
  { label: "Role", value: "Lending Service Provider (LSP) — Digital Lending Application (DLA)" },
];

const mvv = [
  { num: "01", title: "Our Mission", desc: "To make credit accessible to every Indian through a transparent, safe, and fully digital lending process without the friction of traditional banking." },
  { num: "02", title: "Our Vision", desc: "To become India's most trusted digital lending platform by empowering individuals with fast, fair, and responsible access to personal loans." },
  { num: "03", title: "Our Values", desc: "Transparency, compliance, simplicity, and user-centricity. We put borrowers first in every decision we make." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero badge="Our Story" title="About PocketRupee"
        subtitle="A trusted Lending Service Provider helping borrowers access RBI registered NBFC financing online with a transparent and seamless process."
        currentPage="About Us" />

      {/* COMPANY OVERVIEW */}
      <section className="py-24 bg-pr-bg">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader label="Who We Are" title="Company Overview"
              subtitle={<>PocketRupee Application is owned by <strong className="font-bold text-pr-text">Phrenological info Audit and App Solution Private Limited</strong>, a Lending Service Provider (LSP) partnered with Allen&apos;s Housing &amp; Finance Limited, an NBFC registered with the Reserve Bank of India.</>} />
          </Reveal>
          <StaggerGrid cardClass="company-detail-card" className="grid grid-cols-1 gap-4 mt-10 sm:grid-cols-2">
            {companyDetails.map((item) => (
              <div key={item.label} className="company-detail-card bg-white rounded-[var(--r-md)] p-7 border border-[var(--c-border)] shadow-[var(--shadow-card)] border-l-[3px] border-l-pr-secondary opacity-0 [transform:translateY(32px)_scale(0.96)] [transition:opacity_0.65s_cubic-bezier(0.22,1,0.36,1),transform_0.65s_cubic-bezier(0.22,1,0.36,1)] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)_scale(1)]">
                <div className="text-[0.75rem] font-bold tracking-[1.5px] uppercase text-pr-muted mb-2">{item.label}</div>
                <div className="font-bold text-pr-text leading-[1.5]">{item.value}</div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="py-24 bg-pr-bg-alt">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader label="Our Purpose" title="Mission, Vision & Values" centered />
          </Reveal>
          <StaggerGrid cardClass="mvv-card" className="grid grid-cols-1 gap-6 mt-14 md:grid-cols-2 lg:grid-cols-3">
            {mvv.map((item) => (
              <div key={item.num} className="mvv-card bg-white rounded-[var(--r-md)] p-8 shadow-[var(--shadow-card)] border border-[var(--c-border)] opacity-0 [transform:translateY(36px)_scale(0.95)] [transition:opacity_0.7s_cubic-bezier(0.22,1,0.36,1),transform_0.7s_cubic-bezier(0.22,1,0.36,1),box-shadow_0.25s_ease] [&.card-in]:opacity-100 [&.card-in]:[transform:translateY(0)_scale(1)] [&.card-in:hover]:[transform:translateY(-5px)] [&.card-in:hover]:[box-shadow:var(--shadow-hover)]">
                <div className="text-5xl font-extrabold leading-none bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent mb-4">{item.num}</div>
                <h3 className="font-extrabold text-[1.125rem] text-pr-text mb-3">{item.title}</h3>
                <p className="text-[0.9rem] text-pr-muted leading-[1.72]">{item.desc}</p>
              </div>
            ))}
          </StaggerGrid>
          <div className="text-center mt-10">
            <Reveal>
              <Link href="/partner" className={cn(buttonVariants({ variant: "amber", size: "lg" }))} data-ripple>
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" stroke="currentColor" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
                Digital Lending Partner
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NBFC PARTNER */}
      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <div className="grid gap-16 items-center md:grid-cols-2">
            <Reveal>
              <div className="rounded-[var(--r-xl)] p-12 text-center relative overflow-hidden shadow-[0_24px_60px_rgba(12,31,63,0.25)] bg-[linear-gradient(135deg,var(--c-primary)_0%,var(--c-primary-light)_100%)]">
                <div className="absolute rounded-full pointer-events-none -top-[60px] -right-[60px] w-[240px] h-[240px] bg-[radial-gradient(circle,rgba(26,94,196,0.4),transparent_70%)]" />
                <Image src="/assets/img/ahfl.png" alt="Allen Housing & Finance Limited" width={160} height={80}
                  className="max-w-[160px] mx-auto mb-5 opacity-[0.92] relative z-[1]" />
                <h3 className="text-white font-bold text-[1.25rem] mt-4 mb-2 relative z-[1]">Allen&apos;s Housing &amp; Finance Limited</h3>
                <p className="text-white/65 text-[0.875rem] leading-[1.7] relative z-[1]">Our registered NBFC partner — sole lender for all loans disbursed through PocketRupee.</p>
                <div className="inline-block rounded-full px-5 py-2 text-[0.8125rem] font-bold text-pr-accent mt-4 relative z-[1] bg-[rgba(245,158,11,0.18)] border border-[rgba(245,158,11,0.35)]">
                  RBI Reg. No. B.05.06399
                </div>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <SectionHeader label="Our NBFC Partner" title="Loans Backed by RBI Registered NBFC"
                subtitle="All loans on PocketRupee are sanctioned and disbursed solely by Allen's Housing & Finance Limited, a Non-Banking Financial Company registered with the Reserve Bank of India." />
              <div className="flex flex-col gap-4 mt-8">
                {[
                  { title: "RBI Regulated", desc: "NBFC registered with Reserve Bank of India. Registration No. B.05.06399.", icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/> },
                  { title: "Fair Lending Practices", desc: "Operates under RBI's Fair Practices Code for ethical and transparent lending.", icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/> },
                  { title: "Sole Lender", desc: "PocketRupee is an LSP, not a lender. AHFL is the sole lending institution.", icon: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></> },
                ].map((v) => (
                  <ValueItem key={v.title} title={v.title} description={v.desc}
                    icon={<svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">{v.icon}</svg>} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-pr-bg-alt text-center">
        <div className="max-w-[var(--max-w)] mx-auto px-5">
          <Reveal>
            <SectionHeader label="Get Started" title="Ready to Apply for a Loan?"
              subtitle="Download the PocketRupee app and complete your application in minutes with no paperwork and no branch visit required."
              centered />
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <Link href="/products" className={cn(buttonVariants({ variant: "indigo", size: "lg" }))} data-ripple>
                View Loan Products
              </Link>
              <Link href="/how-to-apply" className={cn(buttonVariants({ variant: "indigo-outline", size: "lg" }))} data-ripple>
                How to Apply
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
