import type { Metadata, Viewport } from "next";
import {
  El_Messiri,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
} from "next/font/google";
import { ScrollToTop } from "./components/scroll-to-top";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "../lib/site";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const display = El_Messiri({
  subsets: ["arabic", "latin"],
  weight: ["600", "700"],
  variable: "--font-el-messiri",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Mazen Abdelgfar | مازن عبد الغفار — Software & AI Automation",
    template: "%s | Mazen Abdelgfar",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Mazen Abdelgfar", url: SITE_URL }],
  creator: "Mazen Abdelgfar",
  publisher: SITE_NAME,
  keywords: [...SITE_KEYWORDS],
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Mazen Abdelgfar | مازن عبد الغفار — Software & AI Automation",
    description: SITE_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/images/mazen-abdelgafar.jpg",
        width: 896,
        height: 1120,
        alt: "مازن عبد الغفار",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mazen Abdelgfar | مازن عبد الغفار — Software & AI Automation",
    description: SITE_DESCRIPTION,
    images: ["/images/mazen-abdelgafar.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${arabic.variable} ${display.variable} ${mono.variable} font-sans`}
    >
      <body className="font-sans">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
