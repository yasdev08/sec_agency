import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import Cta from "@/components/cta";
import JsonLd from "@/components/jsonLd";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.summary} Intervention partout en France, devis gratuit.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Service",
              name: service.title,
              description: service.intro,
              url: `${site.url}/services/${slug}`,
              areaServed: { "@type": "Country", name: "France" },
              provider: {
                "@type": "LocalBusiness",
                "@id": `${site.url}/#business`,
                name: site.name,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Services",
                  item: `${site.url}/services`,
                },
                { "@type": "ListItem", position: 2, name: service.title },
              ],
            },
          ],
        }}
      />
      <div className="shell pb-16 pt-8 md:pb-24">
        <nav aria-label="Fil d'Ariane" className="text-sm text-sectext">
          <Link href="/services" className="inline-block py-2 underline underline-offset-4 hover:text-ink">
            Services
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{service.title}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h1 className="h-page">{service.title}</h1>
            <p className="lead mt-6">{service.intro}</p>
            <Link href="/devis" className="btn btn-primary mt-8">
              Demander un devis
            </Link>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-gray-200">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 550px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <section className="section bg-bg">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h-section">Ce que nous assurons</h2>
            <ul className="mt-8 space-y-4">
              {service.features.map((feature) => (
                <li key={feature} className="flex gap-3 leading-relaxed">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-logcol2" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-section">{service.whyTitle}</h2>
            <ul className="mt-8 space-y-6">
              {service.reasons.map((reason) => (
                <li key={reason.title}>
                  <h3 className="text-lg font-bold">{reason.title}</h3>
                  <p className="mt-1 leading-relaxed text-sectext">{reason.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="h-section">Nos autres services</h2>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {services
              .filter((s) => s.slug !== slug)
              .map((s) => (
                <li key={s.slug} className="border-b border-gray-200">
                  <Link
                    href={`/services/${s.slug}`}
                    className="block py-4 font-semibold text-ink underline-offset-4 hover:text-logcol1 hover:underline"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
