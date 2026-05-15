"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const COOKIE_NAME = "pr_cookie_ok";
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

function getConsentCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(?:^|; )" + COOKIE_NAME + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : null;
}

function setConsentCookie() {
  document.cookie = COOKIE_NAME + "=1; max-age=" + COOKIE_MAX_AGE + "; path=/; SameSite=Strict; Secure";
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getConsentCookie()) return;
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, []);

  const accept = () => {
    setConsentCookie();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(6,15,30,0.7)] backdrop-blur-[6px] p-5 [animation:fadeIn_0.3s_ease]">
      <div className="bg-white rounded-[var(--r-lg)] shadow-[0_24px_80px_rgba(12,31,63,0.22)] px-8 py-9 max-w-[400px] w-full [animation:scaleIn_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
        <div className="w-[52px] h-[52px] rounded-full bg-[linear-gradient(135deg,var(--c-secondary),var(--c-primary))] flex items-center justify-center mx-auto mb-5">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" className="text-white">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-4h2v2h-2zm1-10c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" />
          </svg>
        </div>
        <h3 className="[font-family:var(--font-plus-jakarta)] text-[1.125rem] font-extrabold text-pr-text text-center mb-3">
          Cookie Notice
        </h3>
        <p className="text-sm text-pr-muted leading-[1.75] text-center mb-6">
          We use cookies to improve your experience and ensure security. By continuing you agree to
          our use of cookies. See our{" "}
          <Link href="/privacy-policy" className="text-pr-secondary font-semibold">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <button
          onClick={accept}
          className={cn(buttonVariants({ variant: "amber" }), "w-full")}
          data-ripple
        >
          Accept &amp; Continue
        </button>
      </div>
    </div>
  );
}
