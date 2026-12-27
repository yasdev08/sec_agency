import { Clock, Eye, Shield, Users } from "lucide-react";
import Image from "next/image";

const reasons = [
  {
    icon: Shield,
    title: "Professionnalisme et expertise",
    text: "Notre équipe est composée d'agents expérimentés, issus des forces de l'ordre, de l'armée et de la sécurité privée.",
  },
  {
    icon: Users,
    title: "Solutions personnalisées",
    text: "Nous analysons vos besoins pour créer un plan de sécurité sur mesure, parfaitement adapté à vos attentes.",
  },
  {
    icon: Eye,
    title: "Technologies de pointe",
    text: "Vidéosurveillance, contrôle d'accès et logiciels de gestion des risques complètent la présence humaine.",
  },
  {
    icon: Clock,
    title: "Disponibilité 24h/24, 7j/7",
    text: "Pour une urgence ou une surveillance continue, notre équipe est toujours prête à intervenir.",
  },
];

export default function Wcu({ showPhoto = true }: { showPhoto?: boolean }) {
  return (
    <section className="section bg-bg" aria-labelledby="why-title">
      <div
        className={`shell grid gap-12 ${
          showPhoto ? "lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-16" : ""
        }`}
      >
        {showPhoto && (
          <div className="relative aspect-square overflow-hidden rounded-md">
            <Image
              src="/assets/cps.jpg"
              alt="Cinq agents de Cyno Protection Service en manteau noir sur un tapis rouge"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-bottom"
            />
          </div>
        )}
        <div>
          <h2 id="why-title" className="h-section">
            Pourquoi nous choisir ?
          </h2>
          <ul
            className={`mt-8 grid gap-8 ${
              showPhoto ? "" : "md:grid-cols-2 md:gap-x-16"
            }`}
          >
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-4">
                <reason.icon
                  className="mt-0.5 h-6 w-6 shrink-0 text-logcol2"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-bold">{reason.title}</h3>
                  <p className="mt-1 leading-relaxed text-sectext">
                    {reason.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
