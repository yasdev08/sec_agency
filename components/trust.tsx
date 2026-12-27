import { site } from "@/lib/site";

const facts = [
  { title: "Autorisation CNAPS", text: site.cnaps },
  { title: "Disponibles 24h/24, 7j/7", text: "Y compris en urgence" },
  { title: "Partout en France", text: "Basés à Aubervilliers (93)" },
  { title: "Devis gratuit", text: "Réponse sous 24h, sans engagement" },
];

export default function Trust() {
  return (
    <section aria-label="Nos garanties" className="border-b border-gray-200">
      <dl className="shell grid gap-x-8 gap-y-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.title} className="border-l-2 border-logcol2 pl-4">
            <dt className="font-bold text-ink">{fact.title}</dt>
            <dd className="mt-1 break-words text-sm text-sectext">{fact.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
