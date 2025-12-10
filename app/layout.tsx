import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from './../Components/Navbar/Navbar';
import Footer from './../Components/Footer/Footer';
import DataPrefetcher from './../Components/DataPrefetcher/DataPrefetcher';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "সৈয়দপুর | আপনার স্থানীয় সেবা কেন্দ্র",
  description: "সৈয়দপুরবাসীর জন্য সম্পূর্ণ ডিজিটাল সমাধান। স্থানীয় খবর, পরিবহন সময়সূচী, সম্পত্তি ভাড়া, চাকরি, জরুরি সেবা এবং আরও অনেক কিছু এক জায়গায়।",
  keywords: "সৈয়দপুর, Saidpure, স্থানীয় সেবা, বাস সময়সূচী, ট্রেন সময়সূচী, সম্পত্তি ভাড়া, চাকরি, জরুরি সেবা, রক্তদান, স্থানীয় খবর, local services",
  authors: [{ name: "Mid Night Saidpure" }],
  manifest: "/manifest.json",
  openGraph: {
    title: "মিড নাইট সৈয়দপুর | আপনার স্থানীয় সেবা কেন্দ্র",
    description: "সৈয়দপুর কমিউনিটিকে সংযুক্ত করার সম্পূর্ণ ডিজিটাল সমাধান",
    type: "website",
    locale: "bn_BD",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const themeColor = [
  { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth">
      <body
        className={`${inter.variable} ${hindSiliguri.variable} antialiased min-h-screen flex flex-col`}
        style={{ fontFamily: 'var(--font-hind-siliguri), var(--font-inter), sans-serif' }}
      >
        <DataPrefetcher />
        <Navbar />
        <main className="flex-1 w-full">
          {children}
        </main>
        <div className="container mx-auto">
          <Footer />
        </div>
      </body>
    </html>
  );
}
