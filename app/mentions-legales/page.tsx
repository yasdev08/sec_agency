import type { Metadata } from "next";
import LegalPage from "@/components/legalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de Cyno Protection Service : identification, autorisation CNAPS, hébergement et données personnelles.",
  alternates: { canonical: "/mentions-legales" },
};

const legalSections = [
  {
    title: "Identification de l’entreprise",
    content: (
      <>
        <b>Nom commercial</b> : Cyno Protection Service <br />
        <b>Forme juridique </b>: SASU (Société par actions simplifiée à associé
        unique)
        <br />
        <b>Capital social</b> : 1 000 € <br />
        <b>Siège social </b>: 107 B Rue Henri Barbusse, 93300 Aubervilliers,
        France
        <br />
        <b>Numéro SIRET </b>: 898 652 912 00020
        <br />
        <b>Numéro SIREN </b>: 898 652 912
        <br />
        <b>Numéro RCS </b>: Bobigny B 898 652 912
        <br />
        <b>Code NAF/APE </b>: 8010Z (Activités de sécurité privée)
        <br />
        <b>Numéro de TVA Intracommunautaire </b>: FR15898652912
      </>
    ),
  },
  {
    title: "Autorisation Administrative CNAPS",
    content: (
      <>
        <b>Numéro d'autorisation CNAPS</b> :{" "}
        <span className="font-semibold">AUT-093-2123-10-07-20240952904</span>{" "}
        <br /> Conformément à l'article 8, l'autorisation administrative
        préalable ne confère aucun caractère officiel à l'entreprise et n'engage
        en aucune manière la responsabilité des pouvoirs publics.
      </>
    ),
  },
  {
    title: "Hébergement du site internet",
    content: (
      <>
        <b>Hébergeur </b>:  Vercel
        <br />
        <b>Adresse </b>: San Francisco, California, U.S.
        <br />
        <b>Contact </b>: <a href="https://vercel.com/contact" rel="noreferrer" target="_blank"><b>www.vercel.com/contact</b></a>
      </>
    ),
  },
  {
    title: "Responsable de la publication",
    content: (
      <>
        <b>Responsable légal</b> : Cyno Protection Service<br/>
        <b>Contact </b>: contact@cpservice.pro
      </>
    ),
  },
  {
    title: "Protection des données personnelles (RGPD)",
    content: (<>
    
    <b>Données collectées </b>: <br/>
Les données personnelles collectées via le formulaire de contact (nom, prénom, numéro de téléphone, adresse email) sont utilisées exclusivement pour répondre aux demandes des clients ou les recontacter dans le cadre de nos prestations.
<br/>
<b>Droits des utilisateurs </b>: <br/>
Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d’un droit d’accès, de rectification et de suppression de vos données.
Pour exercer ces droits, vous pouvez contacter : contact@cpservice.pro
    
    </>)
  },
  {
    title: "Utilisation de cookies",
    content: (<>
    
    Avec votre accord, le site utilise Google Analytics et Google Tag Manager pour compter les visites et les demandes envoyées. Ces outils et leurs cookies ne sont chargés que si vous cliquez sur « Accepter ». Votre choix est conservé six mois sur votre appareil. Vous pouvez le modifier à tout moment avec le lien « Gérer les cookies » en bas de page.


    
    </>),
  },
  {
    title: "Propriété intellectuelle",
    content: (<>
    
    Tout le contenu du site Cyno Protection Service (textes, images, logos, graphismes, vidéos, etc.) est protégé par les dispositions du Code de la Propriété Intellectuelle. Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, est strictement interdite sans l’accord écrit préalable de Cyno Protection Service.


    
    </>),
  },
  {
    title: "Limitations de responsabilité",
    content: (<>
    
    Cyno Protection Service ne pourra être tenu responsable des dommages matériels ou immatériels liés à l’utilisation du site (bugs, incompatibilités, etc.).
    Les visiteurs s'engagent à utiliser un matériel à jour et exempt de virus pour accéder au site.

    
    </>),
  },
];

export default function LegalNoticePage() {
  return (
    <LegalPage
      title="Mentions légales"
      intro="Les informations légales de Cyno Protection Service et l'usage de vos données."
      sections={legalSections}
    />
  );
}
