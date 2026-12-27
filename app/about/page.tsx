import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import Cta from "@/components/cta";
import Trust from "@/components/trust";
import Wcu from "@/components/wcu";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Cyno Protection Service : une équipe de sécurité privée qualifiée, fiable et discrète, au service de ses clients partout en France.",
  alternates: { canonical: "/about" },
};

const valeurs = [
  "Une équipe qualifiée et dédiée, formée pour répondre aux situations les plus exigeantes.",
  "Une approche transparente et des solutions adaptées à vos besoins spécifiques.",
  "L'utilisation de technologies avancées pour améliorer nos services et garantir une protection optimale.",
  "L'engagement de protéger ce qui compte le plus pour vous, avec rigueur et discrétion.",
];

export default function About() {
  return (
    <>
      <div className="shell section">
        <h1 className="h-page">À propos de nous</h1>
        <p className="lead mt-5">
          Cyno Protection Service est votre partenaire de confiance pour des
          solutions de sécurité sur mesure. Nous protégeons ce qui compte pour
          vous grâce à une approche proactive, innovante et professionnelle.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-square overflow-hidden rounded-md bg-gray-200">
            <Image
              src="/assets/cps.jpg"
              alt="Cinq agents de Cyno Protection Service en manteau noir sur un tapis rouge"
              fill
              priority
              sizes="(min-width: 1024px) 550px, 100vw"
              className="object-cover object-bottom"
            />
          </div>
          <div>
            <h2 className="h-section">Notre mission</h2>
            <p className="mt-5 text-lg leading-relaxed text-sectext">
              Fournir des services de sécurité fiables, professionnels et
              innovants, tout en établissant des relations solides et basées sur
              la confiance avec nos clients.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-sectext">
              Nous croyons aux mesures de sécurité proactives, à la formation
              continue et à l&apos;adaptation constante à l&apos;évolution des
              menaces.
            </p>
            <h2 className="mt-10 text-2xl font-bold">Nos valeurs</h2>
            <ul className="mt-5 space-y-4">
              {valeurs.map((valeur) => (
                <li key={valeur} className="flex gap-3 leading-relaxed">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-logcol2" aria-hidden="true" />
                  {valeur}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200">
        <Trust />
      </div>
      <Wcu showPhoto={false} />
      <Cta />
    </>
  );
}
