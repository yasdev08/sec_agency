export type Service = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  features: string[];
  whyTitle: string;
  reasons: { title: string; text: string }[];
};

export const services: Service[] = [
  {
    slug: "securite-evenementielle",
    title: "Accueil et sécurité événementielle",
    summary:
      "Accueil du public, contrôle des accès et surveillance de vos événements privés ou publics.",
    intro:
      "Nos services d'accueil et de sécurité événementielle assurent la tranquillité et le bon déroulement de vos événements, qu'ils soient privés ou publics. Notre équipe expérimentée gère chaque détail pour garantir un environnement sûr à vos invités.",
    image: "/assets/securite-evenement.jpg",
    imageAlt: "Quatre agents de sécurité de dos face à la scène d'un concert",
    features: [
      "Accueil professionnel et chaleureux des participants",
      "Contrôle des accès pour éviter tout incident",
      "Surveillance proactive pour prévenir les troubles",
      "Gestion des flux de foule et planification d'urgence",
      "Mise en place d'une sécurité discrète mais efficace",
      "Coordination avec les équipes locales pour une intervention rapide",
    ],
    whyTitle: "Pourquoi nous confier votre événement ?",
    reasons: [
      {
        title: "Experts en gestion d'événements",
        text: "Nos agents sont formés pour intervenir sur tous types d'événements, des conférences aux festivals en passant par les soirées privées.",
      },
      {
        title: "Approche personnalisée",
        text: "Nous adaptons nos services aux besoins de chaque événement pour garantir une sécurité optimale sans perturber l'ambiance.",
      },
      {
        title: "Préparation minutieuse",
        text: "Une analyse préalable des lieux et des risques permet de planifier puis d'exécuter le dispositif avec précision.",
      },
    ],
  },
  {
    slug: "gestion-de-foule",
    title: "Gestion de foule et contrôle d'accès",
    summary:
      "Files d'attente, vérification des accès et circulation fluide dans les lieux à forte densité.",
    intro:
      "Nous offrons des services spécialisés pour gérer les foules et contrôler les accès, garantissant une circulation fluide et sécurisée dans des environnements à forte densité.",
    image: "/assets/sec-agent.jpg",
    imageAlt: "Agent de sécurité de dos à la barrière d'entrée d'un site",
    features: [
      "Gestion des files d'attente pour éviter les débordements",
      "Contrôles rigoureux d'accès (vérification des badges et invitations)",
      "Surveillance des zones critiques pour prévenir les incidents",
      "Sécurisation des sorties de secours et gestion des évacuations",
      "Formation des équipes sur place à la gestion des foules",
      "Assistance aux personnes vulnérables dans les zones de rassemblement",
    ],
    whyTitle: "Pourquoi nous choisir ?",
    reasons: [
      {
        title: "Maîtrise des environnements complexes",
        text: "Nous intervenons dans des lieux où la gestion des foules est cruciale, comme les stades, concerts et centres commerciaux.",
      },
      {
        title: "Sécurité renforcée",
        text: "Nos processus incluent des contrôles approfondis pour minimiser les risques et garantir la sécurité de tous.",
      },
      {
        title: "Préparation minutieuse",
        text: "Une analyse préalable des lieux et des risques permet de planifier puis d'exécuter le dispositif avec précision.",
      },
    ],
  },
  {
    slug: "maitres-chiens",
    title: "Intervention et rondes avec agents cynophiles",
    summary:
      "Des équipes maître-chien pour surveiller, détecter et dissuader sur vos sites et événements.",
    intro:
      "Nos équipes de maîtres-chiens offrent une solution efficace pour la surveillance et la dissuasion. La présence d'un chien bien formé augmente considérablement le niveau de sécurité.",
    image: "/assets/maitre-chien-securite-privee.jpg",
    imageAlt: "Maître-chien en uniforme avec son berger allemand",
    features: [
      "Patrouilles avec maîtres-chiens pour la surveillance active",
      "Détection d'intrus, d'explosifs ou de substances illicites",
      "Sécurisation des événements et des sites industriels",
      "Protection des zones résidentielles et commerciales",
      "Intervention rapide et ciblée en cas d'alerte",
    ],
    whyTitle: "Pourquoi choisir nos maîtres-chiens ?",
    reasons: [
      {
        title: "Chiens hautement formés",
        text: "Nos chiens sont rigoureusement entraînés pour réagir rapidement et efficacement à toute menace.",
      },
      {
        title: "Dissuasion naturelle",
        text: "La simple présence d'un chien de sécurité réduit considérablement les risques d'intrusion.",
      },
    ],
  },
  {
    slug: "securisation-des-sites-sensibles",
    title: "Sites sensibles, sièges sociaux et chantiers",
    summary:
      "Protection de vos sites contre les intrusions, les vols et les actes de vandalisme.",
    intro:
      "Nos services de sécurisation protègent vos sites sensibles, sièges sociaux et chantiers contre les intrusions, vols et actes de vandalisme.",
    image: "/assets/portrait-male-security-guard-with-uniform.jpg",
    imageAlt: "Agent de sécurité surveillant des écrans de vidéosurveillance",
    features: [
      "Surveillance physique et patrouilles régulières",
      "Systèmes de vidéosurveillance avancés",
      "Contrôle des accès et enregistrement des visiteurs",
      "Protection des zones sensibles et des équipements critiques",
      "Assistance en cas d'urgence ou d'incident",
      "Rapports détaillés sur les activités de sécurité",
    ],
    whyTitle: "Pourquoi nous confier vos sites ?",
    reasons: [
      {
        title: "Spécialistes des environnements à risque",
        text: "Notre expertise couvre une large gamme de sites sensibles, des infrastructures critiques aux chantiers complexes.",
      },
      {
        title: "Solutions technologiques avancées",
        text: "Nous intégrons des outils modernes pour renforcer la sécurité et garantir une vigilance constante.",
      },
    ],
  },
  {
    slug: "securite-incendie",
    title: "Sécurité incendie",
    summary:
      "Des agents SSIAP pour prévenir les départs de feu et assurer la conformité de vos locaux.",
    intro:
      "Nos services de sécurité incendie garantissent la conformité aux réglementations et minimisent les risques liés aux incendies dans vos locaux.",
    image: "/assets/fiche-metier-agent-securite-incendie.jpg",
    imageAlt: "Agente de sécurité incendie en ronde, talkie-walkie à la main",
    features: [
      "Surveillance des systèmes de détection d'incendie",
      "Rondes régulières pour prévenir les départs de feu",
      "Assistance lors des évacuations d'urgence",
      "Maintenance des équipements de lutte contre le feu",
      "Rapports détaillés sur la gestion des risques",
      "Formation des employés aux consignes de sécurité incendie",
    ],
    whyTitle: "Pourquoi choisir nos agents incendie ?",
    reasons: [
      {
        title: "Professionnels certifiés SSIAP",
        text: "Nos agents sont qualifiés pour intervenir dans toutes les situations liées à la sécurité incendie.",
      },
      {
        title: "Proactivité et réactivité",
        text: "Nous détectons les risques avant qu'ils ne deviennent des problèmes majeurs.",
      },
    ],
  },
  {
    slug: "securite-boutiques",
    title: "Boutiques, maisons de luxe et grandes surfaces",
    summary:
      "Protection de vos produits, de vos clients et de votre image, avec une présence discrète.",
    intro:
      "Nos services de sécurité dédiés aux boutiques, maisons de luxe et grandes surfaces protègent vos produits, vos clients et votre image de marque. Nous assurons un environnement sûr et serein, adapté à vos besoins.",
    image: "/assets/securite-boutique-paris.jpg",
    imageAlt: "Agent de sécurité en costume devant une boutique parisienne",
    features: [
      "Surveillance active et dissuasion contre les vols et les intrusions",
      "Gestion stricte des entrées et sorties pour limiter l'accès non autorisé",
      "Installation et suivi de systèmes de vidéosurveillance de haute technologie",
      "Stratégies efficaces pour réduire les vols internes et externes",
      "Réponse immédiate aux situations d'urgence pour minimiser les impacts",
    ],
    whyTitle: "Pourquoi nous confier votre commerce ?",
    reasons: [
      {
        title: "Professionnalisme",
        text: "Des agents formés et habitués à gérer des environnements exigeants.",
      },
      {
        title: "Approche personnalisée",
        text: "Des solutions adaptées à la taille et à la nature de votre commerce.",
      },
      {
        title: "Technologie de pointe",
        text: "Des systèmes avancés pour maximiser la sécurité de vos locaux.",
      },
      {
        title: "Discrétion et efficacité",
        text: "Une sécurité visible mais subtile, pour préserver l'expérience client.",
      },
    ],
  },
];
