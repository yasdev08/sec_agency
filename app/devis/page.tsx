import type { Metadata } from "next";
import DevisForm from "@/components/devisForm";

export const metadata: Metadata = {
  title: "Demander un devis gratuit",
  description:
    "Décrivez votre besoin en 4 étapes et recevez un devis de sécurité privée personnalisé sous 24h, gratuit et sans engagement.",
  alternates: { canonical: "/devis" },
};

export default function DevisPage() {
  return <DevisForm />;
}
