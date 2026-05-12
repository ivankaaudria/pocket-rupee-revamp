interface ValueItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function ValueItem({ icon, title, description }: ValueItemProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "16px",
        padding: "20px 24px",
        background: "var(--c-bg)",
        borderRadius: "var(--r-md)",
        border: "1px solid var(--c-border)",
        transition: "border-color var(--t-fast)",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          flexShrink: 0,
          borderRadius: "8px",
          background: "linear-gradient(135deg, var(--c-primary), var(--c-secondary))",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ color: "#fff", display: "flex" }}>{icon}</span>
      </div>
      <div>
        <h4
          style={{
            fontFamily: "var(--font-plus-jakarta)",
            fontSize: "0.9375rem",
            fontWeight: 700,
            color: "var(--c-text)",
            marginBottom: "4px",
          }}
        >
          {title}
        </h4>
        <p style={{ fontSize: "0.875rem", color: "var(--c-text-muted)", lineHeight: 1.65 }}>
          {description}
        </p>
      </div>
    </div>
  );
}
