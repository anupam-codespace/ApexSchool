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
    default: `${SCHOOL_CONFIG.name} | Nursery to Class VI — Algapur, Hailakandi`,
    template: `%s | ${SCHOOL_CONFIG.name}`,
  },
  description:
    "Apex Public Central School (Run by Sothik Pother Dishari) in Algapur, Hailakandi offers joyful, foundational education from Nursery to Class VI. Admissions open for 2027-2028.",
  keywords: [
    "Apex Public Central School",
    "kids school Algapur",
    "school in Hailakandi",
    "nursery to class 6",
    "Sothik Pother Dishari",
    "school admissions 2027",
    "best primary school Hailakandi",
  ],
  authors: [{ name: SCHOOL_CONFIG.name }],
  creator: "ergonomix",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `https://${SCHOOL_CONFIG.domain}`,
    title: `${SCHOOL_CONFIG.name} — Opening 2027 | Nursery to Class VI`,
    description:
      "Run by Sothik Pother Dishari • Kapnarpar, Algapur, Hailakandi. Admissions Enquiry Open for 2027-2028.",
    siteName: SCHOOL_CONFIG.name,
    images: [
      {
        url: "/images/school-logo.jpg",
        width: 1200,
        height: 630,
        alt: `${SCHOOL_CONFIG.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SCHOOL_CONFIG.name} — Nursery to Class VI`,
    description:
      "Run by Sothik Pother Dishari • Algapur, Hailakandi. Admissions Open for 2027-2028.",
    images: ["/images/school-logo.jpg"],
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
