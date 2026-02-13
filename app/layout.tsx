import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AnalyticsProvider } from "@/contexts/AnalyticsContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EthicalBanner from "@/components/layout/EthicalBanner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chilli — AI Crisis Signal Detection Demo",
  description:
    "Portfolio demonstration of AI-powered crisis detection with helpline referral for Trust & Safety workflows.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <AnalyticsProvider>
          <Header />
          <EthicalBanner />
          <main className="flex-1">{children}</main>
          <Footer />
        </AnalyticsProvider>
      </body>
    </html>
  );
}
