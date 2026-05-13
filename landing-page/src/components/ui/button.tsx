import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 [font-family:var(--font-plus-jakarta)] font-bold leading-none rounded-[var(--r-md)] border-0 cursor-pointer no-underline relative overflow-hidden whitespace-nowrap transition-[transform,box-shadow,border-color,background] duration-300 ease-out hover:-translate-y-[2px] active:translate-y-0",
  {
    variants: {
      variant: {
        amber:
          "bg-[linear-gradient(135deg,var(--c-accent)_0%,var(--c-accent-h)_100%)] text-white shadow-[0_4px_16px_rgba(245,158,11,0.3)] hover:shadow-[var(--shadow-amber)]",
        indigo:
          "bg-[linear-gradient(135deg,var(--c-secondary)_0%,var(--c-primary)_100%)] text-white shadow-[0_4px_16px_rgba(26,94,196,0.28)] hover:shadow-[0_8px_28px_rgba(26,94,196,0.4)]",
        play:
          "bg-white text-black shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
        "outline-white":
          "bg-transparent text-white border-2 border-[rgba(255,255,255,0.38)] hover:border-[rgba(255,255,255,0.8)] hover:bg-[rgba(255,255,255,0.07)]",
        "indigo-outline":
          "bg-transparent text-pr-secondary border-2 border-pr-secondary hover:bg-[rgba(26,94,196,0.06)]",
      },
      size: {
        sm: "text-[0.8125rem] px-[14px] py-[8px]",
        md: "text-[0.875rem] px-[20px] py-[10px]",
        lg: "text-[0.9375rem] px-[28px] py-[13px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
