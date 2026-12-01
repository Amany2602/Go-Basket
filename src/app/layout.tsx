import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/config/business";
import { BasketProvider } from "@/context/BasketContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BasketDrawer } from "@/components/cart/BasketDrawer";
import { MobileBasketBar } from "@/components/cart/MobileBasketBar";
import { ToastContainer } from "@/components/ui/ToastContainer";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const playfairDisplay = localFont({
  src: "./fonts/playfair-display-700.woff2",
  weight: "700",
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_CONFIG.brandName} | Groceries, Liquor, Bakery & Food in Janakpur`,
    template: `%s | ${BUSINESS_CONFIG.brandName} Janakpur`,
  },
  description: BUSINESS_CONFIG.shortDescription,
  openGraph: {
    title: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.tagline}`,
    description: BUSINESS_CONFIG.shortDescription,
    locale: "en_US",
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
      className={`${plusJakarta.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#151515]">
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#087A58] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <BasketProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
          <Footer />
          <BasketDrawer />
          <MobileBasketBar />
          <ToastContainer />
        </BasketProvider>
      </body>
    </html>
  );
}
