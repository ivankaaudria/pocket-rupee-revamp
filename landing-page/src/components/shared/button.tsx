import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-bold leading-none cursor-pointer border-none no-underline transition-all duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 select-none",
  {
    variants: {
      variant: {
        amber: "",
        navy: "",
        "navy-outline": "",
        "white-outline": "",
        play: "",
      },
      size: {
        default: "px-7 py-3.5 rounded-[var(--r-sm)] text-[0.9375rem]",
        lg: "px-9 py-4 rounded-[var(--r-md)] text-base",
        sm: "px-5 py-2.5 rounded-[var(--r-sm)] text-sm",
      },
    },
    defaultVariants: { variant: "amber", size: "default" },
  }
);

const variantStyles: Record<string, React.CSSProperties> = {
  amber: {
    background: "linear-gradient(135deg, var(--c-accent), var(--c-accent-h))",
    color: "#fff",
    boxShadow: "0 4px 16px rgba(245,158,11,0.3)",
  },
  navy: {
    background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)",
    color: "#fff",
    boxShadow: "0 4px 16px rgba(26,94,196,0.28)",
  },
  "navy-outline": {
    background: "transparent",
    color: "var(--c-secondary)",
    border: "2px solid var(--c-secondary)",
  },
  "white-outline": {
    background: "transparent",
    color: "#fff",
    border: "2px solid rgba(255,255,255,0.38)",
  },
  play: {
    background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)",
    color: "#fff",
    boxShadow: "0 4px 20px rgba(26,94,196,0.35)",
    gap: "10px",
  },
};

type ButtonVariant = "amber" | "navy" | "navy-outline" | "white-outline" | "play";

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
}

export function Button({
  variant = "amber",
  size = "default",
  href,
  children,
  onClick,
  className,
  target,
  rel,
  type = "button",
  style,
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  const inlineStyle: React.CSSProperties = {
    fontFamily: "var(--font-plus-jakarta)",
    ...variantStyles[variant as ButtonVariant],
    ...style,
  };

  if (href) {
    return (
      <Link href={href} className={classes} style={inlineStyle} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} style={inlineStyle} onClick={onClick}>
      {children}
    </button>
  );
}

export { buttonVariants };
