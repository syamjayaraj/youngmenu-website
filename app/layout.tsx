import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./floyet.css";

// Kept in the repository so a build never depends on reaching Google Fonts.
const bodyFont = localFont({
  src: "./fonts/Geist.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const BASE_URL = "https://youngmenu.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  applicationName: "YoungMenu",
  category: "Restaurant Management Software",

  title: {
    default: "YoungMenu - Food Business Management and Direct Ordering",
    template: "%s | YoungMenu",
  },
  description:
    "YoungMenu connects business management, scheduled orders, custom quotes and customer storefronts for restaurants, cafes and home bakers.",

  keywords: [
    "restaurant management software",
    "digital menu QR code",
    "POS system for restaurants",
    "cafe management app",
    "home baker order management",
    "restaurant customer ordering app",
    "youngmenu manager",
    "youngmenu app",
    "kitchen display system",
    "waiter app",
    "restaurant billing software India",
    "YoungMenu",
  ],

  authors: [{ name: "YoungMenu", url: BASE_URL }],
  creator: "YoungMenu",
  publisher: "YoungMenu",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "YoungMenu",
    title: "YoungMenu - Food Business Management and Direct Ordering",
    description:
      "YoungMenu Manager helps food businesses run operations, while YoungMenu gives customers a smooth digital ordering experience.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YoungMenu restaurant management platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "YoungMenu - Food Business Management and Direct Ordering",
    description:
      "YoungMenu Manager for operations and YoungMenu for customers: one connected ecosystem for modern food businesses.",
    creator: "@youngmenu",
    images: ["/opengraph-image"],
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
    canonical: BASE_URL,
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1512",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The attribute tells Next.js to open each new page at its top at once
    // instead of gliding there; smooth scrolling is for jump links.
    <html
      lang="en-IN"
      className={bodyFont.variable}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
