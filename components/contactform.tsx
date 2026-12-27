"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import dynamic from "next/dynamic";
import Field from "@/components/field";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/consent";
import { emailError, nameError, phoneError } from "@/lib/validation";

const Mymap = dynamic(() => import("../components/map"), {
  ssr: false, // Leaflet needs the browser
  loading: () => <div className="h-72 bg-gray-200" />,
});

const empty = { from_name: "", from_number: "", from_email: "", message: "" };
type Values = typeof empty;

export default function Contactform() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle"
  );
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const found: Partial<Values> = {
      from_name: nameError(values.from_name),
      from_number: phoneError(values.from_number),
      from_email: emailError(values.from_email),
      message: values.message.trim() ? undefined : "Écrivez votre message.",
    };
    setErrors(found);
    const firstInvalid = Object.entries(found).find(([, error]) => error)?.[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        "default_service",
        "template_5bzixp5",
        values,
        "BznnDkit0tmvMkfep"
      );
      trackLead("contact");
      setValues(empty);
      setStatus("sent");
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("failed");
    }
  };

  return (
    <section
      className="section bg-bg"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <h2 id="contact-title" className="h-section">
          Contactez-nous
        </h2>
        <p className="lead mt-4">
          Une question, un besoin particulier ? Écrivez-nous ou appelez-nous.
          Pour un chiffrage, passez par la{" "}
          <Link href="/devis" className="text-link">
            demande de devis
          </Link>
          .
        </p>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div aria-live="polite">
              {status === "sent" && (
                <div className="flex gap-3 rounded-md border border-green-700 bg-green-50 p-5 text-green-900">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">Message envoyé</p>
                    <p>Merci, nous vous répondrons rapidement.</p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-3 font-semibold underline underline-offset-4"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                </div>
              )}
            </div>

            {status !== "sent" && (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <Field
                  id="from_name"
                  name="from_name"
                  label="Nom ou société"
                  autoComplete="name"
                  required
                  value={values.from_name}
                  onChange={handleChange}
                  error={errors.from_name}
                />
                <Field
                  id="from_number"
                  name="from_number"
                  label="Téléphone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.from_number}
                  onChange={handleChange}
                  error={errors.from_number}
                />
                <Field
                  id="from_email"
                  name="from_email"
                  label="E-mail"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.from_email}
                  onChange={handleChange}
                  error={errors.from_email}
                />
                <Field
                  id="message"
                  name="message"
                  label="Message"
                  multiline
                  required
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
                </button>
                {status === "failed" && (
                  <p role="alert" className="font-medium text-logcol2">
                    Le message n&apos;a pas pu être envoyé. Réessayez, ou
                    appelez-nous au {site.phones[0].label}.
                  </p>
                )}
                <p className="text-sm text-sectext">
                  Vos données servent uniquement à vous répondre.{" "}
                  <Link href="/mentions-legales" className="underline">
                    En savoir plus
                  </Link>
                </p>
              </form>
            )}
          </div>

          <div>
            <address className="space-y-1 not-italic">
              {site.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex min-h-12 items-center gap-4 text-lg font-semibold text-ink hover:text-logcol1"
                >
                  <Phone className="h-5 w-5 shrink-0 text-logcol2" aria-hidden="true" />
                  {phone.label}
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-12 items-center gap-4 text-ink hover:text-logcol1"
              >
                <Mail className="h-5 w-5 shrink-0 text-logcol2" aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-4 text-ink hover:text-logcol1"
              >
                <MapPin className="h-5 w-5 shrink-0 text-logcol2" aria-hidden="true" />
                {site.address}
              </a>
            </address>
            {/* isolate: Leaflet's own z-indexes must stay below the sticky header */}
            <div className="isolate mt-6 overflow-hidden rounded-md">
              <Mymap />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
