"use client";

import { useState } from "react";

interface Faq { q: string; a: string; }

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, i) => (
        <div key={i} className="rounded-[var(--r-md)] border border-[var(--c-border)] overflow-hidden bg-pr-bg">
          <button
            className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-[0.9375rem] text-pr-text cursor-pointer bg-transparent border-none hover:bg-pr-bg-alt transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span>{faq.q}</span>
            <svg
              viewBox="0 0 24 24"
              className="shrink-0 w-[18px] h-[18px] transition-transform duration-200 stroke-pr-secondary"
              style={{ fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", transform: open === i ? "rotate(45deg)" : "none" }}
            >
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <div
            className="overflow-hidden text-[0.9rem] text-pr-muted leading-[1.75] transition-all duration-300"
            style={{ maxHeight: open === i ? 240 : 0, padding: open === i ? "0 24px 20px" : "0 24px" }}
          >
            {faq.a}
          </div>
        </div>
      ))}
    </div>
  );
}
