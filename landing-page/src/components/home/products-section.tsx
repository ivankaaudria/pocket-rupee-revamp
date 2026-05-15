import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared";
import { LOAN_PRODUCT_ITEMS } from "./constants";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";


export function ProductsSection() {
  return (
    <section className="py-[100px] bg-white">
      <div className="max-w-[var(--max-w)] mx-auto px-5">
        <div className="grid gap-16 items-center md:grid-cols-2">

          {/* Left — text */}
          <Reveal>
            <div>
              <span className="block text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3 [font-family:var(--font-plus-jakarta)]">
                Loan Products
              </span>
              <h2 className="font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18] text-[clamp(1.5rem,4vw,2.125rem)] [font-family:var(--font-plus-jakarta)]">
                Simple, Transparent Loan Terms
              </h2>
              <p className="text-[1rem] text-pr-muted leading-[1.78] mb-8 font-semibold">
                No hidden charges, what you see is what you get.
              </p>

              <ul className="flex flex-col gap-3 mb-8 list-none">
                {LOAN_PRODUCT_ITEMS.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[1rem] text-pr-text leading-[1.6]">
                    <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-[linear-gradient(135deg,rgba(26,94,196,0.12),rgba(245,158,11,0.08))] border border-[rgba(26,94,196,0.12)]">
                      <svg viewBox="0 0 24 24" width={16} height={16} stroke="var(--c-secondary)" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        {item.icon}
                      </svg>
                    </div>
                    <p className="font-medium">{item.text}</p>
                  </li>
                ))}
              </ul>

              <Link href="/products" className={cn(buttonVariants({ variant: "indigo", size: "lg" }))} data-ripple>
                See Full Details
              </Link>
            </div>
          </Reveal>

          {/* Right — image */}
          <Reveal delay={2}>
            <Image
              src="/assets/img/gp-7.png"
              alt="Loan products overview"
              width={520}
              height={400}
              className="w-full h-auto rounded-[20px] shadow-[0_24px_60px_rgba(12,31,63,0.12)]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
