"use client";

import { useEffect } from "react";

export function RippleEffect() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const btn = (e.target as Element).closest("[data-ripple]");
      if (!btn) return;
      const bnd = btn.getBoundingClientRect();
      const d = Math.max(bnd.width, bnd.height);
      const span = document.createElement("span");
      span.style.cssText = [
        "position:absolute",
        "border-radius:50%",
        "transform:scale(0)",
        "animation:ripple 0.55s linear",
        "background:rgba(255,255,255,0.28)",
        `width:${d}px`,
        `height:${d}px`,
        `left:${e.clientX - bnd.left - d / 2}px`,
        `top:${e.clientY - bnd.top - d / 2}px`,
        "pointer-events:none",
      ].join(";");
      btn.appendChild(span);
      setTimeout(() => span.remove(), 600);
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
