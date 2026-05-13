"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/shared";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { PlayIcon } from "@/components/icons";
import { StepCard } from "./step-card";
import { GOOGLE_PLAY } from "@/lib/constants";


const STEPS = [
  { num: "1", img: "/assets/img/step-download.png", title: "Download the App",  desc: "Install the PocketRupee App on your Android device from Google Play." },
  { num: "2", img: "/assets/img/step-register.png", title: "Register",           desc: "Create an account using your mobile number — quick and easy." },
  { num: "3", img: "/assets/img/step-kyc.png",      title: "Submit KYC",         desc: "Provide identity proof, address proof, PAN card, and more." },
  { num: "4", img: "/assets/img/step-review.png",   title: "Get Reviewed",       desc: "We review your application; result is shown directly in the app." },
  { num: "5", img: "/assets/img/step-disburse.png", title: "Receive Funds",      desc: "Once approved, the loan amount is disbursed to your bank account." },
];

export function StepsSection() {
  const gridRef  = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let fired = false;
    const cards = grid.querySelectorAll<HTMLElement>(".step-card");
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        if (trackRef.current) requestAnimationFrame(() => { if (trackRef.current) trackRef.current.style.width = "100%"; });
        cards.forEach((card, i) => setTimeout(() => card.classList.add("step-in"), i * 220));
        io.disconnect();
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -80px 0px" });
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-[100px] bg-pr-bg-alt">
      <div className="max-w-[var(--max-w)] mx-auto px-5">

        <Reveal>
          <div className="text-center mb-16">
            <span className="block text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3 [font-family:var(--font-plus-jakarta)]">Simple Process</span>
            <h2 className="font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18] text-[clamp(1.5rem,4vw,2.125rem)] [font-family:var(--font-plus-jakarta)]">How to Use PocketRupee</h2>
            <p className="text-[1rem] text-pr-muted leading-[1.78] max-w-[560px] mx-auto">Complete your application on your phone in a few simple steps.</p>
          </div>
        </Reveal>

        {/* Progress track — desktop only */}
        <div className="hidden [@media(min-width:900px)]:block h-[3px] bg-[rgba(26,94,196,0.1)] rounded-full mb-9 overflow-hidden">
          <div
            ref={trackRef}
            className="h-full w-0 rounded-full bg-[linear-gradient(to_right,var(--c-secondary),var(--c-accent))] [transition:width_2.8s_cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>

        {/* Cards */}
        <div ref={gridRef} className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
          {STEPS.map((step) => (
            <StepCard key={step.num} {...step} />
          ))}
        </div>

        {/* Download CTA */}
        <div className="text-center mt-12">
          <Reveal>
            <a href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "indigo", size: "lg" }))} data-ripple>
              <PlayIcon /> Download on Google Play
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
