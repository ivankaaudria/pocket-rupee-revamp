import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/how-to-apply", label: "How to Apply" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Grievance" },
  { href: "/partner", label: "Partner" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/compliance", label: "Compliance" },
  { href: "/tnc", label: "Terms & Conditions" },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--c-bg-dark)", color: "#fff", paddingTop: "72px" }}>
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "0 20px" }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
          <Image src="/assets/img/logo-1.png" alt="PocketRupee" width={42} height={42} style={{ objectFit: "contain" }} />
          <span style={{ fontFamily: "var(--font-plus-jakarta)", fontWeight: 800, fontSize: "1.125rem", color: "#fff" }}>
            PocketRupee
          </span>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "40px",
          }}
          className="md:grid-cols-[1.6fr_1fr]"
        >
          <div>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: "12px" }}>
              PocketRupee Application (owned by Phrenological info Audit and App Solution Private Limited) is a digital
              lending application (DLA) of Allen Housing &amp; Finance Limited (NBFC).
            </p>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: "12px" }}>
              Shop No.270, Sahara Shopping Centre, Lekhraj Market, Faizabad Road, Lucknow, Uttar Pradesh – 226016
            </p>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", marginTop: "8px" }}>
              CIN: U72900UP2022PTC168652
            </p>
          </div>
          <div>
            <span
              style={{
                display: "block",
                fontSize: "0.6875rem",
                fontWeight: 800,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--c-accent)",
                marginBottom: "16px",
              }}
            >
              Navigation
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.65)",
                    padding: "7px 0",
                    textDecoration: "none",
                    transition: "color var(--t-fast), transform var(--t-fast)",
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            marginTop: "48px",
            padding: "20px 0 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}>
            Copyright ©{new Date().getFullYear()} PocketRupee. All rights reserved.
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{ background: "rgba(0,0,0,0.22)", padding: "16px 0" }}>
        <p
          style={{
            fontSize: "0.75rem",
            color: "rgba(255,255,255,0.38)",
            textAlign: "center",
            lineHeight: 1.75,
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <strong style={{ color: "rgba(255,255,255,0.6)" }}>Important Disclaimer:</strong> Kanak Loans owned by B R
          Silver. All loans are provided by our partnered RBI registered NBFCs. Loan approval is subject to NBFC&apos;s
          credit policy and eligibility criteria.
        </p>
      </div>
    </footer>
  );
}
