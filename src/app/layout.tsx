import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/core/SmoothScrollProvider";
import { GrainOverlay } from "@/components/core/GrainOverlay";
import { StickyNavbar } from "@/components/core/StickyNavbar";
import { PreloaderProvider } from "@/components/core/Preloader";
import { PageTransition } from "@/components/core/PageTransition";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Studio Strand — Quiet Luxury Interior Architecture",
    template: "%s | Studio Strand",
  },
  description:
    "Studio Strand is a Zurich & Milan interior architecture practice crafting serene residential, hospitality, and spatial works rooted in stone, smoked oak, and daylight.",
  keywords: [
    "Studio Strand",
    "interior architecture",
    "quiet luxury interiors",
    "minimalist architecture studio",
    "Zurich interior architect",
    "Milan interior design",
  ],
  openGraph: {
    title: "Studio Strand — Quiet Luxury Interior Architecture",
    description:
      "Serene private residences, ateliers, and bespoke furnishings crafted in travertine, smoked oak, and natural daylight.",
    type: "website",
    locale: "en_US",
    siteName: "Studio Strand",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
        width: 1600,
        height: 1067,
        alt: "Studio Strand sunlit minimalist living space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Strand — Quiet Luxury Interior Architecture",
    description:
      "Interior architecture studio crafting quiet, permanent sanctuaries across Europe and Japan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-[#F5F1EA] text-[#1A1A1A] antialiased">
        <SmoothScrollProvider>
          <PreloaderProvider>
            <GrainOverlay />
            <StickyNavbar />
            <PageTransition>{children}</PageTransition>
          </PreloaderProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
