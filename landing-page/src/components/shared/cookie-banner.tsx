"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./button";

const COOKIE_KEY = "pr_cookie_ok";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(COOKIE_KEY)) return;
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(6,15,30,0.7)",
        backdropFilter: "blur(6px)",
        padding: "20px",
        animation: "fadeIn 0.3s ease",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "var(--r-lg)",
          boxShadow: "0 24px 80px rgba(12,31,63,0.22)",
          padding: "36px 32px",
          maxWidth: "400px",
          width: "100%",
          animation: "scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--c-secondary), var(--c-primary))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" style={{ color: "#fff" }}>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-4h2v2h-2zm1-10c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" />
          </svg>
        </div>

        <h3
          style={{
            fontFamily: "var(--font-plus-jakarta)",
            fontSize: "1.125rem",
            fontWeight: 800,
            color: "var(--c-text)",
            textAlign: "center",
            marginBottom: "12px",
          }}
        >
          Cookie Notice
        </h3>
        <p
          style={{
            fontSize: "0.875rem",
            color: "var(--c-text-muted)",
            lineHeight: 1.75,
            textAlign: "center",
            marginBottom: "24px",
          }}
        >
          We use cookies to improve your experience and ensure security. By continuing you agree to
          our use of cookies. See our{" "}
          <Link href="/privacy-policy" style={{ color: "var(--c-secondary)", fontWeight: 600 }}>
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <Button variant="amber" onClick={accept} style={{ width: "100%", justifyContent: "center" }}>
          Accept &amp; Continue
        </Button>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.88) } to { opacity: 1; transform: scale(1) } }
      `}</style>
    </div>
  );
}
