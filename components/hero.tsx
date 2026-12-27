import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="on-dark relative isolate flex min-h-[min(46rem,calc(100svh-5rem))] items-end overflow-hidden bg-ink md:min-h-[min(42rem,calc(100svh-9rem))] md:items-center">
      {/* On mobile the photo sits above the text; on wider screens it fills the section */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[62%] md:h-full">
        <Image
          src="/assets/maitre-chien.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 100vw, 180vw"
          className="object-cover object-[52%_center] md:object-[60%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 via-40% to-transparent md:bg-gradient-to-r md:via-ink/70 md:via-45%" />
      </div>

      <div className="shell pb-10 pt-52 md:py-20">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            Votre partenaire de confiance en sécurité privée
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-100">
            Cyno Protection Service protège vos événements, vos commerces et vos
            sites partout en France, avec des agents de sécurité, des agents
            incendie SSIAP et des maîtres-chiens.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/devis" className="btn btn-primary">
              Demander un devis gratuit
            </Link>
            <a href={site.phones[0].href} className="btn btn-on-dark">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {site.phones[0].label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
