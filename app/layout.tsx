import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import WhatsappMsg from "@/components/whatsappMsg";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Suspense } from "react";
import Loading from "./loading";
import { site } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "CpService - Votre Expert en Sécurité Privée en France",
    template: "%s | Cyno Protection Service",
  },
  description:
    "CPService offre des solutions de sécurité : vigiles, sécurité événementielle, gestion de foule, et protection rapprochée. Faites confiance à nos experts.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <GoogleTagManager gtmId={"GTM-5W9F7HVG"} />
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${montserrat.className} flex min-h-screen flex-col`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=5W9F7HVG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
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

        <Analytics/>
        <SpeedInsights/>
      </body>
      <GoogleAnalytics gaId="G-M0LRPKVMCK" />
    </html>
  );
}
