"use client";

import { useEffect, useRef } from "react";

const STATS = [
  { count: 120000, prefix: "₹", suffix: "",      label: "Maximum Loan Amount",  format: "IN" },
  { count: 35,     prefix: "",  suffix: "%",      label: "Max APR Per Year",     format: "INT" },
  { count: 180,    prefix: "",  suffix: " Days",  label: "Maximum Loan Tenure",  format: "INT" },
];

function formatValue(val: number, fmt: string, prefix: string, suffix: string): string {
  const rounded = Math.round(val);
  let numStr: string;
  if (fmt === "IN") {
    numStr = rounded.toLocaleString("en-IN");
  } else {
    numStr = rounded.toString();
  }
  return prefix + numStr + suffix;
}

function StatCounter({ count, prefix, suffix, label, format, delay }: typeof STATS[0] & { delay: number }) {
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    const DUR = 1600;
    let rafId: number;
    let started = false;

    el.textContent = formatValue(0, format, prefix, suffix);

    const animate = (startTime: number) => {
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / DUR, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        el.textContent = formatValue(count * ease, format, prefix, suffix);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        setTimeout(() => {
          animate(performance.now());
        }, delay);
        io.disconnect();
      }
    }, { threshold: 0.5 });

    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(rafId); };
  }, [count, prefix, suffix, format, delay]);

  return (
    <div className="text-center">
      <div
        className="font-extrabold mb-1.5 bg-gradient-to-br from-pr-accent to-[#FCD34D] bg-clip-text text-transparent"
        style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontFamily: "var(--font-plus-jakarta)" }}
      >
        <span ref={numRef}>{formatValue(count, format, prefix, suffix)}</span>
      </div>
      <div className="text-[0.9rem] text-white/65 font-medium">{label}</div>
    </div>
  );
}

export function StatsSection() {
  return (
    <section
      className="py-14"
      style={{ background: "linear-gradient(135deg, var(--c-primary) 0%, var(--c-primary-light) 100%)" }}
    >
      <div className="max-w-[var(--max-w)] mx-auto px-5">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <StatCounter key={i} {...stat} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
