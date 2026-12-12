import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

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
  themeColor: "#f2f1ee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
