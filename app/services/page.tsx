import type { Metadata } from "next";
import Cta from "@/components/cta";
import ServiceGrid from "@/components/serviceGrid";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Nos services de sécurité",
  description:
    "Sécurité événementielle, gestion de foule, agents cynophiles, sécurité incendie, sites sensibles et commerces, partout en France.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <div className="shell section">
        <h1 className="h-page">Nos services</h1>
        <p className="lead mb-14 mt-5">
          Une gamme complète de services de sécurité, assurés par des
          professionnels expérimentés et adaptés aux besoins de chaque client.
        </p>
        <ServiceGrid items={services} />
      </div>
      <Cta />
    </>
  );
}
