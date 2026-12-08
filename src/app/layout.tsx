import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { treatments } from "@/lib/treatments";
import { Footer, Header } from "@/components/chrome";
import { FloatingContact, LocationMap } from "@/components/contact-dock";
import { SmoothScroll } from "@/components/motion";
import { LangProvider } from "@/lib/i18n";

const bricolage = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-bricolage", display: "swap" });
const figtree = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.site),
  title: { default: `${site.full} | Gülüş Tasarımı, Lamina ve İmplant · ${site.city}`, template: `%s | ${site.short}` },
  description: `${site.full}: gülüş tasarımı, porselen lamina, implant, zirkonyum, şeffaf plak ve diş beyazlatma. ${site.district} / ${site.city}. Yurt dışından gelen hastalar için çok dilli destek.`,
  openGraph: { locale: "tr_TR", type: "website", siteName: site.full },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f8f8fb" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.full,
  url: site.site,
  telephone: site.phoneDisplay,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "TR" },
  availableLanguage: ["tr", "en", "de", "ru"],
  medicalSpecialty: "Dentistry",
  makesOffer: treatments.map((t) => ({ "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: t.title } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${bricolage.variable} ${figtree.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-violet focus:px-4 focus:py-2 focus:text-white">İçeriğe geç</a>
        <LangProvider>
          <SmoothScroll />
          <Header />
          <main id="icerik">{children}</main>
          <LocationMap />
          <Footer />
          <FloatingContact />
        </LangProvider>
      </body>
    </html>
  );
}
