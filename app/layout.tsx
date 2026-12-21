import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { JsonLd } from "@/components/JsonLd";
import { profileData } from "@/data/portfolioData";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://deepanshu.kainthola.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Deepanshu Kainthola — Integrated Marketing & Brand Growth Professional",
    template: "%s | Deepanshu Kainthola",
  },
  description:
    "Portfolio of Deepanshu Kainthola — Integrated Marketing & Brand Growth Professional combining marketing strategy, brand building, digital growth, content, SEO, employer branding, and creative execution across 12+ brands.",
  keywords: [
    "Deepanshu Kainthola",
    "Integrated Marketing & Brand Growth Professional",
    "Marketing Manager",
    "Senior Marketing Manager",
    "Marketing Strategy",
    "Brand Strategy",
    "SEO and Content Strategy",
    "Employer Branding",
    "Corporate Communications",
    "Delhi NCR Marketing Manager",
  ],
  authors: [{ name: "Deepanshu Kainthola", url: "https://deepanshu.kainthola.com" }],
  creator: "Deepanshu Kainthola",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/icon.svg" },
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "googlec6d7dafcfad6aaf7",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://deepanshu.kainthola.com",
    title: "Deepanshu Kainthola — Integrated Marketing & Brand Growth Professional",
    description:
      "Integrated Marketing & Brand Growth Professional combining marketing strategy, brand building, digital growth, content, SEO, and creative execution across 12+ brands.",
    siteName: "Deepanshu Kainthola",
    images: [
      {
        url: "/images/deepanshu.webp",
        width: 1200,
        height: 630,
        alt: "Deepanshu Kainthola — Integrated Marketing & Brand Growth Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepanshu Kainthola — Integrated Marketing & Brand Growth Professional",
    description: "Marketing strategy, brand building, digital growth, content, SEO, and creative execution across 12+ brands.",
    images: ["/images/deepanshu.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://deepanshu.kainthola.com/#website",
    name: "Deepanshu Kainthola",
    alternateName: [
      "Deepanshu Kainthola Portfolio",
      "deepanshu.kainthola.com"
    ],
    url: "https://deepanshu.kainthola.com",
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Google Analytics 4 (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-LHK197EM8S"
        />
        <Script
          id="google-analytics-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-LHK197EM8S', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className={`${montserrat.variable} ${poppins.variable} antialiased min-h-screen flex flex-col bg-[#F3F4F6] dark:bg-[#16181C] text-[#374151] dark:text-[#C4CFDE] transition-colors duration-300`}>
        <JsonLd data={websiteSchema} />
        <AnalyticsTracker />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
