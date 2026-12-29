import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18N } from "./i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: I18N.en.meta.title,
  description: I18N.en.meta.desc,
  openGraph: {
    title: I18N.en.meta.title,
    description: I18N.en.meta.ogDesc,
    url: "https://dpformance.com",
    images: ["https://dpformance.com/logo-dpformance-transparent.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: I18N.en.meta.title,
    description: I18N.en.meta.twitterDesc,
    images: ["https://dpformance.com/logo-dpformance-transparent.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
