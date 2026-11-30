import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://spencershadrach.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Spencer Shadrach",
  description: "Spencer Shadrach — Memphis Real Estate Investor",
  openGraph: {
    title: "Spencer Shadrach",
    description: "Memphis real estate investor. 10+ years. 400+ homes.",
    url: siteUrl,
    images: [
      {
        url: "/og-image.png",
        width: 500,
        height: 500,
        alt: "Spencer Buys Houses",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="bg-[#141414]">
      <body className="flex min-h-screen flex-col items-center bg-[#141414] px-5 py-10 text-white sm:py-16">
        {children}
      </body>
    </html>
  );
}
