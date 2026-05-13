"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  delayMs?: number;
  className?: string;
  as?: React.ElementType;
}

const DELAY_S: Record<number, string> = {
  1: "0.08s",
  2: "0.16s",
  3: "0.24s",
  4: "0.32s",
  5: "0.40s",
};

const STYLES = `
.reveal-anim {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
`;

let injected = false;

function injectStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const s = document.createElement("style");
  s.setAttribute("data-reveal", "");
  s.textContent = STYLES;
  document.head.appendChild(s);
}

export function Reveal({ children, delay = 0, delayMs, className, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    injectStyles();
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const transitionDelay =
    delayMs !== undefined ? `${delayMs}ms` : (DELAY_S[delay] ?? undefined);

  return (
    <Tag
      ref={ref}
      className={cn("reveal-anim", className)}
      style={transitionDelay ? { transitionDelay } : undefined}
    >
      {children}
    </Tag>
  );
}
