"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={cn(
        "fixed bottom-7 right-7 w-11 h-11 rounded-full border-0 cursor-pointer flex items-center justify-center text-white z-[900]",
        "bg-[linear-gradient(135deg,var(--c-secondary),var(--c-primary))]",
        "shadow-[0_4px_20px_rgba(26,94,196,0.38)]",
        "[transition:opacity_0.3s_ease,transform_0.3s_cubic-bezier(0.34,1.4,0.64,1),box-shadow_0.25s_ease]",
        "opacity-0 translate-y-4 scale-[0.85] pointer-events-none",
        "hover:shadow-[0_8px_28px_rgba(26,94,196,0.5)] hover:-translate-y-[3px] hover:scale-[1.08]",
        "active:translate-y-0 active:scale-[0.95]",
        visible && "opacity-100 translate-y-0 scale-100 pointer-events-auto"
      )}
    >
      <ChevronUp size={20} strokeWidth={2.5} />
    </button>
  );
}
