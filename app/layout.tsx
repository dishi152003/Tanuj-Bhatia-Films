import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Caveat, Playfair_Display, Style_Script } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const markerFont = Caveat({
  variable: "--font-marker",
  weight: ["500", "600"],
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display-serif",
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  subsets: ["latin"],
});

const styleScript = Style_Script({
  variable: "--font-display-script",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://tanujbhatiafilms.com"
  ),
  title: "Tanuj Bhatia Films",
  description:
    "National Award-winning film production house — documentaries, commercials, OTT series and short films from Tanuj Bhatia Films, based in Mumbai and Delhi.",
  openGraph: {
    type: "website",
    siteName: "Tanuj Bhatia Films",
    title: "Tanuj Bhatia Films — Stories With a Pulse",
    description:
      "Full-spectrum film production house founded in 2020. Documentaries, commercials, OTT series & short films across Netflix, Prime Video, Zee5, JioHotstar & DocuBay.",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Tanuj Bhatia Films — 75 Years of NDA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanuj Bhatia Films — Stories With a Pulse",
    description:
      "National Award-winning production house crafting documentaries, commercials, OTT series & short films.",
    images: ["/images/og-cover.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${markerFont.variable} ${playfair.variable} ${styleScript.variable} scroll-smooth antialiased`}
    >
      <body className="bg-[#0b0b0a] text-[#f3efe6] font-sans overflow-x-clip selection:bg-[#eb2f59] selection:text-[#f3efe6]">
        {children}
      </body>
    </html>
  );
}
