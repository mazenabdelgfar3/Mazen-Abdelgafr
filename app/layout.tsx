import type { Metadata, Viewport } from "next";
import {
  El_Messiri,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
} from "next/font/google";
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

const description = "ببني لك مواقع وأنظمة وحلول AI مربوطة بأتمتة.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "مازن عبد الغفار | مواقع وأنظمة وحلول AI",
  description,
  applicationName: "مازن عبد الغفار",
  authors: [{ name: "مازن عبد الغفار" }],
  creator: "مازن عبد الغفار",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "مازن عبد الغفار",
    description,
    type: "profile",
    locale: "ar_EG",
    username: "mazenabdelgafar",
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
    title: "مازن عبد الغفار",
    description,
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
      <body className="font-sans">{children}</body>
    </html>
  );
}
