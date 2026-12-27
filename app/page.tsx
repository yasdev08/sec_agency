import type { Metadata } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import JsonLd from "@/components/jsonLd";
import Hero from "@/components/hero";
import Trust from "@/components/trust";
import Serv from "@/components/services";
import Wcu from "@/components/wcu";
import Contactform from "@/components/contactform";
import Faq from "@/components/faq";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Main() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "LocalBusiness",
          "@id": `${site.url}/#business`,
          name: site.name,
          url: site.url,
          logo: `${site.url}/log.png`,
          image: `${site.url}/assets/cps.jpg`,
          telephone: site.phones.map((p) => p.href.replace("tel:", "")),
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "107B rue Henri Barbusse",
            postalCode: "93300",
            addressLocality: "Aubervilliers",
            addressCountry: "FR",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 48.9101326,
            longitude: 2.3908512,
          },
          areaServed: { "@type": "Country", name: "France" },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
          identifier: {
            "@type": "PropertyValue",
            propertyID: "SIRET",
            value: site.siret,
          },
          makesOffer: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              url: `${site.url}/services/${s.slug}`,
            },
          })),
        }}
      />
      <Hero />
      <Trust />
      <Serv />
      <Wcu />
      <Faq />
      <Contactform />
    </>
  );
}
