import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function Cta() {
  return (
    <section className="on-dark bg-logcol1" aria-labelledby="cta-title">
      <div className="shell flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 id="cta-title" className="h-section text-white">
            Parlons de votre besoin de sécurité
          </h2>
          <p className="mt-3 text-lg text-blue-50">
            Décrivez-nous votre situation et recevez une proposition adaptée,
            gratuite et sans engagement.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/devis"
            className="btn bg-white text-logcol1 hover:bg-blue-50"
          >
            Demander un devis
          </Link>
          <a href={site.phones[0].href} className="btn btn-on-dark">
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  );
}
