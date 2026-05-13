"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface StaggerGridProps extends React.HTMLAttributes<HTMLDivElement> {
  cardClass: string;
  stagger?: number;
  threshold?: number;
  rootMargin?: string;
}

export function StaggerGrid({
  children,
  cardClass,
  className,
  stagger = 160,
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px",
  ...rest
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>(`.${cardClass}`);
    let fired = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired) {
          fired = true;
          cards.forEach((card, i) => {
            setTimeout(() => card.classList.add("card-in"), i * stagger);
          });
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(grid);
    return () => io.disconnect();
  }, [cardClass, stagger, threshold, rootMargin]);

  return (
    <div ref={ref} className={cn(className)} {...rest}>
      {children}
    </div>
  );
}
