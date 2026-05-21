import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared";
import { NBFC_NAME, NBFC_RBI_REG } from "@/lib/constants";
import {
  FAIR_PRACTICE_SECTIONS,
  FAIR_PRACTICE_TOC,
  type FairPracticeContentItem,
} from "./constants";

export const metadata = {
  title: "Fair Practice Code | PocketRupee - Fast Loan",
  description:
    "Read the Fair Practices Code adopted by Allen's Housing & Finance Limited for transparent, ethical, and RBI-aligned lending through PocketRupee.",
};

const paragraphClass = "text-[0.9375rem] text-pr-muted leading-[1.82] mb-4";
const listClass = "ml-5 mb-4 list-decimal space-y-2.5 [&>li::marker]:text-pr-secondary [&>li::marker]:font-bold";
const listItemClass = "text-[0.9375rem] text-pr-muted leading-[1.72] pl-1";

function PolicyMarker({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0 text-white text-[0.75rem] font-extrabold bg-gradient-to-br from-pr-secondary to-pr-primary shadow-[0_6px_18px_rgba(26,94,196,0.22)]">
      {value}
    </span>
  );
}

function renderContentItem(item: FairPracticeContentItem, index: number) {
  switch (item.type) {
    case "paragraph":
      return (
        <p key={index} className={paragraphClass}>
          {item.text}
        </p>
      );
    case "subheading":
      return (
        <h3
          key={index}
          id={item.id}
          className="text-[1rem] font-extrabold text-pr-primary mt-8 mb-3 scroll-mt-[calc(var(--nav-h)+24px)]"
        >
          {item.title}
        </h3>
      );
    case "orderedList":
      return (
        <ol key={index} className={listClass}>
          {item.items.map((listItem) => (
            <li key={listItem} className={listItemClass}>
              {listItem}
            </li>
          ))}
        </ol>
      );
    case "linkParagraph":
      return (
        <p key={index} className={paragraphClass}>
          {item.before}
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-pr-secondary font-semibold no-underline hover:underline"
          >
            {item.label}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          {item.after}
        </p>
      );
    case "contact":
      return (
        <div
          key={index}
          className="rounded-[var(--r-md)] border border-[rgba(26,94,196,0.16)] bg-[linear-gradient(135deg,rgba(26,94,196,0.06),rgba(245,158,11,0.08))] p-6 mb-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {item.rows.map((row) => (
              <div key={row.label}>
                <span className="block text-[0.72rem] font-extrabold tracking-[1.4px] uppercase text-pr-secondary mb-1">
                  {row.label}
                </span>
                {row.href ? (
                  <a href={row.href} className="text-[0.92rem] font-bold text-pr-primary no-underline hover:text-pr-secondary">
                    {row.value}
                  </a>
                ) : (
                  <p className="text-[0.92rem] font-bold text-pr-primary leading-[1.6]">{row.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export default function FairPracticeCodePage() {
  return (
    <>
      <PageHero
        badge="Regulatory Policy"
        title="Fair Practices Code"
        subtitle="The borrower-facing code for transparent, ethical, and RBI-aligned lending practices followed by Allen's Housing & Finance Limited."
        currentPage="Fair Practices Code"
      />

      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5 md:px-8">
          <div className="flex gap-12 items-start">
            <aside className="hidden lg:block w-[280px] shrink-0 sticky top-[calc(var(--nav-h)+24px)] max-h-[calc(100vh-var(--nav-h)-48px)] overflow-y-auto">
              <div className="bg-pr-bg-alt rounded-[var(--r-md)] p-6 border border-[rgba(12,31,63,0.08)]">
                <span className="block text-[0.75rem] font-extrabold tracking-[2px] uppercase text-pr-secondary mb-4">
                  Contents
                </span>
                <nav className="flex flex-col">
                  {FAIR_PRACTICE_TOC.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-[0.875rem] font-medium text-pr-muted px-3 py-2 rounded-md no-underline transition-colors hover:text-pr-secondary hover:bg-[rgba(26,94,196,0.06)]"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="flex-1 min-w-0 max-w-[760px]">
              <div className="inline-flex items-center gap-1.5 text-[0.8125rem] text-pr-muted bg-pr-bg-alt rounded-full px-3.5 py-1.5 border border-[rgba(12,31,63,0.08)] mb-8">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-pr-secondary" />
                Board-approved fair practices document
              </div>

              <div className="grid gap-4 sm:grid-cols-2 mb-14">
                {[
                  { label: "Document", value: "Fair Practices Code" },
                  { label: "Lending Partner", value: NBFC_NAME },
                  { label: "RBI Registration", value: NBFC_RBI_REG },
                  { label: "Customer Support", value: "support@phrenological.com", href: "mailto:support@phrenological.com" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[var(--r-md)] border border-[var(--c-border)] bg-pr-bg p-5 shadow-[var(--shadow-card)]"
                  >
                    <span className="block text-[0.72rem] font-extrabold tracking-[1.6px] uppercase text-pr-accent-h mb-2">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a href={item.href} className="text-[0.95rem] font-bold text-pr-primary no-underline hover:text-pr-secondary">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[0.95rem] font-bold text-pr-primary leading-[1.55]">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>

              {FAIR_PRACTICE_SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]"
                >
                  <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                    <PolicyMarker value={section.marker} />
                    {section.title}
                  </h2>
                  {section.items.map(renderContentItem)}
                </article>
              ))}

              <div className="rounded-[var(--r-md)] border border-[rgba(245,158,11,0.22)] bg-[linear-gradient(135deg,rgba(245,158,11,0.08),rgba(12,31,63,0.04))] px-6 py-5">
                <h3 className="text-[1rem] font-extrabold text-pr-primary mb-2">
                  Need to raise a concern?
                </h3>
                <p className="text-[0.9rem] text-pr-muted leading-[1.75] mb-4">
                  Use the grievance page to reach PocketRupee&apos;s support and escalation channels.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-[linear-gradient(135deg,var(--c-accent),var(--c-accent-h))] px-5 py-2.5 text-[0.875rem] font-bold text-white no-underline shadow-[0_4px_16px_rgba(245,158,11,0.25)] transition-transform hover:-translate-y-px"
                >
                  Open Grievance Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
