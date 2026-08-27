import type { Metadata } from "next";
import { Urbanist, Inter } from "next/font/google";
import "./globals.css";
import AosProvider from "@/components/AosProvider";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Over 180+ Premium Brands & Used Exotic Cars in Inventory | RideMitra",
  description:
    "Buy best Pre-owned imported cars from Big Boy Toyz & RideMitra. We offer an unrivalled selection of top end used luxury vehicles for sale. Choose from 150+ models of luxury.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${urbanist.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased font-urbanist bg-[#0D0D0D] text-white min-h-screen selection:bg-white selection:text-black">
        <AosProvider>{children}</AosProvider>
      </body>
    </html>
  );
}
