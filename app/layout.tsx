import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://greenbank.saiff.cyou";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GreenBank — Credit cards built around you",
  description:
    "GreenBank is a modern credit card experience: instant approval, real-time controls, cashback on everyday spending and a card you can design yourself.",
  keywords: ["credit card", "fintech", "banking", "cashback", "personalised card", "GreenBank"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "GreenBank",
    url: siteUrl,
    title: "GreenBank — Credit cards built around you",
    description:
      "Instant approval, real-time card controls and cashback that adds up. Design a card that looks like you.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "GreenBank credit cards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GreenBank — Credit cards built around you",
    description:
      "Instant approval, real-time card controls and cashback that adds up. Design a card that looks like you.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0F0C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
