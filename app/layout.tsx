import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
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
  title: "Syed Samad - Software Engineer & Product Builder",
  description:
    "Portfolio of Syed Samad, Computer Science engineering student and software/product developer building practical digital products and scalable systems.",
  keywords: [
    "Syed Samad",
    "Software Engineer",
    "Product Builder",
    "Full-Stack Developer",
    "Manipal University Jaipur",
    "Next.js",
    "TypeScript",
    "Android",
  ],
  authors: [{ name: "Syed Samad" }],
  openGraph: {
    title: "Syed Samad - Software Engineer & Product Builder",
    description:
      "Turning complex problems into practical digital products.",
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
