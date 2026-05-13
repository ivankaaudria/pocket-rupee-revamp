interface ValueItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function ValueItem({ icon, title, description }: ValueItemProps) {
  return (
    <div className="flex items-start gap-4 py-5 px-6 bg-pr-bg rounded-[var(--r-md)] border border-[var(--c-border)] transition-[border-color,box-shadow] duration-[250ms] hover:border-[rgba(26,94,196,0.2)] hover:shadow-[var(--shadow-card)]">
      <div className="w-10 h-10 shrink-0 rounded-lg bg-[linear-gradient(135deg,var(--c-primary),var(--c-secondary))] flex items-center justify-center">
        <span className="text-white flex">{icon}</span>
      </div>
      <div>
        <h4 className="[font-family:var(--font-plus-jakarta)] text-[0.9375rem] font-bold text-pr-text mb-1">
          {title}
        </h4>
        <p className="text-[0.875rem] text-pr-muted leading-[1.65]">{description}</p>
      </div>
    </div>
  );
}
