import Link from "next/link";
import CookieSettings from "@/components/cookieSettings";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const link = "inline-block py-1 text-gray-300 hover:text-white hover:underline";

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-gray-300">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.5fr_1fr]">
        <div>
          <p className="font-bold text-white">{site.name}</p>
          <address className="mt-3 not-italic">
            <p className="py-1">{site.address}</p>
            {site.phones.map((phone) => (
              <p key={phone.href}>
                <a href={phone.href} className={link}>
                  {phone.label}
                </a>
              </p>
            ))}
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </address>
        </div>

        <nav aria-label="Nos services">
          <p className="font-bold text-white">Services</p>
          <ul className="mt-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={link}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informations">
          <p className="font-bold text-white">Informations</p>
          <ul className="mt-3">
            <li>
              <Link href="/about" className={link}>
                À propos
              </Link>
            </li>
            <li>
              <Link href="/devis" className={link}>
                Demander un devis
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" className={link}>
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/cgu" className={link}>
                CGU
              </Link>
            </li>
            <li>
              <CookieSettings className={link} />
            </li>
          </ul>
        </nav>
      </div>

      {/* Extra bottom padding keeps the last line clear of the WhatsApp button */}
      <div className="border-t border-white/15">
        <div className="shell space-y-1 pb-24 pt-6 text-sm sm:pb-8 sm:pr-28">
          <p>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <p className="break-words">
            Autorisation CNAPS : {site.cnaps}. SIRET : {site.siret}.
          </p>
          <p>
            Ce site a été réalisé par{" "}
            <a
              href="https://yesir-design-web.vercel.app/fr/projets/cyno-protection-service"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4"
            >
              Yesir Design
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
