"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const COOKIE_NAME = "pr_cookie_ok";
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

export type ConsentLevel = "all" | "essential";

export function getConsentLevel(): ConsentLevel | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(?:^|; )" + COOKIE_NAME + "=([^;]*)"));
  const val = match ? decodeURIComponent(match[1]) : null;
  if (val === "all" || val === "essential") return val;
  return null;
}

export function hasAnalyticsConsent(): boolean {
  return getConsentLevel() === "all";
}

function setConsentCookie(level: ConsentLevel) {
  document.cookie =
    COOKIE_NAME + "=" + level + "; max-age=" + COOKIE_MAX_AGE + "; path=/; SameSite=Strict; Secure";
}

function clearConsentCookie() {
  document.cookie = COOKIE_NAME + "=; max-age=0; path=/; SameSite=Strict; Secure";
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getConsentLevel()) return;
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handler = () => { clearConsentCookie(); setVisible(true); };
    window.addEventListener("pr:cookie-prefs", handler);
    return () => window.removeEventListener("pr:cookie-prefs", handler);
  }, []);

  const accept = (level: ConsentLevel) => {
    setConsentCookie(level);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(6,15,30,0.7)] backdrop-blur-[6px] p-5 [animation:fadeIn_0.3s_ease]">
      <div className="bg-white rounded-[var(--r-lg)] shadow-[0_24px_80px_rgba(12,31,63,0.22)] px-8 py-9 max-w-[400px] w-full [animation:scaleIn_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
        <div className="w-[52px] h-[52px] rounded-full bg-[linear-gradient(135deg,var(--c-secondary),var(--c-primary))] flex items-center justify-center mx-auto mb-5">
          <Cookie size={24} color="white" strokeWidth={2} />
        </div>
        <h3 className="[font-family:var(--font-plus-jakarta)] text-[1.125rem] font-extrabold text-pr-text text-center mb-3">
          Cookie Notice
        </h3>
        <p className="text-sm text-pr-muted leading-[1.75] text-center mb-6">
          We use essential cookies for security and performance. With your consent we also use
          analytics cookies to understand how you use the site. See our{" "}
          <Link href="/privacy-policy" className="text-pr-secondary font-semibold">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => accept("all")}
            className={cn(buttonVariants({ variant: "amber" }), "w-full")}
            data-ripple
          >
            Accept All
          </button>
          <button
            onClick={() => accept("essential")}
            className="w-full text-[0.875rem] font-semibold text-pr-muted hover:text-pr-text hover:bg-pr-muted/20 duration-300 transition-colors py-2 cursor-pointer bg-transparent border-none rounded-(--r-md)"
          >
            Essential Only
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookiePrefsButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("pr:cookie-prefs"))}
      className="text-[0.8rem] text-white/35 hover:text-white/60 transition-colors cursor-pointer bg-transparent border-none p-0"
    >
      Cookie Preferences
    </button>
  );
}
