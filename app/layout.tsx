import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { SCHOOL_CONFIG } from "@/config/school";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SCHOOL_CONFIG.domain}`),
  title: {
    default: `${SCHOOL_CONFIG.name} | Quality Education from Nursery to Class VI`,
    template: `%s | ${SCHOOL_CONFIG.name}`,
  },
  description:
    "Apex Public Central School offers quality foundational education from Nursery to Class VI with experienced educators, modern teaching methods, and a nurturing learning environment.",
  keywords: [
    "Apex Public Central School",
    "school admissions",
    "nursery to class 6",
    "quality education",
    "foundational learning",
    "early childhood education",
    "primary education",
  ],
  authors: [{ name: SCHOOL_CONFIG.name }],
  creator: "ergonomix",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `https://${SCHOOL_CONFIG.domain}`,
    title: SCHOOL_CONFIG.name,
    description:
      "Quality foundational education from Nursery to Class VI with experienced educators and modern teaching methods.",
    siteName: SCHOOL_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SCHOOL_CONFIG.name,
    description:
      "Quality foundational education from Nursery to Class VI",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
