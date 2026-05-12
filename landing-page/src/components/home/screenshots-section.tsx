import Image from "next/image";
import { Reveal } from "@/components/shared";

const SCREENSHOTS = [
  { src: "/assets/img/gp-1.png", label: "Home" },
  { src: "/assets/img/gp-2.png", label: "Apply" },
  { src: "/assets/img/gp-3.png", label: "KYC" },
  { src: "/assets/img/gp-4.png", label: "Approval" },
  { src: "/assets/img/gp-5.png", label: "Repayment" },
  { src: "/assets/img/gp-6.png", label: "Dashboard" },
  { src: "/assets/img/gp-7.png", label: "Overview" },
];

export function ScreenshotsSection() {
  return (
    <section className="py-[100px] pb-20 overflow-hidden" style={{ background: "var(--c-bg-white)" }}>
      <div className="max-w-[var(--max-w)] mx-auto px-5 mb-14">
        <Reveal>
          <div className="text-center">
            <span
              className="block text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase text-pr-secondary mb-3"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              In-App Experience
            </span>
            <h2
              className="font-extrabold text-pr-text mb-4 tracking-[-0.02em] leading-[1.18]"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2.125rem)", fontFamily: "var(--font-plus-jakarta)" }}
            >
              See PocketRupee in Action
            </h2>
            <p className="text-[1rem] text-pr-muted font-semibold leading-[1.78] max-w-[560px] mx-auto">
              A clean, guided flow — from login to loan disbursement in minutes.
            </p>
          </div>
        </Reveal>
      </div>

      <div
        className="overflow-hidden py-6 pb-8"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div
          className="flex gap-7"
          style={{ width: "max-content", animation: "marquee-scroll 28s linear infinite", willChange: "transform" }}
        >
          {[...SCREENSHOTS, ...SCREENSHOTS].map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-4 shrink-0"
              aria-hidden={i >= SCREENSHOTS.length ? "true" : undefined}
            >
              <Image
                src={item.src}
                alt={`PocketRupee – ${item.label}`}
                width={200}
                height={356}
                className="rounded-3xl border-[6px] border-white outline outline-1 outline-[rgba(12,31,63,0.08)] transition-[transform,box-shadow] hover:-translate-y-2 hover:scale-[1.03]"
                style={{
                  width: 200,
                  height: 356,
                  objectFit: "cover",
                  objectPosition: "top",
                  boxShadow: "0 20px 60px rgba(12,31,63,0.18)",
                  display: "block",
                }}
              />
              <span className="text-[0.8rem] font-bold tracking-[0.06em] uppercase text-pr-muted">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
