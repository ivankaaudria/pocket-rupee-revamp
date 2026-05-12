import { cn } from "@/lib/utils";

type BadgeVariant = "amber" | "navy" | "white";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  amber: {
    background: "var(--c-accent-bg)",
    border: "1px solid var(--c-accent-bdr)",
    color: "var(--c-accent-h)",
  },
  navy: {
    background: "rgba(26,94,196,0.08)",
    border: "1px solid rgba(26,94,196,0.2)",
    color: "var(--c-secondary)",
  },
  white: {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff",
  },
};

export function Badge({ variant = "amber", children, className }: BadgeProps) {
  return (
    <span
      className={cn(className)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        borderRadius: "var(--r-full)",
        padding: "7px 16px",
        fontSize: "0.75rem",
        fontWeight: 700,
        letterSpacing: "0.4px",
        fontFamily: "var(--font-plus-jakarta)",
        ...variantStyles[variant],
      }}
    >
      {children}
    </span>
  );
}
