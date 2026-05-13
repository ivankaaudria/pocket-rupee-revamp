import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: React.ReactNode;
  centered?: boolean;
  className?: string;
}

const labelCls =
  "block [font-family:var(--font-plus-jakarta)] text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3";
const titleCls =
  "[font-family:var(--font-plus-jakarta)] text-[clamp(1.5rem,4vw,2.125rem)] font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18]";
const subtitleCls = "text-[1rem] text-pr-muted leading-[1.78] max-w-[560px] font-semibold";

export function SectionHeader({ label, title, subtitle, centered = false, className }: SectionHeaderProps) {
  return (
    <div className={cn("text-center", !centered && "md:text-left", className)}>
      {label && <span className={labelCls}>{label}</span>}
      <h2 className={titleCls}>{title}</h2>
      {subtitle && (
        <p className={cn(subtitleCls, "mx-auto", !centered && "md:mx-0")}>{subtitle}</p>
      )}
    </div>
  );
}
