"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/shared";

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.pocket.rupee.deal";

const STEPS = [
  { num: "1", img: "/assets/img/step-download.png", title: "Download the App",  desc: "Install the PocketRupee App on your Android device from Google Play." },
  { num: "2", img: "/assets/img/step-register.png", title: "Register",           desc: "Create an account using your mobile number — quick and easy." },
  { num: "3", img: "/assets/img/step-kyc.png",      title: "Submit KYC",         desc: "Provide identity proof, address proof, PAN card, and more." },
  { num: "4", img: "/assets/img/step-review.png",   title: "Get Reviewed",       desc: "We review your application; result is shown directly in the app." },
  { num: "5", img: "/assets/img/step-disburse.png", title: "Receive Funds",      desc: "Once approved, the loan amount is disbursed to your bank account." },
];

const STAGGER = 220;

export function StepsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let fired = false;
    const cards = grid.querySelectorAll<HTMLElement>(".step-card");

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired) {
          fired = true;
          if (trackRef.current) {
            requestAnimationFrame(() => {
              if (trackRef.current) trackRef.current.style.width = "100%";
            });
          }
          cards.forEach((card, i) => {
            setTimeout(() => card.classList.add("step-in"), i * STAGGER);
          });
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -80px 0px" }
    );
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-[100px]" style={{ background: "var(--c-bg-alt)" }}>
      <div className="max-w-[var(--max-w)] mx-auto px-5">

        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="block text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              Simple Process
            </span>
            <h2
              className="font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18]"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2.125rem)", fontFamily: "var(--font-plus-jakarta)" }}
            >
              How to Use PocketRupee
            </h2>
            <p className="text-[1rem] text-pr-muted font-semibold leading-[1.78] max-w-[560px] mx-auto">
              Complete your application on your phone in a few simple steps.
            </p>
          </div>
        </Reveal>

        {/* Progress track */}
        <div className="steps-track">
          <div className="steps-track-fill" ref={trackRef} />
        </div>

        {/* Step cards grid */}
        <div
          ref={gridRef}
          className="grid gap-5"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}
        >
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="step-card bg-white rounded-[var(--r-md)] border border-[var(--c-border)] p-7 text-center"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div
                className="step-num inline-flex items-center justify-center w-9 h-9 rounded-full text-white font-extrabold text-[0.9375rem] mx-auto mb-4"
                style={{
                  background: "linear-gradient(135deg, var(--c-primary), var(--c-secondary))",
                  fontFamily: "var(--font-plus-jakarta)",
                }}
              >
                {step.num}
              </div>
              <Image
                src={step.img}
                alt={step.title}
                width={200}
                height={150}
                className="step-img w-full rounded-[var(--r-sm)] mb-4"
                style={{ boxShadow: "0 4px 16px rgba(12,31,63,0.08)" }}
              />
              <h3 className="step-title font-bold text-[0.9375rem] text-pr-text mb-2" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
                {step.title}
              </h3>
              <p className="step-desc text-[0.85rem] text-pr-muted leading-[1.6]">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Reveal>
            <a
              href={GOOGLE_PLAY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-white font-bold text-[0.9375rem] no-underline transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-[0_8px_32px_rgba(26,94,196,0.5)]"
              style={{
                padding: "16px 36px",
                borderRadius: "var(--r-md)",
                background: "linear-gradient(135deg, var(--c-secondary) 0%, var(--c-primary) 100%)",
                boxShadow: "0 4px 20px rgba(26,94,196,0.35)",
                fontFamily: "var(--font-plus-jakarta)",
              }}
            >
              <PlayIcon />
              Download on Google Play
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" stroke="none" className="shrink-0">
      <path d="M3.18 23.76c.32.18.67.24 1.03.18l12.37-7.14-2.72-2.72-10.68 9.68zm-1.06-20.3C2.05 3.6 2 3.78 2 4v16c0 .22.05.4.12.56l.06.06L10.6 12 2.18 3.4l-.06.06zM20.72 10.2l-2.2-1.27-3.08 3.08 3.08 3.08 2.22-1.28C21.54 13.33 22 12.73 22 12s-.46-1.33-1.28-1.8zM4.21.06c-.36-.06-.71 0-1.03.18l10.68 9.7 2.72-2.72L4.21.06z" />
    </svg>
  );
}
