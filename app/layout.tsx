import type { Metadata } from "next";
import Script from "next/script";
import dynamic from "next/dynamic";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // ← replace with real GA4 ID

const ScrollReveal = dynamic(() => import("@/components/ScrollReveal"), { ssr: false });

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "D. Y. Patil University Kolhapur | NAAC A++ Deemed University",
  description: "D. Y. Patil Education Society (Deemed to be University), Kolhapur — NAAC A++ accredited. Admissions open 2026 for MBBS, Nursing, Pharmacy, Engineering, Management and more.",
  keywords: "DY Patil University Kolhapur, MBBS college Kolhapur, NAAC A++ university Maharashtra, deemed university Kolhapur admissions 2026",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        {/*
          ─── GOOGLE ANALYTICS 4 ───────────────────────────────────────────
          Replace G-XXXXXXXXXX with the real Measurement ID from:
          Google Analytics → Admin → Data Streams → Web stream → Measurement ID
          ──────────────────────────────────────────────────────────────────
        */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <ScrollReveal />
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
