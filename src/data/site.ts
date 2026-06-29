/**
 * Source unique de vérité pour les informations de l'entreprise (NAP).
 * Modifier ici met à jour : header, hero, contact, footer, mentions légales
 * et le balisage Schema.org (JSON-LD).
 *
 * ⚠️ Les champs marqués "À COMPLÉTER" doivent être renseignés avant
 *    la mise en production (obligations légales).
 */

export const site = {
  // --- Identité ---
  name: "Yoann Lechalier",
  company: "Réhabilitation Électrique",
  legalName: "Réhabilitation Électrique", // À COMPLÉTER : raison sociale exacte
  tagline: "Artisan Électricien",
  baseline: "Votre électricien de confiance à Gaillon et alentours.",
  url: "https://www.yoann-lechalier.fr", // À COMPLÉTER : nom de domaine définitif

  // --- Coordonnées (NAP) ---
  phone: "07 83 42 02 31",
  phoneE164: "+33783420231", // format international pour tel:
  email: "rehabilitation.electrique27@hotmail.com",
  address: {
    street: "Boulevard de la Verte Bonne",
    postalCode: "27600",
    city: "Gaillon",
    region: "Normandie",
    department: "Eure",
    country: "FR",
  },

  // Coordonnées GPS approximatives de Gaillon (à affiner si besoin)
  geo: {
    latitude: 49.1614,
    longitude: 1.3389,
  },

  // Lien Google Maps (recherche par nom + adresse, robuste si la fiche bouge)
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=R%C3%A9habilitation+%C3%89lectrique+Yoann+Lechalier+Boulevard+de+la+Verte+Bonne+27600+Gaillon",

  // --- Horaires ---
  openingHours: [
    { days: "Lundi – Samedi", hours: "Sur rendez-vous" },
    { days: "Dépannage urgence", hours: "24h/24 · 7j/7" },
  ],
  // Format Schema.org (openingHoursSpecification) — disponibilité dépannage 24/7
  openingHoursSpec: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },

  // --- Repères métier ---
  since: 2024, // entreprise créée en 2024 à Gaillon

  // --- Portrait (optionnel) ---
  // Fichier dans public/. Mettre à null pour afficher le monogramme à la place.
  portrait: "/yoann.jpg" as string | null,

  // --- Zone d'intervention (SEO local) — rayon ~50 km autour de Gaillon ---
  areaServed: [
    "Gaillon",
    "Vernon",
    "Évreux",
    "Louviers",
    "Val-de-Reuil",
    "Les Andelys",
    "Rouen",
    "Eure (27)",
  ],

  // --- Réseaux / fiches externes ---
  links: {
    facebook:
      "https://www.facebook.com/events/792471553060170/?active_tab=discussion",
  },

  // --- Certifications & affiliations ---
  certifications: [
    { label: "Quali Artisan", note: "Artisan qualifié" },
    { label: "PRO BTP", note: "Adhérent" },
    { label: "NF C 15-100", note: "Normes respectées" },
  ],
} as const;

export type Site = typeof site;
