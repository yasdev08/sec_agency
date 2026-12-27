import type { Metadata } from "next";
import LegalPage from "@/components/legalPage";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description:
    "Conditions générales d'utilisation du site de Cyno Protection Service, entreprise de sécurité privée à Aubervilliers.",
  alternates: { canonical: "/cgu" },
};

const legalSections = [
  {
    title: "Objet",
    content: `Les présentes Conditions Générales d’Utilisation (CGU) ont pour objet de définir les modalités et conditions d’utilisation du site internet cpservice.pro (ci-après dénommé "le Site"). Toute navigation sur le Site implique l’acceptation pleine et entière des présentes CGU.`,
  },
  {
    title: "Accès au Site",
    content: ` Le Site est accessible gratuitement à tout utilisateur disposant d’un accès à Internet. Les frais liés à l’accès au Site (connexion Internet, matériel, etc.) sont à la charge exclusive de l’utilisateur.
Le Site peut être suspendu temporairement pour des raisons de maintenance sans préavis.`,
  },
  {
    title: "Description des services",
    content: `Le Site a pour but de :

Présenter les activités et services de Cyno Protection Service.
Permettre aux utilisateurs de demander des informations via le formulaire de contact.
Les informations fournies sur le Site sont données à titre indicatif. Cyno Protection Service s’efforce de maintenir ces informations à jour, mais ne peut garantir leur exactitude, leur exhaustivité ou leur pertinence à tout moment.`,
  },
  {
    title: "Propriété intellectuelle",
    content: `Tout le contenu du Site (textes, images, logos, vidéos, graphismes, etc.) est la propriété exclusive de Cyno Protection Service ou de ses partenaires, sauf indication contraire.
Toute reproduction, modification, distribution ou exploitation de ces éléments sans autorisation préalable est strictement interdite et constitue une contrefaçon au sens des articles L.335-2 et suivants du Code de la Propriété Intellectuelle.`,
  },
  {
    title: "Utilisation des données personnelles",
    content: `Conformément à notre politique de confidentialité et au RGPD :

Les données collectées via le formulaire de contact sont utilisées uniquement pour répondre aux demandes des utilisateurs ou pour les recontacter.
Les utilisateurs peuvent exercer leurs droits d'accès, de rectification et de suppression des données en contactant contact@cpservice.pro.
Pour plus d'informations, consultez notre Politique de Confidentialité.`,
  },
  {
    title: "Responsabilité",
    content: `Cyno Protection Service ne pourra être tenu responsable en cas de :

Dommages directs ou indirects causés au matériel de l’utilisateur lors de l’accès au Site.
Dommages résultant de l’utilisation d’un matériel non compatible ou infecté par un virus.
Pertes résultant de l’interruption du Site, d’une erreur ou d’un dysfonctionnement.
L’utilisateur s’engage à ne pas utiliser le Site à des fins illégales ou contraires aux lois en vigueur.`,
  },
  {
    title: "Liens hypertextes",
    content: `Le Site peut contenir des liens vers d’autres sites internet. Cyno Protection Service ne saurait être tenu responsable du contenu de ces sites externes, leur utilisation étant soumise à leurs propres conditions.`,
  },
  {
    title: "Modification des CGU",
    content: `Les présentes CGU peuvent être modifiées à tout moment. Les utilisateurs sont invités à les consulter régulièrement pour être informés des éventuels changements.`,
  },
  {
    title: "Loi applicable et juridiction compétente",
    content: `Les présentes CGU sont régies par la loi française. En cas de litige, et à défaut de résolution amiable, les tribunaux compétents seront ceux dépendant du siège social de Cyno Protection Service.`,
  },
  {
    title: "Contact",
    content: `Pour toute question ou réclamation concernant les présentes CGU, vous pouvez contacter :
Email : contact@cpservice.pro
Adresse postale : 107 B Rue Henri Barbusse, 93300 Aubervilliers, France`,
  },
];

export default function CguPage() {
  return (
    <LegalPage
      title="Conditions générales d'utilisation"
      intro="Les règles d'utilisation du site cpservice.pro, vos droits et vos obligations."
      sections={legalSections}
    />
  );
}
