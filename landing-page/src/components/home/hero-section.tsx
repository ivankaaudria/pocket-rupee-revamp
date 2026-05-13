import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden flex items-center pb-20 min-h-screen pt-[calc(var(--nav-h)+80px)] bg-[linear-gradient(135deg,#0C1F3F_0%,#163561_55%,#0C1F3F_100%)]">
      {/* Floating orbs */}
      <div className="pointer-events-none absolute rounded-full w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(26,94,196,0.55)_0%,transparent_70%)] blur-[80px] -top-[160px] -right-[120px] [animation:orb-float_10s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute rounded-full w-[380px] h-[380px] bg-[radial-gradient(circle,rgba(245,158,11,0.28)_0%,transparent_70%)] blur-[80px] -bottom-[100px] left-[18%] [animation:orb-float_10s_ease-in-out_infinite] [animation-delay:-3.5s]" />
      <div className="pointer-events-none absolute rounded-full w-[260px] h-[260px] bg-[radial-gradient(circle,rgba(75,142,216,0.45)_0%,transparent_70%)] blur-[80px] top-[45%] left-[4%] [animation:orb-float_10s_ease-in-out_infinite] [animation-delay:-7s]" />

      <div className="w-full max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
        <div className="grid items-center gap-16 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">

          {/* ── Content ── */}
          <div className="max-w-[560px] [animation:hero-fade_0.8s_ease_both]">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-7 rounded-full px-4 py-2 text-[0.75rem] font-bold text-pr-accent tracking-[0.4px] bg-[rgba(245,158,11,0.14)] border border-[rgba(245,158,11,0.3)]">
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] shrink-0" stroke="#F59E0B" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              RBI Registered NBFC Partner
            </div>

            {/* Title */}
            <h1
              className="font-extrabold text-white mb-6 leading-[1.1] tracking-[-0.025em] text-[clamp(2.4rem,6vw,3.75rem)]"
            >
              PocketRupee –<br />
              <span className="bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent">
                Fast Loan
              </span>
            </h1>

            <p className="text-[1.0625rem] text-white/[0.78] leading-[1.78] mb-3 max-w-[480px] font-semibold">
              A safe and reliable online personal loan platform with a simple process and quick disbursement.
            </p>
            <p className="text-[0.8rem] text-white/40 leading-[1.7] mb-9 max-w-[460px]">
              PocketRupee is a Lending Service Provider (LSP), not a lender. All loans are sanctioned and disbursed solely by our RBI registered NBFC partner. PocketRupee is not regulated by RBI as a lending institution.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className={cn(buttonVariants({ variant: "amber", size: "lg" }))} data-ripple>
                View Loan Products
              </Link>
              <Link href="/how-to-apply" className={cn(buttonVariants({ variant: "outline-white", size: "lg" }))} data-ripple>
                How to Apply
              </Link>
            </div>
          </div>

          {/* ── Phone visual ── */}
          <div className="flex justify-center items-center [animation:hero-fade_0.9s_0.25s_ease_both]">
            <div className="relative inline-block">
              <div className="absolute rounded-full -inset-[30px] bg-[radial-gradient(ellipse,rgba(245,158,11,0.22)_0%,transparent_68%)] blur-[16px] [animation:glow-pulse_4s_ease-in-out_infinite]" />
              <Image
                src="/assets/img/gp-7.png"
                alt="PocketRupee app on smartphone"
                width={520}
                height={760}
                className="w-full max-w-[520px] rounded-[28px] relative z-[1] shadow-[0_40px_100px_rgba(0,0,0,0.55)] [animation:phone-float_6s_ease-in-out_infinite]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
