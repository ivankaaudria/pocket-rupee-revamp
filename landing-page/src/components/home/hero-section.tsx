import Link from "next/link";
import Image from "next/image";

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden flex items-center pb-20"
      style={{
        minHeight: "100vh",
        paddingTop: "calc(var(--nav-h) + 80px)",
        background: "linear-gradient(135deg, #0C1F3F 0%, #163561 55%, #0C1F3F 100%)",
      }}
    >
      {/* Floating orbs */}
      <div className="pointer-events-none absolute rounded-full" style={{ width: 520, height: 520, background: "radial-gradient(circle, rgba(26,94,196,0.55) 0%, transparent 70%)", filter: "blur(80px)", top: -160, right: -120, animation: "orb-float 10s ease-in-out infinite", animationDelay: "0s" }} />
      <div className="pointer-events-none absolute rounded-full" style={{ width: 380, height: 380, background: "radial-gradient(circle, rgba(245,158,11,0.28) 0%, transparent 70%)", filter: "blur(80px)", bottom: -100, left: "18%", animation: "orb-float 10s ease-in-out infinite", animationDelay: "-3.5s" }} />
      <div className="pointer-events-none absolute rounded-full" style={{ width: 260, height: 260, background: "radial-gradient(circle, rgba(75,142,216,0.45) 0%, transparent 70%)", filter: "blur(80px)", top: "45%", left: "4%", animation: "orb-float 10s ease-in-out infinite", animationDelay: "-7s" }} />

      <div className="w-full max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
        <div className="grid items-center gap-16" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>

          {/* ── Content ── */}
          <div className="max-w-[560px]" style={{ animation: "hero-fade 0.8s ease both" }}>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 mb-7 rounded-full px-4 py-2 text-[0.75rem] font-bold text-pr-accent tracking-[0.4px]"
              style={{ background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] shrink-0" style={{ stroke: "#F59E0B", fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }}>
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              RBI Registered NBFC Partner
            </div>

            {/* Title */}
            <h1
              className="font-extrabold text-white mb-6 leading-[1.1] tracking-[-0.025em]"
              style={{ fontSize: "clamp(2.4rem, 6vw, 3.75rem)" }}
            >
              PocketRupee –<br />
              <span className="bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent">
                Fast Loan
              </span>
            </h1>

            <p className="text-[1.0625rem] text-white/[0.78] leading-[1.78] mb-3 max-w-[480px]">
              A safe and reliable online personal loan platform with a simple process and quick disbursement.
            </p>
            <p className="text-[0.8rem] text-white/40 leading-[1.7] mb-9 max-w-[460px]">
              PocketRupee is a Lending Service Provider (LSP), not a lender. All loans are sanctioned and disbursed solely by our RBI registered NBFC partner. PocketRupee is not regulated by RBI as a lending institution.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 font-bold text-[1rem] text-white no-underline transition-[transform,box-shadow] hover:-translate-y-[2px] active:translate-y-0"
                style={{
                  padding: "16px 36px",
                  borderRadius: "var(--r-md)",
                  background: "linear-gradient(135deg, var(--c-accent) 0%, var(--c-accent-h) 100%)",
                  boxShadow: "0 4px 16px rgba(245,158,11,0.3)",
                  fontFamily: "var(--font-plus-jakarta)",
                }}
              >
                View Loan Products
              </Link>
              <Link
                href="/how-to-apply"
                className="inline-flex items-center justify-center gap-2 font-bold text-[1rem] text-white no-underline transition-[transform,border-color,background] hover:-translate-y-[2px] hover:border-white/80 hover:bg-white/[0.07]"
                style={{
                  padding: "16px 36px",
                  borderRadius: "var(--r-md)",
                  background: "transparent",
                  border: "2px solid rgba(255,255,255,0.38)",
                  fontFamily: "var(--font-plus-jakarta)",
                }}
              >
                How to Apply
              </Link>
            </div>
          </div>

          {/* ── Phone visual ── */}
          <div className="flex justify-center items-center" style={{ animation: "hero-fade 0.9s 0.25s ease both" }}>
            <div className="relative inline-block">
              <div
                className="absolute rounded-full"
                style={{
                  inset: -30,
                  background: "radial-gradient(ellipse, rgba(245,158,11,0.22) 0%, transparent 68%)",
                  filter: "blur(16px)",
                  animation: "glow-pulse 4s ease-in-out infinite",
                }}
              />
              <Image
                src="/assets/img/gp-7.png"
                alt="PocketRupee app on smartphone"
                width={520}
                height={760}
                className="w-full max-w-[520px] rounded-[28px] relative z-[1]"
                style={{
                  boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
                  animation: "phone-float 6s ease-in-out infinite",
                }}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
