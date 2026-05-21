"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Faq { q: string; a: string; }

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, i) => (
        <div key={i} className="rounded-[var(--r-md)] border border-[var(--c-border)] overflow-hidden bg-pr-bg">
          <button
            className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 [font-family:var(--font-plus-jakarta)] font-bold text-[0.9375rem] text-pr-text cursor-pointer bg-transparent border-none hover:bg-pr-bg-alt transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span>{faq.q}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn("shrink-0 w-[18px] h-[18px] transition-transform duration-200 stroke-pr-secondary", open === i && "rotate-45")}
            >
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <div
            className={cn(
              "overflow-hidden text-[0.9rem] text-pr-muted leading-[1.75] px-6 transition-[max-height,padding] duration-[350ms] max-h-0",
              open === i && "max-h-[240px] pb-5"
            )}
          >
            {faq.a}
          </div>
        </div>
      ))}
    </div>
  );
}
