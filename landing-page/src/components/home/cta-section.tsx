import Link from "next/link";
import { Reveal } from "@/components/shared";

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

export function CtaSection() {
  return (
    <section className="py-24 text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--c-primary) 0%, var(--c-primary-light) 100%)" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(26,94,196,0.5), transparent 60%)" }} />
      <div className="max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
        <Reveal>
          <span className="inline-block text-[0.75rem] font-bold tracking-[1.5px] uppercase text-white/50 mb-4">Get Started</span>
          <h2 className="font-extrabold text-white mb-4" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontFamily: "var(--font-plus-jakarta)" }}>Apply for a Loan Today</h2>
          <p className="text-white/65 font-semibold max-w-[480px] mx-auto mb-9">Download the PocketRupee app and complete your loan application in minutes from your smartphone.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer" className="btn-pr btn-pr-play" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
              <PlayIcon /> Download on Google Play
            </a>
            <Link href="/products" className="btn-pr btn-pr-outline-white" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
              View Loan Products
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" stroke="none" className="shrink-0">
      <path d="M3.18 23.76c.32.18.67.24 1.03.18l12.37-7.14-2.72-2.72-10.68 9.68zm-1.06-20.3C2.05 3.6 2 3.78 2 4v16c0 .22.05.4.12.56l.06.06L10.6 12 2.18 3.4l-.06.06zM20.72 10.2l-2.2-1.27-3.08 3.08 3.08 3.08 2.22-1.28C21.54 13.33 22 12.73 22 12s-.46-1.33-1.28-1.8zM4.21.06c-.36-.06-.71 0-1.03.18l10.68 9.7 2.72-2.72L4.21.06z" />
    </svg>
  );
}
