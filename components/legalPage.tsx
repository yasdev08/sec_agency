import type { ReactNode } from "react";
import Link from "next/link";

type Props = {
  title: string;
  intro: string;
  sections: { title: string; content: ReactNode }[];
};

export default function LegalPage({ title, intro, sections }: Props) {
  return (
    <div className="shell section">
      <div className="max-w-3xl">
        <h1 className="h-page">{title}</h1>
        <p className="lead mt-5">{intro}</p>

        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-bold md:text-2xl">{section.title}</h2>
            {/* Text sections use line breaks to separate their paragraphs */}
            <div
              className={`mt-3 break-words leading-relaxed text-sectext ${
                typeof section.content === "string" ? "whitespace-pre-line" : ""
              }`}
            >
              {section.content}
            </div>
          </section>
        ))}

        <p className="mt-12 border-t border-gray-200 pt-8 text-lg">
          Une question sur ces informations ?{" "}
          <Link href="/#contact" className="text-link">
            Contactez-nous
          </Link>
        </p>
      </div>
    </div>
  );
}
