import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Karel Jeffrey J | Data Analyst & Python Developer",
  description:
    "Portfolio of Karel Jeffrey J — B.Tech Mechatronics Engineering student, Data Analyst, Python Developer, and AI Enthusiast aspiring to join Microsoft.",
  keywords: [
    "Karel Jeffrey J",
    "Data Analyst",
    "Python Developer",
    "Portfolio",
    "Mechatronics Engineer",
    "Power BI",
    "AI Enthusiast",
  ],
  authors: [{ name: "Karel Jeffrey J" }],
  openGraph: {
    title: "Karel Jeffrey J | Portfolio",
    description:
      "Data Analyst, Python Developer, and Mechatronics Engineer building intelligent, data-driven solutions.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karel Jeffrey J | Portfolio",
    description: "Data Analyst, Python Developer, and AI Enthusiast.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
