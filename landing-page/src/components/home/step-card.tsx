"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface StepCardProps {
  num: string;
  img: string;
  title: string;
  desc: string;
}

export function StepCard({ num, img, title, desc }: StepCardProps) {
  return (
    <div
      className={cn(
        // JS marker — IntersectionObserver toggles "step-in" on this element
        "step-card",
        // base
        "bg-white rounded-[var(--r-md)] border border-[var(--c-border)] p-7 text-center shadow-[var(--shadow-card)]",
        // entrance — hidden until step-in
        "opacity-0 [transform:translateY(40px)_scale(0.94)]",
        "[transition:opacity_0.7s_cubic-bezier(0.22,1,0.36,1),transform_0.7s_cubic-bezier(0.22,1,0.36,1),box-shadow_0.25s_ease]",
        // triggered state
        "[&.step-in]:opacity-100 [&.step-in]:[transform:translateY(0)_scale(1)]",
        "[&.step-in:hover]:[transform:translateY(-6px)] [&.step-in:hover]:[box-shadow:var(--shadow-hover)]",
      )}
    >
      {/* Number badge */}
      <div className={cn(
        "inline-flex items-center justify-center w-9 h-9 rounded-full text-white font-extrabold text-[0.9375rem] mx-auto mb-4",
        "bg-[linear-gradient(135deg,var(--c-primary),var(--c-secondary))] [font-family:var(--font-plus-jakarta)]",
        "opacity-0 [transform:scale(0.4)]",
        "[transition:opacity_0.5s_cubic-bezier(0.34,1.56,0.64,1)_0.18s,transform_0.5s_cubic-bezier(0.34,1.56,0.64,1)_0.18s]",
        "[.step-in_&]:opacity-100 [.step-in_&]:[transform:scale(1)]",
      )}>
        {num}
      </div>

      {/* Image */}
      <Image
        src={img}
        alt={title}
        width={200}
        height={150}
        className={cn(
          "w-full rounded-[var(--r-sm)] mb-4 shadow-[0_4px_16px_rgba(12,31,63,0.08)]",
          "opacity-0 [transform:translateY(10px)]",
          "[transition:opacity_0.5s_ease_0.3s,transform_0.5s_ease_0.3s]",
          "[.step-in_&]:opacity-100 [.step-in_&]:[transform:translateY(0)]",
        )}
      />

      {/* Title */}
      <h3 className={cn(
        "font-bold text-[0.9375rem] text-pr-text mb-2 [font-family:var(--font-plus-jakarta)]",
        "opacity-0 [transition:opacity_0.4s_ease_0.44s]",
        "[.step-in_&]:opacity-100",
      )}>
        {title}
      </h3>

      {/* Description */}
      <p className={cn(
        "text-[0.85rem] text-pr-muted leading-[1.6]",
        "opacity-0 [transition:opacity_0.4s_ease_0.52s]",
        "[.step-in_&]:opacity-100",
      )}>
        {desc}
      </p>
    </div>
  );
}
