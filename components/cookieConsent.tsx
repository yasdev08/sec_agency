"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import {
  clearAnalyticsCookies,
  OPEN_COOKIES_EVENT,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/consent";

/** Google tools load only after the visitor accepts. */
export default function CookieConsent() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const titleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const saved = readConsent();
    setConsent(saved);
    setOpen(!saved);

    const reopen = () => {
      setOpen(true);
      requestAnimationFrame(() => titleRef.current?.focus());
    };
    window.addEventListener(OPEN_COOKIES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIES_EVENT, reopen);
  }, []);

  const choose = (value: Consent) => {
    saveConsent(value);
    setOpen(false);
    if (value === "denied" && consent === "granted") {
      // Google is already running on this page: a reload stops it
      clearAnalyticsCookies();
      location.reload();
      return;
    }
    setConsent(value);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <GoogleTagManager gtmId="GTM-5W9F7HVG" />
          <GoogleAnalytics gaId="G-M0LRPKVMCK" />
        </>
      )}
      {open && (
        <section
          aria-labelledby="cookies-title"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-300 bg-white shadow-[0_-8px_30px_rgb(0_0_0/0.12)]"
        >
          <div className="shell flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div>
              <p
                id="cookies-title"
                ref={titleRef}
                tabIndex={-1}
                className="font-bold text-ink outline-none"
              >
                Mesure d&apos;audience
              </p>
              <p className="mt-1 text-sm leading-relaxed text-sectext">
                Avec votre accord, nous utilisons les cookies de Google pour
                compter les visites et améliorer le site.{" "}
                <Link href="/mentions-legales" className="underline">
                  En savoir plus
                </Link>
              </p>
            </div>
            <div className="grid shrink-0 grid-cols-2 gap-3 lg:w-80">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="btn btn-secondary"
              >
                Refuser
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="btn btn-secondary"
              >
                Accepter
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
