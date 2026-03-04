import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Statwiz — Sports betting intelligence for casual bettors",
  description:
    "Statwiz gives everyday bettors trustworthy props, context, and Alfred-powered insights across PrizePicks, DraftKings, FanDuel, and beyond.",
  metadataBase: new URL("https://statwiz-demo.fly.dev"),
  openGraph: {
    title: "Statwiz",
    description:
      "Purple-forward sports betting intel with Alfred’s guidance, multi-book comparisons, and bettor-friendly explanations.",
    url: "https://statwiz-demo.fly.dev",
    siteName: "Statwiz",
    images: [{ url: "/og.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Statwiz",
    description:
      "Affordable insights, fast search, slip evaluator, and Alfred concierge for casual bettors.",
    images: ["/og.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
