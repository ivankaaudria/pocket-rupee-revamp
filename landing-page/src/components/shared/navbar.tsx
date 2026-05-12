"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "var(--nav-h)",
          display: "flex",
          alignItems: "center",
          transition: "background 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease",
          background: scrolled ? "rgba(12,31,63,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "var(--max-w)",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          {/* Brand */}
          <Link
            href="/"
            style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}
          >
            <Image src="/assets/img/logo-1.png" alt="PocketRupee" width={36} height={36} style={{ objectFit: "contain" }} />
            <span
              style={{
                fontFamily: "var(--font-plus-jakarta)",
                fontWeight: 800,
                fontSize: "1.0625rem",
                color: "#fff",
                letterSpacing: "-0.01em",
              }}
            >
              PocketRupee
            </span>
          </Link>

          {/* Desktop links */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "4px" }}
            className="hidden md:flex"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "var(--r-sm)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: active ? "#fff" : "rgba(255,255,255,0.72)",
                    textDecoration: "none",
                    background: active ? "rgba(255,255,255,0.12)" : "transparent",
                    transition: "color var(--t-fast), background var(--t-fast)",
                  }}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Download button */}
          <div className="hidden md:flex">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                background: "linear-gradient(135deg, var(--c-accent), var(--c-accent-h))",
                color: "#fff",
                fontFamily: "var(--font-plus-jakarta)",
                fontWeight: 700,
                fontSize: "0.8125rem",
                padding: "9px 18px",
                borderRadius: "var(--r-sm)",
                textDecoration: "none",
                boxShadow: "0 2px 12px rgba(245,158,11,0.25)",
                transition: "transform var(--t-fast), box-shadow var(--t-fast)",
              }}
            >
              <GooglePlayIcon />
              Download App
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="flex md:hidden"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "none",
              borderRadius: "var(--r-sm)",
              padding: "8px",
              cursor: "pointer",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile nav overlay */}
      <div
        onClick={() => setMobileOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "rgba(6,15,30,0.6)",
          backdropFilter: "blur(4px)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
          transition: "opacity 0.25s ease",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          zIndex: 110,
          width: "min(320px, 85vw)",
          background: "var(--c-primary)",
          padding: "24px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
          overflowY: "auto",
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "8px" }}>
          <button
            onClick={() => setMobileOpen(false)}
            style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "var(--r-sm)", padding: "8px", cursor: "pointer", color: "#fff" }}
          >
            <X size={20} />
          </button>
        </div>
        {NAV_LINKS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: "14px 16px",
                borderRadius: "var(--r-md)",
                fontSize: "1rem",
                fontWeight: 600,
                color: active ? "#fff" : "rgba(255,255,255,0.7)",
                textDecoration: "none",
                background: active ? "rgba(255,255,255,0.12)" : "transparent",
              }}
            >
              {label}
            </Link>
          );
        })}
        <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            style={{
              display: "flex", justifyContent: "center", padding: "14px",
              borderRadius: "var(--r-md)", background: "linear-gradient(135deg,var(--c-secondary),var(--c-primary-light))",
              color: "#fff", fontWeight: 700, textDecoration: "none", fontSize: "0.9375rem",
            }}
          >
            View Loan Products
          </Link>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex", justifyContent: "center", gap: "8px", alignItems: "center", padding: "14px",
              borderRadius: "var(--r-md)", background: "linear-gradient(135deg,var(--c-accent),var(--c-accent-h))",
              color: "#fff", fontWeight: 700, textDecoration: "none", fontSize: "0.9375rem",
            }}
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
