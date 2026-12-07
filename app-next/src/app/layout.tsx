import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071c36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://maenterprises.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "MA Enterprises | Best Plumber & Civil Pipeline Contractor in Noida, Greater Noida & Ghaziabad",
    template: "%s | MA Enterprises",
  },
  description:
    "Trusted plumbing & civil pipeline contractor in Noida, Greater Noida (Begampur), Ghaziabad (Masuri) & Delhi NCR. 48 plumbing services, sewer lines, RCC/brick chambers & 2026 rate list. Call 8800984286.",
  keywords: [
    "plumber in Noida",
    "plumber in Greater Noida",
    "plumber in Ghaziabad",
    "plumber in Masuri",
    "plumber in Begampur Greater Noida",
    "plumbing contractor Delhi NCR",
    "sewer line contractor Greater Noida",
    "RCC inspection chamber contractor",
    "brick chamber construction Noida",
    "CPVC concealed plumbing Noida",
    "bathroom fitting services Ghaziabad",
    "plumbing rate list 2026",
  ],
  authors: [{ name: "MA Enterprises" }],
  creator: "MA Enterprises",
  publisher: "MA Enterprises",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://maenterprises.vercel.app",
    siteName: "MA Enterprises",
    title: "MA Enterprises | Plumbing, Sewer & Civil Pipeline Contractor in Delhi NCR",
    description:
      "Certified plumbing engineering, CPVC water supply, bathroom & toilet fittings, sewer lines, and RCC/brick chambers across Noida, Greater Noida, Ghaziabad & Delhi NCR.",
    images: [
      {
        url: "/assets/hero-plumbing-sanitary-hd.png",
        width: 1920,
        height: 1080,
        alt: "MA Enterprises Plumbing & Sanitary Ware Services in Delhi NCR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MA Enterprises | Plumber & Civil Pipeline Contractor Delhi NCR",
    description:
      "48 Plumbing & Civil services with standardized 2026 rates across Noida, Greater Noida, Ghaziabad & Delhi NCR.",
    images: ["/assets/hero-plumbing-sanitary-hd.png"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
