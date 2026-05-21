import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar, Footer, CookieBanner, BackToTop, RippleEffect } from "@/components/shared";
import { BASE_URL } from "@/lib/constants";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "PocketRupee – Fast Loan | Safe Online Personal Loans in India",
  description:
    "PocketRupee is a digital lending application offering short-term personal loans with tenures from 15 to 180 days. Powered by Allen Housing & Finance Limited (RBI-registered NBFC).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col [font-family:var(--font-plus-jakarta,system-ui,sans-serif)]"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <BackToTop />
        <RippleEffect />
      </body>
    </html>
  );
}
