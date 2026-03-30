import type { Metadata } from "next";
import { mulish, lobster } from "../fonts";
import { ThemeProvider } from "./theme-switcher";
import "./globals.css";

const siteUrl = "https://dinoplayer-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DinoPlayer — Learn Languages with Real Podcasts",
    template: "%s | DinoPlayer",
  },
  description:
    "DinoPlayer turns real podcast audio into structured language lessons. Line-by-line playback, transcripts, furigana, and AI explanations — all from authentic content.",
  keywords: [
    "language learning",
    "podcast",
    "Japanese",
    "listening practice",
    "furigana",
    "AI language tutor",
    "learn Japanese",
    "podcast lessons",
    "line-by-line",
    "language app",
    "study language with podcasts",
  ],
  authors: [{ name: "DinoPlayer" }],
  creator: "DinoPlayer",
  icons: {
    icon: "/favicon.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "DinoPlayer",
    title: "DinoPlayer — Learn Languages with Real Podcasts",
    description:
      "Turn real podcast audio into structured language lessons. Line-by-line playback, transcripts, furigana, and AI explanations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DinoPlayer — Learn languages with real podcasts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DinoPlayer — Learn Languages with Real Podcasts",
    description:
      "Turn real podcast audio into structured language lessons. Line-by-line playback, transcripts, and AI explanations.",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${mulish.variable} ${lobster.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
