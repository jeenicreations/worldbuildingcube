import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import { BRAND } from "@/data/worldbuilding";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "WORLDBUILDING — One World. Every Business Solution.",
    template: "%s | WORLDBUILDING",
  },
  description:
    "We Don't Just Build Websites. We Build Businesses. Software development, mobile apps, websites, e-commerce, SEO, digital marketing, CRM, and business automation under one brand.",
  keywords: [
    "WORLDBUILDING",
    "Software Development",
    "Mobile App Development",
    "Website Development",
    "E-commerce Development",
    "SEO Services",
    "Digital Marketing",
    "Google Business Profile Management",
    "CRM Development",
    "Employee Attendance Management",
    "Business Automation",
  ],
  openGraph: {
    title: "WORLDBUILDING — One World. Every Business Solution.",
    description:
      "Software, mobile apps, websites, SEO, digital marketing, CRM, and automation engineered under one technology partner.",
    url: BRAND.domain,
    siteName: BRAND.name,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: BRAND.domain,
    slogan: BRAND.tagline,
    description: BRAND.statement,
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;600;700&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#101010] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
