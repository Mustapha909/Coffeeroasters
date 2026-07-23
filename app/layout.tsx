import type { Metadata } from "next";
import { Barlow, Fraunces } from "next/font/google";

import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-barlow",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Coffeeroasters | Great coffee made simple",
    template: "Coffeeroasters | %s",
  },
  description:
    "Start your mornings with the world’s best coffees. Expertly curated artisan coffees delivered directly to your door, at your schedule.",
  icons: { icon: "/assets/favicon-32x32.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${fraunces.variable}`}>
      <body>
        <SiteHeader />
        <main className="container-site">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
