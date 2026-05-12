import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared";

const ITEMS = [
  {
    icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>,
    text: <><strong>Loan Amount:</strong> INR 3,000 – INR 1,20,000</>,
  },
  {
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    text: <><strong>Loan Tenure:</strong> 15 days – 180 days</>,
  },
  {
    icon: <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
    text: <><strong>Maximum APR:</strong> Not exceeding 35% per year</>,
  },
  {
    icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    text: <><strong>Processing Fee:</strong> Based on amount and tenure; 18% GST applies on processing fee.</>,
  },
];

export function ProductsSection() {
  return (
    <section className="py-[100px]" style={{ background: "var(--c-bg-white)" }}>
      <div className="max-w-[var(--max-w)] mx-auto px-5">
        <div className="grid gap-16 items-center md:grid-cols-2">

          {/* Left — text */}
          <Reveal>
            <div>
              <span
                className="block text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                Loan Products
              </span>
              <h2
                className="font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18]"
                style={{ fontSize: "clamp(1.5rem, 4vw, 2.125rem)", fontFamily: "var(--font-plus-jakarta)" }}
              >
                Simple, Transparent Loan Terms
              </h2>
              <p className="text-[1rem] text-pr-muted font-semibold leading-[1.78] mb-8">
                No hidden charges, what you see is what you get.
              </p>

              <ul className="flex flex-col gap-3 mb-8 list-none">
                {ITEMS.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[1rem] text-pr-text leading-[1.6]">
                    <div
                      className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg"
                      style={{
                        background: "linear-gradient(135deg, rgba(26,94,196,0.12), rgba(245,158,11,0.08))",
                        border: "1px solid rgba(26,94,196,0.12)",
                      }}
                    >
                      <svg viewBox="0 0 24 24" width={16} height={16} stroke="var(--c-secondary)" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        {item.icon}
                      </svg>
                    </div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/products"
                className="inline-flex items-center justify-center font-bold text-[1rem] text-white no-underline transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-[0_8px_28px_rgba(26,94,196,0.4)]"
                style={{
                  padding: "16px 36px",
                  borderRadius: "var(--r-md)",
                  background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)",
                  boxShadow: "0 4px 16px rgba(26,94,196,0.28)",
                  fontFamily: "var(--font-plus-jakarta)",
                }}
              >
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
