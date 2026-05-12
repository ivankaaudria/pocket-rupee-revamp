import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({ label, title, subtitle, centered = false, className }: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      {label && (
        <span
          style={{
            display: "block",
            fontFamily: "var(--font-plus-jakarta)",
            fontSize: "0.6875rem",
            fontWeight: 800,
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            color: "var(--c-secondary)",
            marginBottom: "12px",
          }}
        >
          {label}
        </span>
      )}
      <h2
        style={{
          fontFamily: "var(--font-plus-jakarta)",
          fontSize: "clamp(1.5rem, 4vw, 2.125rem)",
          fontWeight: 800,
          color: "var(--c-text)",
          marginBottom: "16px",
          letterSpacing: "-0.02em",
          lineHeight: 1.18,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: "1rem",
            color: "var(--c-text-muted)",
            lineHeight: 1.78,
            maxWidth: "560px",
            margin: centered ? "0 auto" : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
