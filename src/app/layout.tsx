import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const chakra = localFont({ src: "./fonts/chakra-light.ttf", variable: "--font-chakra", weight: "300" });
const inter = localFont({ src: "./fonts/inter-latin.woff2", variable: "--font-inter" });
const geistMono = localFont({ src: "./fonts/geist-mono-latin.woff2", variable: "--font-geist-mono" });
const space = localFont({ src: "./fonts/space-grotesk-latin.woff2", variable: "--font-space" });

const description =
  "Jerome Esteban is a full-stack developer building clean, fast web apps end to end. Explore projects including Tuluyan, a student housing finder in the Philippines.";

export const metadata: Metadata = {
  title: "Jerome Esteban, full-stack developer",
  description,
  metadataBase: new URL("https://estebanjerome.vercel.app"),
  openGraph: {
    title: "Jerome Esteban, full-stack developer",
    description,
    url: "https://estebanjerome.vercel.app",
    type: "website",
    images: [{ url: "/social-card.png", width: 1200, height: 630, alt: "Jerome Esteban, full-stack developer" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/social-card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f9ebd5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${chakra.variable} ${space.variable} ${inter.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
