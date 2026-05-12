import Link from "next/link";
import { Badge } from "./badge";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  currentPage: string;
}

export function PageHero({ badge, title, subtitle, currentPage }: PageHeroProps) {
  return (
    <section
      style={{
        padding: "80px 0 100px",
        background: "linear-gradient(135deg, var(--c-primary) 0%, var(--c-primary-light) 55%, var(--c-primary) 100%)",
        position: "relative",
        overflow: "hidden",
        paddingTop: "calc(var(--nav-h) + 80px)",
      }}
    >
      {/* Orbs */}
      <div
        style={{
          position: "absolute",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,94,196,0.35) 0%, transparent 70%)",
          filter: "blur(60px)",
          top: "-100px",
          right: "-80px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "240px",
          height: "240px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)",
          filter: "blur(40px)",
          bottom: "-60px",
          left: "10%",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
        {/* Breadcrumb */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.8125rem",
            color: "rgba(255,255,255,0.45)",
            marginBottom: "20px",
          }}
        >
          <Link href="/" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
            Home
          </Link>
          <span>/</span>
          <span style={{ color: "rgba(255,255,255,0.7)" }}>{currentPage}</span>
        </div>

        {badge && (
          <div style={{ marginBottom: "20px" }}>
            <Badge variant="amber">{badge}</Badge>
          </div>
        )}

        <h1
          style={{
            fontFamily: "var(--font-plus-jakarta)",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 800,
            color: "#fff",
            marginBottom: "16px",
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            style={{
              fontSize: "1.0625rem",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.75,
              maxWidth: "540px",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
