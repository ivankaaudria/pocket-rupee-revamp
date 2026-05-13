import { cn } from "@/lib/utils";

type BadgeVariant = "amber" | "navy" | "white";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const base = "inline-flex items-center gap-[6px] rounded-[var(--r-full)] px-4 py-[7px] text-[0.75rem] font-bold tracking-[0.4px] [font-family:var(--font-plus-jakarta)]";

const variantCls: Record<BadgeVariant, string> = {
  amber: "bg-[var(--c-accent-bg)] border border-[var(--c-accent-bdr)] text-[var(--c-accent-h)]",
  navy:  "bg-[rgba(26,94,196,0.08)] border border-[rgba(26,94,196,0.2)] text-pr-secondary",
  white: "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.25)] text-white",
};

export function Badge({ variant = "amber", children, className }: BadgeProps) {
  return (
    <span className={cn(base, variantCls[variant], className)}>
      {children}
    </span>
  );
}
