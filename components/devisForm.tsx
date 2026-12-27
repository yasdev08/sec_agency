"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { Check, CheckCircle2, Minus, Phone, Plus } from "lucide-react";
import Field from "@/components/field";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/consent";
import { emailError, nameError, phoneError } from "@/lib/validation";

const emptyForm = {
  service: [] as string[],
  agentsPerService: {} as Record<string, number>,
  Nomdesociete: "",
  email: "",
  numerotel: "",
  debutduree: "",
  finduree: "",
  note: "",
};

const serviceOptions = [
  {
    name: "Agent de sécurité",
    icon: "/assets/logo-agent-securite-2.png",
    hint: "Surveillance, accueil et contrôle d'accès",
  },
  {
    name: "Agent incendie SSIAP1",
    icon: "/assets/logo-agent-securite-siaap.png",
    hint: "Agent de sécurité incendie",
  },
  {
    name: "Agent incendie SSIAP2",
    icon: "/assets/logo-agent-securite-siaap-2.png",
    hint: "Chef d'équipe de sécurité incendie",
  },
  {
    name: "Agent cynophile",
    icon: "/assets/logo-agent-securite-cynophile.png",
    hint: "Maître-chien pour rondes et interventions",
  },
];

const steps = [
  { short: "Besoin", title: "De quels agents avez-vous besoin ?" },
  { short: "Dates", title: "Quand devons-nous intervenir ?" },
  { short: "Coordonnées", title: "Où envoyer votre devis ?" },
  { short: "Envoi", title: "Vérifiez votre demande" },
];

type Errors = Partial<Record<keyof typeof emptyForm, string>>;

// The start of today in the visitor's time zone, as a datetime-local value
const startOfToday = () => {
  const now = new Date();
  return `${new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10)}T00:00`;
};

