"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { site } from "@/lib/site";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "À propos" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link href="/" onClick={() => setIsOpen(false)} className="shrink-0">
          <Image
            src="/log.png"
            alt="Cyno Protection Service, accueil"
            width={116}
            height={68}
            priority
          />
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block border-b-2 px-3 py-2 font-medium transition-colors ${
                    isActive(item.href)
                      ? "border-logcol2 text-ink"
                      : "border-transparent text-sectext hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={site.phones[0].href}
            className="hidden items-center gap-2 whitespace-nowrap font-semibold text-ink hover:text-logcol1 lg:flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phones[0].label}
          </a>
          <Link href="/devis" className="btn btn-primary whitespace-nowrap">
            Demander un devis
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <a
            href={site.phones[0].href}
            aria-label={`Appeler le ${site.phones[0].label}`}
            className="flex h-12 w-12 items-center justify-center rounded-md text-ink"
          >
            <Phone className="h-6 w-6" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="-mr-3 flex h-12 w-12 items-center justify-center rounded-md text-ink"
          >
            {isOpen ? (
              <X className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Menu className="h-7 w-7" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="shell absolute inset-x-0 top-full border-b border-gray-200 bg-white pb-6 shadow-lg md:hidden"
        >
          <ul className="divide-y divide-gray-200">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`block py-4 text-lg font-medium ${
                    isActive(item.href) ? "text-logcol2" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/devis"
            onClick={() => setIsOpen(false)}
            className="btn btn-primary mt-4 w-full"
          >
            Demander un devis
          </Link>
        </nav>
      )}
    </header>
  );
}
