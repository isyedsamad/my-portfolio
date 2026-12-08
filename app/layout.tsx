import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Syed Samad | Software Engineer - Portfolio",
  description:
    "Portfolio of Syed Samad Yaqoob, Computer Science undergraduate at Manipal University Jaipur and full-stack & Android developer behind Manipal Exam Portal, Appitor, Vidify, and Sanket.",
  keywords: [
    "Syed Samad",
    "Syed Samad Yaqoob",
    "MUJ Samad",
    "MUJ Syed Samad",
    "Manipal Syed Samad",
    "Manipal Exam Portal",
    "Exam Portal MUJ",
    "MUJ Exam Portal",
    "MUJ Exams CSE",
    "Appitor",
    "Appitor School ERP",
    "Vidify",
    "Vidify Video Player",
    "Sanket",
    "Sanket Offline SOS",
    "Software Engineer",
    "Product Builder",
    "Full-Stack Developer",
    "Android Developer",
    "Manipal University Jaipur",
    "Next.js",
    "TypeScript",
    "Kotlin",
  ],
  authors: [{ name: "Syed Samad Yaqoob" }],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "GAvTcHLhy4_zGwAVAQZlvrRXfCzlc3vnaAzr3vWpkKA",
  },
  openGraph: {
    title: "Syed Samad | Software Engineer - Portfolio",
    description:
      "Portfolio of Syed Samad Yaqoob - full-stack web platforms and Android applications.",
    url: "/",
    siteName: "Syed Samad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
