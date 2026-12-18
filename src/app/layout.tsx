import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import StickyMobileBar from "@/components/StickyMobileBar";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { BUSINESS_NAP_NAME } from "@/lib/business";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4f5e2d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.estimescafe.com"),
  other: {
    "business-profile-verification": "lvG3kQ-oJemklKwZyKiJKrOw_6mgw18iXVYZMk_x7NI",
  },
  title: "Estime's Café - Breakfast, Brunch & Lunch | Colonia, NJ",
  description:
    "Enjoy breakfast, weekend brunch, and lunch in Colonia, Woodbridge Township, NJ. Discover Chef Duke's comfort food with Haitian and Caribbean flavors.",
  keywords: [
    "breakfast near me",
    "best brunch near me",
    "lunch near me",
    "lunch spots near me",
    "best lunch in Colonia NJ",
    "breakfast Colonia NJ",
    "brunch Colonia NJ",
    "Haitian restaurant NJ",
    "lemon ricotta pancakes",
    "brioche french toast",
    "shrimp and grits NJ",
    "catering breakfast near me",
    "corporate lunch catering NJ",
    "Estime's Cafe"
  ],
  authors: [{ name: "Chef Duke Estime" }, { name: BUSINESS_NAP_NAME }],
  creator: BUSINESS_NAP_NAME,
  publisher: BUSINESS_NAP_NAME,
  formatDetection: {
    telephone: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.estimescafe.com/",
    siteName: BUSINESS_NAP_NAME,
    title: "Estime's Café: Breakfast, Brunch & Lunch in Colonia, NJ",
    description:
      "Handcrafted breakfast, weekend brunch, and fresh lunch featuring American comfort food with Caribbean fusion. Visit us at 238 Inman Ave, Colonia, NJ.",
    images: [
      {
        url: "/assets/estimes-cafe-breakfast-brunch-colonia-nj.jpg",
        width: 1200,
        height: 630,
        alt: "Estime's Café - Fresh Gourmet Breakfast, Brunch & Lunch in Colonia, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Estime's Café: Breakfast, Brunch & Lunch in Colonia, NJ",
    description:
      "Handcrafted breakfast, weekend brunch, and fresh lunch with Caribbean fusion in Colonia, NJ.",
    images: ["/assets/estimes-cafe-breakfast-brunch-colonia-nj.jpg"],
  },
  alternates: {
    canonical: "https://www.estimescafe.com/",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <Script id="google-analytics" strategy="afterInteractive">
        {`if (typeof window !== 'undefined' && !navigator.webdriver) {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-WZTNVR2FKQ');

  var s = document.createElement('script');
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-WZTNVR2FKQ';
  s.async = true;
  document.head.appendChild(s);
}`}
      </Script>
      <body className="font-sans antialiased bg-brand-paper text-brand-text flex flex-col min-h-screen">
        <JsonLd />
        <AnalyticsEvents />
        {children}
        <StickyMobileBar />
      </body>
    </html>
  );
}
