import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from './../Components/Navbar/Navbar';
import Footer from './../Components/Footer/Footer';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mid Night Saidpure | Your Local Service Hub",
  description: "All-in-one local service app for Saidpure residents. Access local news, transport schedules, property listings, job opportunities, emergency services, and more.",
  keywords: "Saidpure, local services, bus schedule, train schedule, property rental, jobs, emergency services, blood donation, local news",
  authors: [{ name: "Mid Night Saidpure" }],
  openGraph: {
    title: "Mid Night Saidpure | Your Local Service Hub",
    description: "Complete digital solution connecting the Saidpure community",
    type: "website",
    locale: "en_US",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased min-h-screen flex flex-col `}
      >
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
