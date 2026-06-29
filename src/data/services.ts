/**
 * Prestations affichées dans la grille "Services".
 * Le champ `icon` correspond à une clé du composant Icon.astro.
 */

export interface Service {
  title: string;
  description: string;
  icon:
    | "installation"
    | "conformite"
    | "eclairage"
    | "depannage"
    | "chauffage"
    | "connecte";
}

export const services: Service[] = [
  {
    title: "Installation électrique",
    description:
      "Neuf, rénovation ou extension. Installation complète et sur mesure, du tableau aux points de courant.",
    icon: "installation",
  },
  {
    title: "Mise aux normes & sécurisation",
    description:
      "Mise en conformité de votre installation selon la norme NF C 15-100, pour une sécurité garantie.",
    icon: "conformite",
  },
  {
    title: "Éclairage intérieur & extérieur",
    description:
      "Conseil, installation et optimisation pour un éclairage performant, confortable et économe.",
    icon: "eclairage",
  },
  {
    title: "Dépannage électrique",
    description:
      "Recherche de panne et réparation rapide, tous types d'installations. Intervention d'urgence 24h/24, 7j/7.",
    icon: "depannage",
  },
  {
    title: "Chauffage électrique",
    description:
      "Installation et raccordement de radiateurs et systèmes de chauffage électrique adaptés à votre logement.",
    icon: "chauffage",
  },
  {
    title: "Solutions connectées",
    description:
      "Installation de matériels connectés (VMC, visiophone, domotique) pour plus de confort et d'économies.",
    icon: "connecte",
  },
];
