import { cn } from "@/lib/utils";

interface CardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function Card({ icon, title, description, className }: CardProps) {
  return (
    <div
      className={cn("group", className)}
      style={{
        background: "var(--c-bg-white)",
        borderRadius: "var(--r-md)",
        boxShadow: "var(--shadow-card)",
        border: "1px solid var(--c-border)",
        padding: "28px",
        transition: "transform var(--t-base), box-shadow var(--t-base)",
      }}
    >
      {icon && (
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "var(--r-sm)",
            background: "linear-gradient(135deg, var(--c-primary), var(--c-secondary))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "20px",
            flexShrink: 0,
          }}
        >
          <span style={{ color: "#fff", display: "flex" }}>{icon}</span>
        </div>
      )}
      <h3
        style={{
          fontFamily: "var(--font-plus-jakarta)",
          fontSize: "1rem",
          fontWeight: 700,
          color: "var(--c-text)",
          marginBottom: "8px",
        }}
      >
        {title}
      </h3>
      <p style={{ fontSize: "0.9rem", color: "var(--c-text-muted)", lineHeight: 1.68 }}>
        {description}
      </p>
    </div>
  );
}