const formatDate = (value: string) =>
  new Date(value).toLocaleString("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  });

export default function DevisForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle"
  );
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMoved = useRef(false);

  // Bring the new step into view and announce it, but not on first load
  useEffect(() => {
    if (!hasMoved.current) return;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "center" });
  }, [step, status]);

  const goTo = (next: number) => {
    hasMoved.current = true;
    setErrors({});
    setStatus("idle");
    setStep(next);
  };

  const validate = (): Errors => {
    if (step === 0 && formData.service.length === 0) {
      return { service: "Sélectionnez au moins un type d'agent." };
    }
    if (step === 1) {
      const { debutduree, finduree } = formData;
      return {
        debutduree: !debutduree
          ? "Indiquez la date et l'heure de début."
          : debutduree < startOfToday()
            ? "Cette date est déjà passée. Choisissez aujourd'hui ou plus tard."
            : undefined,
        finduree: !finduree
          ? "Indiquez la date et l'heure de fin."
          : debutduree && finduree <= debutduree
            ? "La fin doit être après le début."
            : undefined,
      };
    }
    if (step === 2) {
      return {
        Nomdesociete: nameError(formData.Nomdesociete),
        numerotel: phoneError(formData.numerotel),
        email: emailError(formData.email),
      };
    }
    return {};
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const toggleService = (name: string) => {
    setErrors({});
    setFormData((prev) => {
      const agentsPerService = { ...prev.agentsPerService };
      if (prev.service.includes(name)) {
        delete agentsPerService[name];
        return {
          ...prev,
          service: prev.service.filter((s) => s !== name),
          agentsPerService,
        };
      }
      agentsPerService[name] = 1;
      return { ...prev, service: [...prev.service, name], agentsPerService };
    });
  };

  const setAgents = (name: string, count: number) =>
    setFormData((prev) => ({
      ...prev,
      agentsPerService: {
        ...prev.agentsPerService,
        [name]: Math.min(999, Math.max(1, Math.floor(count) || 1)),
      },
    }));

  const send = async () => {
    setStatus("sending");
    try {
      await emailjs.send(
        "default_service",
        "template_8j6n657",
        {
          ...formData,
          nbragent: Object.entries(formData.agentsPerService)
            .map(([name, count]) => `${name}: ${count} agent(s)`)
            .join(", "),
        },
        "BznnDkit0tmvMkfep"
      );
      trackLead("devis");
      hasMoved.current = true;
      setStatus("sent");
    } catch (error) {
      console.error("Failed to send quote request:", error);
      setStatus("failed");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate();
    setErrors(found);
    const firstInvalid = Object.entries(found).find(([, error]) => error)?.[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    if (step < steps.length - 1) goTo(step + 1);
    else send();
  };

  if (status === "sent") {
    return (
      <div className="shell section">
        <div className="max-w-xl">
          <CheckCircle2 className="h-12 w-12 text-green-700" aria-hidden="true" />
          <h1 ref={headingRef} tabIndex={-1} className="h-page mt-6 outline-none">
            Votre demande est envoyée
          </h1>
          <p className="lead mt-5">
            Merci. Nous préparons votre devis et vous répondons sous 24h à
            l&apos;adresse {formData.email}.
          </p>
          <Link href="/" className="btn btn-secondary mt-8">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    );
  }

  const recap = [
    {
      label: "Agents",
      step: 0,
      value: formData.service.map((name) => (
        <span key={name} className="block">
          {formData.agentsPerService[name]} × {name}
        </span>
      )),
    },
    {
      label: "Dates",
      step: 1,
      value: formData.debutduree && formData.finduree && (
        <>
          <span className="block">Du {formatDate(formData.debutduree)}</span>
          <span className="block">au {formatDate(formData.finduree)}</span>
        </>
      ),
    },
    {
      label: "Coordonnées",
      step: 2,
      value: (
        <>
          <span className="block">{formData.Nomdesociete}</span>
          <span className="block">{formData.numerotel}</span>
          <span className="block break-all">{formData.email}</span>
        </>
      ),
    },
  ];

  return (
    <div className="shell grid gap-12 py-10 md:py-16 lg:grid-cols-[1fr_18rem] lg:gap-20">
      <div className="min-w-0">
        <h1 className="h-page">Demandez votre devis gratuit</h1>
        <p className="lead mt-4">
          Quatre étapes rapides, et vous recevez votre devis personnalisé sous
          24h.
        </p>

        <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Étapes">
          {steps.map((s, index) => (
            <li
              key={s.short}
              aria-current={index === step ? "step" : undefined}
              className={`border-t-4 pt-2 text-xs sm:text-sm ${
                index <= step ? "border-logcol2" : "border-gray-200"
              } ${index === step ? "font-bold text-ink" : "text-sectext"}`}
            >
              {s.short}
              {index < step && <span className="sr-only"> (terminée)</span>}
            </li>
          ))}
        </ol>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-10">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-xl font-bold outline-none md:text-2xl"
          >
            {steps[step].title}
          </h2>

          <div className="mt-6">
            {step === 0 && (
              <fieldset aria-describedby={errors.service && "service-error"}>
                <legend className="mb-4 text-sectext">
                  Plusieurs choix possibles.
                </legend>
                <div className="space-y-3">
                  {serviceOptions.map((option, index) => {
                    const selected = formData.service.includes(option.name);
                    const count = formData.agentsPerService[option.name];
                    return (
                      <div
                        key={option.name}
                        className={`rounded-md border transition-colors ${
                          selected
                            ? "border-logcol1 bg-blue-50 ring-1 ring-logcol1"
                            : "border-gray-300 hover:border-gray-500"
                        }`}
                      >
                        <label className="flex cursor-pointer items-center gap-4 rounded-md p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-logcol1">
                          <input
                            type="checkbox"
                            name="service"
                            checked={selected}
                            onChange={() => toggleService(option.name)}
                            className="peer sr-only"
                          />
                          <Image src={option.icon} width={48} height={48} alt="" />
                          <span className="flex-1">
                            <span className="block font-semibold text-ink">
                              {option.name}
                            </span>
                            <span className="block text-sm text-sectext">
                              {option.hint}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border-2 ${
                              selected
                                ? "border-logcol1 bg-logcol1 text-white"
                                : "border-gray-400 bg-white"
                            }`}
                          >
                            {selected && <Check className="h-4 w-4" strokeWidth={3} />}
                          </span>
                        </label>
                        {selected && (
                          <div className="flex items-center justify-between gap-4 border-t border-blue-200 px-4 py-3">
                            <label htmlFor={`agents-${index}`} className="text-ink">
                              Nombre d&apos;agents
                            </label>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setAgents(option.name, count - 1)}
                                disabled={count <= 1}
                                aria-label={`Retirer un ${option.name}`}
                                className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-400 bg-white text-ink hover:border-ink disabled:opacity-40"
                              >
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <input
                                id={`agents-${index}`}
                                type="text"
                                inputMode="numeric"
                                value={count}
                                onFocus={(e) => e.target.select()}
                                onChange={(e) =>
                                  setAgents(option.name, Number(e.target.value))
                                }
                                className="h-11 w-14 rounded-md border border-gray-400 bg-white text-center font-semibold text-ink"
                              />
                              <button
                                type="button"
                                onClick={() => setAgents(option.name, count + 1)}
                                aria-label={`Ajouter un ${option.name}`}
                                className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-400 bg-white text-ink hover:border-ink"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                {errors.service && (
                  <p
                    id="service-error"
                    role="alert"
                    className="mt-3 font-medium text-logcol2"
                  >
                    {errors.service}
                  </p>
                )}
              </fieldset>
            )}

            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="debutduree"
                  name="debutduree"
                  label="Début"
                  type="datetime-local"
                  required
                  min={startOfToday()}
                  value={formData.debutduree}
                  onChange={handleChange}
                  error={errors.debutduree}
                />
                <Field
                  id="finduree"
                  name="finduree"
                  label="Fin"
                  type="datetime-local"
                  required
                  min={formData.debutduree || startOfToday()}
                  value={formData.finduree}
                  onChange={handleChange}
                  error={errors.finduree}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <Field
                  id="Nomdesociete"
                  name="Nomdesociete"
                  label="Nom ou société"
                  autoComplete="organization"
                  required
                  value={formData.Nomdesociete}
                  onChange={handleChange}
                  error={errors.Nomdesociete}
                />
                <Field
                  id="numerotel"
                  name="numerotel"
                  label="Téléphone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.numerotel}
                  onChange={handleChange}
                  error={errors.numerotel}
                />
                <Field
                  id="email"
                  name="email"
                  label="E-mail"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />
              </div>
            )}

            {step === 3 && (
              <>
                <dl className="mb-8 divide-y divide-gray-200 border-y border-gray-200">
                  {recap.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[1fr_auto] gap-x-4 py-4 sm:grid-cols-[9rem_1fr_auto]"
                    >
                      <dt className="font-semibold text-ink">{row.label}</dt>
                      <dd className="col-start-1 mt-1 text-primtext sm:col-start-2 sm:mt-0">
                        {row.value}
                      </dd>
                      <dd className="col-start-2 row-start-1 sm:col-start-3">
                        <button
                          type="button"
                          onClick={() => goTo(row.step)}
                          className="text-link"
                        >
                          Modifier
                          <span className="sr-only"> : {row.label}</span>
                        </button>
                      </dd>
                    </div>
                  ))}
                </dl>
                <Field
                  id="note"
                  name="note"
                  label="Précisions"
                  optional
                  multiline
                  placeholder="Lieu, type d'événement, consignes particulières…"
                  value={formData.note}
                  onChange={handleChange}
                />
              </>
            )}
          </div>

          <div className="mt-8 flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={status === "sending"}
                className="btn btn-secondary"
              >
                Retour
              </button>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn btn-primary flex-1 sm:flex-none"
            >
              {step < steps.length - 1
                ? "Continuer"
                : status === "sending"
                  ? "Envoi en cours…"
                  : "Envoyer ma demande"}
            </button>
          </div>
          {status === "failed" && (
            <p role="alert" className="mt-4 font-medium text-logcol2">
              La demande n&apos;a pas pu être envoyée. Vos réponses sont
              conservées : réessayez, ou appelez-nous au {site.phones[0].label}.
            </p>
          )}
        </form>
      </div>

      <aside className="space-y-8 self-start border-t border-gray-200 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <div>
          <p className="font-bold text-ink">Besoin d&apos;une réponse immédiate ?</p>
          <p className="mt-1 text-sectext">Nous répondons 24h/24, 7j/7.</p>
          {site.phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className="mt-1 flex min-h-11 items-center gap-3 font-semibold text-ink hover:text-logcol1"
            >
              <Phone className="h-5 w-5 text-logcol2" aria-hidden="true" />
              {phone.label}
            </a>
          ))}
        </div>
        <ul className="space-y-3 text-sectext">
          {["Devis gratuit", "Sans engagement", "Réponse de 2h à 24h"].map(
            (item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="h-5 w-5 shrink-0 text-logcol2" aria-hidden="true" />
                {item}
              </li>
            )
          )}
        </ul>
      </aside>
    </div>
  );
}
