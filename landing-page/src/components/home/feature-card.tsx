import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  className?: string;
}

export function FeatureCard({ icon: Icon, title, desc, className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-[var(--c-border)] rounded-[var(--r-md)] p-7 h-full shadow-[var(--shadow-card)]",
        "relative [will-change:transform] [transition:translate_320ms_cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[5px]",
        "after:content-[\'\'] after:absolute after:inset-0 after:rounded-[var(--r-md)] after:pointer-events-none",
        "after:[box-shadow:var(--shadow-hover)] after:opacity-0 after:[transition:opacity_320ms_cubic-bezier(0.22,1,0.36,1)]",
        "hover:after:opacity-100",
        className
      )}
    >
      <div className="flex items-center justify-center mb-5 shrink-0 w-12 h-12 rounded-[var(--r-sm)] bg-[linear-gradient(135deg,var(--c-primary)_0%,var(--c-secondary)_100%)]">
        <Icon size={22} strokeWidth={2} color="white" />
      </div>
      <h3 className="text-[1rem] font-bold text-pr-text mb-2 [font-family:var(--font-plus-jakarta)]">{title}</h3>
      <p className="text-[0.9rem] text-pr-muted leading-[1.68]">{desc}</p>
    </div>
  );
}
