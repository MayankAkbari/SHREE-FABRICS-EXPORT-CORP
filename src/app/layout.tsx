import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadWidgets from "@/components/LeadWidgets";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shreefabricsexport.com"),
  title: "SHREE FABRICS EXPORT CORP | Premier B2B Textile Manufacturer & Wholesale Exporter",
  description: "Global wholesale textile manufacturer and fabric exporter. Delivering premium cotton, linen, rayon, selvedge denim, printed voiles, and technical industrial fabrics to fashion brands across 65+ countries.",
  keywords: [
    "Textile Manufacturer India",
    "Fabric Manufacturer India",
    "Wholesale Fabric Supplier",
    "Textile Exporter India",
    "Fabric Export Company",
    "Premium Fabric Manufacturer",
    "Bulk Fabric Supplier",
    "Textile Manufacturing Company",
    "Cotton Fabric Exporter",
    "Fashion Fabric Supplier",
    "Wholesale Textile Manufacturer",
    "Fabric Supplier India",
    "Textile Factory India",
    "Garment Fabric Manufacturer",
    "Fabric Export House"
  ],
  openGraph: {
    title: "SHREE FABRICS EXPORT CORP | Global Fabric Export Solutions",
    description: "WEAVE QUALITY • DELIVER TRUST • CONNECT THE WORLD. ISO 9001:2015 & GOTS Certified bulk textile manufacturer.",
    url: "https://shreefabricsexport.com",
    siteName: "Shree Fabrics Export Corp",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Shree Fabrics Export Corp Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHREE FABRICS EXPORT CORP | Global Fabric Supplier",
    description: "Delivering superior wholesale textiles worldwide.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        {/* Enterprise JSON-LD Structured Data for Textile Exporter */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Shree Fabrics Export Corp",
              "url": "https://shreefabricsexport.com",
              "logo": "https://shreefabricsexport.com/logo.png",
              "description": "B2B Textile Manufacturer, Wholesale Fabric Supplier, and International Fabric Exporter.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Plot 402, Ring Road Textile Export Zone",
                "addressLocality": "Surat",
                "addressRegion": "Gujarat",
                "postalCode": "395002",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-261-289-4500",
                "contactType": "sales",
                "areaServed": "Worldwide",
                "availableLanguage": ["English", "Hindi"]
              }
            }),
          }}
        />
      </head>
      <body className="bg-[#FAF8F5] text-[#F8FAFC] min-h-screen flex flex-col font-sans selection:bg-gold-500 selection:text-navy-950">
        <AppProvider>
          <Header />
          <main className="flex-grow pt-[115px] sm:pt-[125px]">
            {children}
          </main>
          <Footer />
          <LeadWidgets />
        </AppProvider>
      </body>
    </html>
  );
}
