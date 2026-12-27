import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/jsonLd";

const faqs = [
  {
    question: "Vos agents sont-ils formés et certifiés ?",
    answer:
      "Oui, tous nos agents sont formés, certifiés et disposent d'une expérience dans les domaines de la sécurité.",
  },
  {
    question: "Proposez-vous des services de sécurité personnalisés ?",
    answer:
      "Absolument. Nous réalisons une analyse approfondie de vos besoins pour créer une solution sur mesure adaptée à votre situation.",
  },
  {
    question: "Êtes-vous disponibles 24h/24 et 7j/7 ?",
    answer:
      "Oui, notre équipe est disponible à tout moment pour répondre à vos besoins, y compris en urgence.",
  },
  {
    question: "Intervenez-vous dans toute la France ?",
    answer:
      "Oui, nous proposons nos services partout en France, avec une capacité d'intervention rapide.",
  },
  {
    question: "Comment puis-je obtenir un devis ?",
    answer:
      "Vous pouvez nous contacter via notre formulaire en ligne, par e-mail ou par téléphone. Nous vous répondrons rapidement avec une proposition adaptée à vos besoins.",
  },
  {
    question: "Offrez-vous une garantie sur vos services ?",
    answer:
      "Nous nous engageons à fournir un service de qualité avec des résultats mesurables. La satisfaction de nos clients est notre priorité.",
  },
  {
    question: "Travaillez-vous avec des technologies avancées ?",
    answer:
      "Oui, nous utilisons des systèmes de vidéosurveillance, des dispositifs de contrôle d'accès biométriques et d'autres technologies innovantes pour renforcer nos services.",
  },
];

export default function Faq() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <div className="shell grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 id="faq-title" className="h-section">
          Questions fréquentes
        </h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-ink hover:text-logcol1 [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-sectext">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
