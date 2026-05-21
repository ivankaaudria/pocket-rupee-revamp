import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

const ROUTES: { path: string; freq: MetadataRoute.Sitemap[0]["changeFrequency"]; priority: number }[] = [
  { path: "",               freq: "weekly",  priority: 1.0 },
  { path: "/products",      freq: "weekly",  priority: 0.9 },
  { path: "/how-to-apply",  freq: "weekly",  priority: 0.8 },
  { path: "/about",         freq: "monthly", priority: 0.7 },
  { path: "/partner",       freq: "monthly", priority: 0.7 },
  { path: "/contact",       freq: "monthly", priority: 0.6 },
  { path: "/compliance",    freq: "monthly", priority: 0.5 },
  { path: "/fair-practice-code", freq: "monthly", priority: 0.4 },
  { path: "/privacy-policy",freq: "monthly", priority: 0.4 },
  { path: "/tnc",           freq: "monthly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map(({ path, freq, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));
}
