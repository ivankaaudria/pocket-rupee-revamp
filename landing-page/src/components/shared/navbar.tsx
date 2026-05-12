"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/partner", label: "Partner" },
  { href: "/contact", label: "Grievance" },
  { href: "/privacy-policy", label: "Privacy Policy" },
] as const;

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Nav bar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-300"
        style={{
          height: "var(--nav-h)",
          background: scrolled ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.96)",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "blur(0px)",
          boxShadow: scrolled
            ? "0 1px 0 rgba(12,31,63,0.07), 0 8px 40px rgba(12,31,63,0.07)"
            : "0 1px 0 rgba(12,31,63,0.08)",
        }}
      >
        <div
          className="flex items-center justify-between h-full mx-auto px-5 md:px-8 xl:px-12"
          style={{ maxWidth: "var(--max-w)" }}
        >
          {/* Brand */}
          <Link href="/" className="flex items-center gap-[10px] shrink-0 no-underline">
            <Image
              src="/assets/img/logo-1.png"
              alt="PocketRupee"
              width={42}
              height={42}
              className="object-contain"
            />
            <span
              className="font-extrabold text-[1.0625rem] text-pr-primary tracking-[-0.01em]"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              PocketRupee
            </span>
          </Link>

          {/* Desktop links — hidden below 900px */}
          <div className="hidden items-center gap-[2px]" id="nav-links-desktop">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={[
                    "text-[0.875rem] font-semibold px-3 py-2 rounded-[var(--r-sm)] no-underline whitespace-nowrap transition-colors",
                    active
                      ? "text-pr-secondary bg-[rgba(26,94,196,0.08)] font-bold"
                      : "text-pr-muted hover:text-pr-secondary hover:bg-[rgba(26,94,196,0.06)]",
                  ].join(" ")}
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Download button — hidden below 900px */}
          <div className="hidden" id="nav-actions-desktop">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[7px] text-white font-bold text-[0.8125rem] px-[18px] py-[9px] rounded-[var(--r-sm)] no-underline transition-transform hover:-translate-y-px"
              style={{
                fontFamily: "var(--font-plus-jakarta)",
                background: "linear-gradient(135deg, var(--c-accent), var(--c-accent-h))",
                boxShadow: "0 2px 12px rgba(245,158,11,0.25)",
              }}
            >
              <GooglePlayIcon />
              Download App
            </a>
          </div>

          {/* Hamburger — hidden at 900px+ */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="flex items-center justify-center w-11 h-11 rounded-[var(--r-sm)] border-none cursor-pointer transition-colors hover:bg-[rgba(26,94,196,0.07)]"
            id="nav-hamburger"
            style={{ background: "transparent", color: "var(--c-text)" }}
          >
            <HamburgerIcon />
          </button>
        </div>
      </nav>

      {/* ── CSS to hide/show at 900px ── */}
      <style>{`
        @media (min-width: 900px) {
          #nav-links-desktop { display: flex !important; }
          #nav-actions-desktop { display: flex !important; }
          #nav-hamburger { display: none !important; }
        }
      `}</style>

      {/* ── Mobile nav drawer ── */}
      <div
        className="fixed left-0 right-0 bottom-0 bg-white z-[999] px-6 py-7 overflow-y-auto transition-transform duration-[380ms]"
        style={{
          top: "var(--nav-h)",
          boxShadow: "-4px 0 40px rgba(12,31,63,0.12)",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <nav className="flex flex-col">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={[
                  "block text-[1.0625rem] font-semibold py-4 border-b border-[var(--c-border)] no-underline transition-colors",
                  active ? "text-pr-secondary" : "text-pr-text hover:text-pr-secondary",
                ].join(" ")}
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-7 flex flex-col gap-3">
          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="flex justify-center py-[14px] rounded-[var(--r-md)] text-white font-bold text-[0.9375rem] no-underline"
            style={{ background: "linear-gradient(135deg, var(--c-secondary), var(--c-primary-light))" }}
          >
            View Loan Products
          </Link>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center gap-2 py-[14px] rounded-[var(--r-md)] text-white font-bold text-[0.9375rem] no-underline"
            style={{ background: "linear-gradient(135deg, var(--c-accent), var(--c-accent-h))" }}
          >
            <GooglePlayIcon />
            Download App
          </a>
        </div>
      </div>
    </>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width="15" height="15">
      <path d="M3.18 23.76c.32.18.67.24 1.03.18l12.37-7.14-2.72-2.72-10.68 9.68zm-1.06-20.3C2.05 3.6 2 3.78 2 4v16c0 .22.05.4.12.56l.06.06L10.6 12 2.18 3.4l-.06.06zM20.72 10.2l-2.2-1.27-3.08 3.08 3.08 3.08 2.22-1.28C21.54 13.33 22 12.73 22 12s-.46-1.33-1.28-1.8zM4.21.06c-.36-.06-.71 0-1.03.18l10.68 9.7 2.72-2.72L4.21.06z" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" strokeWidth={2} strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
