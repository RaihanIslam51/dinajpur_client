import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from './../Components/Navbar/Navbar';
import Footer from './../Components/Footer/Footer';
import ConditionalFooter from './../Components/Footer/ConditionalFooter';
import FetchPatcher from './../Components/FetchPatcher/FetchPatcher';
import QueryProvider from '@/Components/Providers/QueryProvider';
import DataPrefetcher from './../Components/DataPrefetcher/DataPrefetcher';

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  preload: true,
});

export const metadata: Metadata = {
  title: "দিনাজপুর | আপনার স্থানীয় সেবা কেন্দ্র",
  description: "দিনাজপুরবাসীর জন্য সম্পূর্ণ ডিজিটাল সমাধান। স্থানীয় খবর, পরিবহন সময়সূচী, সম্পত্তি ভাড়া, চাকরি, জরুরি সেবা এবং আরও অনেক কিছু এক জায়গায়।",
  keywords: "দিনাজপুর, Dinajpur, স্থানীয় সেবা, বাস সময়সূচী, ট্রেন সময়সূচী, সম্পত্তি ভাড়া, চাকরি, জরুরি সেবা, রক্তদান, স্থানীয় খবর, local services",
  authors: [{ name: "Dinajpur Smart City" }],
  manifest: "/manifest.json",
  openGraph: {
    title: "দিনাজপুর | আপনার স্থানীয় সেবা কেন্দ্র",
    description: "দিনাজপুর কমিউনিটিকে সংযুক্ত করার সম্পূর্ণ ডিজিটাল সমাধান",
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
    <html lang="bn" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Preload critical resources */}
        <link rel="preload" href="/logo1.png" as="image" />
        <link rel="preload" href="/doctor/physician.png" as="image" />
        <link rel="preload" href="/mistri/electrician.png" as="image" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.maateen.me/solaiman-lipi/font.css" />
      </head>
      <body
        className={`${hindSiliguri.variable} antialiased min-h-screen flex flex-col`}
        style={{ fontFamily: "'SolaimanLipi', var(--font-hind-siliguri), 'Hind Siliguri', sans-serif" }}
        suppressHydrationWarning
      >
        <QueryProvider>
          <FetchPatcher />
          <DataPrefetcher />
          <Navbar />
          <main className="flex-1 w-full">
            {children}
          </main>
          <ConditionalFooter />
        </QueryProvider>
      </body>
    </html>
  );
}
