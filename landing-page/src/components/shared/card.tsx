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
      className={cn(
        "bg-white rounded-(--r-md) shadow-(--shadow-card) border border-(--c-border) p-7",
        "[transition:translate_250ms_ease,box-shadow_250ms_ease]",
        "hover:-translate-y-1.25 hover:[box-shadow:var(--shadow-hover)]",
        className
      )}
    >
      {icon && (
        <div className="w-12 h-12 rounded-(--r-sm) bg-[linear-gradient(135deg,var(--c-primary),var(--c-secondary))] flex items-center justify-center mb-5 shrink-0">
          <span className="text-white flex">{icon}</span>
        </div>
      )}
      <h3 className="[font-family:var(--font-plus-jakarta)] text-[1rem] font-bold text-pr-text mb-2">
        {title}
      </h3>
      <p className="text-[0.9rem] text-pr-muted leading-[1.68]">
        {description}
      </p>
    </div>
  );
}
