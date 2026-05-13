import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  currentPage: string;
}

export function PageHero({ badge, title, subtitle, currentPage }: PageHeroProps) {
  return (
    <section className="bg-[linear-gradient(135deg,var(--c-primary)_0%,var(--c-primary-light)_55%,var(--c-primary)_100%)] pt-[calc(var(--nav-h)+80px)] pb-[100px] relative overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(26,94,196,0.45)_0%,transparent_65%)] pointer-events-none" />

      {/* Orb 1 — top-right blue */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-[radial-gradient(circle,rgba(26,94,196,0.8),transparent_70%)] blur-[70px] opacity-[0.35] -top-[120px] -right-[80px] pointer-events-none" />

      {/* Orb 2 — bottom-left amber */}
      <div className="absolute w-[220px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.6),transparent_70%)] blur-[70px] opacity-[0.35] -bottom-[60px] left-[15%] pointer-events-none" />

      <div className="max-w-[var(--max-w)] mx-auto px-5 relative z-[1]">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[0.8125rem] font-medium text-[rgba(255,255,255,0.45)] mb-5">
          <Link
            href="/"
            className="text-[rgba(255,255,255,0.45)] transition-colors duration-150 hover:text-[rgba(255,255,255,0.85)] no-underline"
          >
            Home
          </Link>
          <span className="text-[rgba(255,255,255,0.25)]">/</span>
          <span className="text-[rgba(255,255,255,0.8)]">{currentPage}</span>
        </div>

        {badge && (
          <div className="mb-5">
            <Badge variant="amber">{badge}</Badge>
          </div>
        )}

        <h1 className="[font-family:var(--font-plus-jakarta)] text-[clamp(2rem,5vw,3rem)] font-extrabold text-white mb-4 leading-[1.15] tracking-[-0.02em]">
          {title}
        </h1>

        {subtitle && (
          <p className="text-[1.0625rem] text-[rgba(255,255,255,0.65)] leading-[1.78] max-w-[540px] font-semibold">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
