import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import WhatsappMsg from "@/components/whatsappMsg";
import CookieConsent from "@/components/cookieConsent";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Suspense } from "react";
import Loading from "./loading";
import { site } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sécurité privée à Paris et en France | Cyno Protection Service",
    template: "%s | Cyno Protection Service",
  },
  openGraph: { type: "website", locale: "fr_FR", siteName: site.name },
  twitter: { card: "summary_large_image" },
  description:
    "Agents de sécurité, agents incendie SSIAP et maîtres-chiens pour vos événements, commerces et sites. Disponibles 24h/24 partout en France. Devis gratuit sous 24h.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${montserrat.className} flex min-h-screen flex-col`}
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold"
        >
          Aller au contenu
        </a>
        <Nav />

        <main id="contenu" className="flex-grow">
          <Suspense fallback={<Loading />}>{children}</Suspense>
          <WhatsappMsg />
        </main>

        <Footer />
        <CookieConsent />

        <Analytics/>
        <SpeedInsights/>
      </body>
    </html>
  );
}
