import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";

export default function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <li key={service.slug} className="group relative">
          <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-gray-200">
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-5 text-xl font-bold leading-snug">
            {/* The link covers the whole card but reads as just the title */}
            <Link
              href={`/services/${service.slug}`}
              className="decoration-logcol2 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {service.title}
            </Link>
          </h3>
          <p className="mt-2 leading-relaxed text-sectext">{service.summary}</p>
        </li>
      ))}
    </ul>
  );
}
