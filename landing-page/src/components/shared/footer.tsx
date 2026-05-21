import Link from "next/link";
import { CookiePrefsButton } from "./cookie-banner";
import Image from "next/image";
import {
  COMPANY_NAME,
  COMPANY_ADDRESS,
  COMPANY_CIN,
  NBFC_NAME,
  NBFC_RBI_REG,
} from "@/lib/constants";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/how-to-apply", label: "How to Apply" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Grievance" },
  { href: "/partner", label: "Partner" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/compliance", label: "Compliance" },
  { href: "/fair-practice-code", label: "Fair Practice Code" },
  { href: "/tnc", label: "Terms & Conditions" },
];

const FOOTER_PARTNER_LINK_CLASS =
  "font-medium text-(--c-accent) underline decoration-2 decoration-transparent underline-offset-4 transition-colors duration-300 hover:text-(--c-accent-h) hover:decoration-(--c-accent-h)";

export function Footer() {
  return (
    <footer className="bg-pr-bg-dark text-white pt-[72px]">
      <div className="max-w-[var(--max-w)] mx-auto px-5">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-10">
          <Image
            src="/assets/img/logo-1.png"
            alt="PocketRupee"
            width={42}
            height={42}
            className="object-contain"
          />
          <span className="font-extrabold text-[1.0625rem] text-white [font-family:var(--font-plus-jakarta)]">
            PocketRupee
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr]">
          {/* Left col */}
          <div>
            <p className="text-[0.875rem] text-white/60 leading-[1.82] mb-5 max-w-[520px]">
              PocketRupee Application (owned by{" "}
              <Link
                href="https://phrenological.com"
                target="_blank"
                rel="noopener noreferrer"
                className={FOOTER_PARTNER_LINK_CLASS}
              >
                {COMPANY_NAME}
              </Link>
              ) is a digital lending application (DLA) of{" "}
              <Link
                href="https://allenhf.in"
                target="_blank"
                rel="noopener noreferrer"
                className={FOOTER_PARTNER_LINK_CLASS}
              >
                {NBFC_NAME}
              </Link>{" "}
              (NBFC) with RBI Reg. No. {NBFC_RBI_REG}.
            </p>
            <p className="text-[0.875rem] text-white/60 leading-[1.82] mb-5 max-w-[520px]">
              {COMPANY_ADDRESS}
            </p>
            <p className="text-[0.8rem] text-white/50 leading-[1.6] mb-[5px] font-bold">
              CIN: {COMPANY_CIN}
            </p>
          </div>

          {/* Right col */}
          <div>
            <span className="block text-[0.6875rem] font-extrabold tracking-[2px] uppercase text-pr-accent mb-5 [font-family:var(--font-plus-jakarta)]">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-x-6 gap-y-[6px]">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block text-[0.875rem] text-white/65 py-[7px] no-underline [transition:color_150ms_ease,translate_150ms_ease] hover:text-white hover:font-bold hover:translate-x-1"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="mt-12 pt-5 pb-7 flex items-center justify-center flex-wrap gap-4">
          <p className="text-[0.8rem] text-white/35">
            Copyright &copy;{new Date().getFullYear()} PocketRupee. All rights
            reserved.
          </p>
          <span className="text-white/20 text-[0.8rem]">·</span>
          <CookiePrefsButton />
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-black/[0.22] py-4">
        <p className="text-[0.75rem] text-white/[0.38] text-center leading-[1.75] max-w-[900px] mx-auto px-5">
          <strong className="text-white/60">Important Disclaimer: </strong>{" "}
          Kanak Loans owned by B R Silver. All loans are provided by our
          partnered RBI registered NBFCs. Loan approval is subject to
          NBFC&apos;s credit policy and eligibility criteria.
        </p>
      </div>
    </footer>
  );
}
