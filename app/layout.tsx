import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { services } from "@/lib/services";
import { landingPages } from "@/lib/landing-pages";
import { Analytics } from "@vercel/analytics/next";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/jsonld";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Websites, Marketing & AI Search for Breweries and Pubs | BEVV",
  description:
    "Custom websites, digital marketing and AI search for breweries, taprooms and pubs. Premium work at a fair price. The first pint's on us.",
  openGraph: {
    siteName: "BEVV",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "BEVV: websites and marketing for breweries, taprooms and pubs" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink">
        <Nav
          serviceLinks={services.map((service) => ({
            href: `/services/${service.slug}`,
            label: service.title,
            children:
              service.slug === "web-development"
                ? landingPages
                    .filter((page) => page.indexable)
                    .map((page) => ({
                      href: `/services/web-development/${page.slug}`,
                      label: page.h1,
                    }))
                : undefined,
          }))}
        />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
