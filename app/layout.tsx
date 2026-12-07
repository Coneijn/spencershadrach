import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const siteUrl = "https://spencershadrach.com";
const description =
  "Spencer Shadrach — founder, tech, investor, and real estate in Memphis, TN.";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-sans",
});

const cond = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-cond",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Spencer Shadrach",
  description,
  openGraph: {
    title: "Spencer Shadrach",
    description,
    url: siteUrl,
    siteName: "Spencer Shadrach",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Spencer Shadrach — founder, tech, investor, and real estate in Memphis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spencer Shadrach",
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${cond.variable}`}>
      <body>{children}</body>
    </html>
  );
}
