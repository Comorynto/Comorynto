import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://comorynto.vercel.app"),

  title: {
    default: "Comorynto | Premium Web Development & AI Solutions",
    template: "%s | Comorynto",
  },

  description:
    "Comorynto builds premium websites, AI-powered business solutions, and modern digital experiences designed to help businesses grow.",

  keywords: [
    "Comorynto",
    "Web Development",
    "AI Solutions",
    "Website Design",
    "Next.js",
    "Business Website",
    "Software Development",
    "Modern Web Design",
    "UI UX",
    "Artificial Intelligence",
  ],

  authors: [
    {
      name: "Comorynto",
      url: "https://comorynto.vercel.app",
    },
  ],

  creator: "Comorynto",
  publisher: "Comorynto",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://comorynto.vercel.app",
  },

  verification: {
    google: "KQJ3ZElhyLExKw05d3Q-i01VA6RPNMAFTb-A7N_jNX0",
  },

  openGraph: {
    title: "Comorynto | Premium Web Development & AI Solutions",
    description:
      "We build premium websites, AI-powered business solutions, and modern digital experiences.",
    url: "https://comorynto.vercel.app",
    siteName: "Comorynto",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Comorynto",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Comorynto | Premium Web Development & AI Solutions",
    description:
      "Premium websites and AI-powered digital solutions built for modern businesses.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}