import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Comorynto",
  description: "Premium Web Development & AI Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}