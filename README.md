# Balança Jérôme — Artisan Électricien · Site vitrine

Site one-page ultra-performant (Astro 7 + Tailwind CSS v4), prêt pour la
production sur **Netlify**.

## 🚀 Démarrage

```bash
npm install      # installe les dépendances
npm run dev      # serveur local sur http://localhost:4321
npm run build    # génère le site statique dans dist/
npm run preview  # prévisualise le build de production
```

## 🧱 Stack & choix techniques

- **Astro 7** — génération 100 % statique, zéro JS inutile, excellent SEO.
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — design system dans
  `src/styles/global.css` (`@theme`).
- **Polices auto-hébergées** (`@fontsource-variable`) : Space Grotesk (titres) +
  Inter (corps) — pas d'appel à Google Fonts, meilleur score perf & RGPD.
- **@astrojs/sitemap** — `sitemap-index.xml` généré au build.

## 📁 Structure

```
public/            assets statiques (favicons, og-image, robots.txt, manifest)
src/
  data/            site.ts (NAP), services.ts, reviews.ts  ← contenu centralisé
  styles/global.css  design system (couleurs, typo, composants)
  components/       Logo, Header, Hero, About, Services, Reviews, Contact, Footer, Icon
  layouts/BaseLayout.astro   <head>, SEO, Open Graph, JSON-LD
  pages/
    index.astro            la one-page
    merci.astro            page de confirmation du formulaire
    mentions-legales.astro page légale
```

## ✅ SEO & conformité en place

- Balises meta complètes, canonical, Open Graph + Twitter Card.
- **JSON-LD** `Electrician` (sous-type LocalBusiness) : adresse, géo, horaires,
  `aggregateRating` 5/5 · 25 avis, `areaServed`, téléphone.
- `robots.txt` + sitemap, HTML5 sémantique, accessibilité (skip-link, focus, aria).
- Mobile-first, responsive, `prefers-reduced-motion` respecté.

## ✏️ À COMPLÉTER avant mise en production

Le contenu est centralisé — pas besoin de fouiller le code :

1. **`src/data/site.ts`**
   - `email` : remplacer par l'email pro réel de Jérôme.
   - `geo.latitude/longitude` : affiner si besoin (coordonnées approximatives).
   - `links.googleBusiness` : coller l'URL exacte de la fiche Google.
2. **`src/pages/mentions-legales.astro`** — tous les `[À COMPLÉTER]` :
   forme juridique, SIRET, TVA, assurance + décennale, date de mise à jour.
3. **Domaine** : le code utilise `https://www.balanca-jerome.fr`
   (défini dans `astro.config.mjs` → `site`). Changer ici si le domaine final
   diffère, puis mettre à jour l'URL du sitemap dans `public/robots.txt`.

## 📨 Formulaire (Netlify Forms)

Le formulaire est prêt (`data-netlify="true"`, champ caché `form-name`,
honeypot anti-spam). Au déploiement sur Netlify, il est détecté
automatiquement.
- **Recevoir les demandes par email** : Netlify → *Forms* → *Form notifications*
  → ajouter l'email de Jérôme.
- Après envoi, l'utilisateur est redirigé vers `/merci`.

## 🌐 Déploiement Netlify

`netlify.toml` est fourni (build `npm run build`, publication `dist/`,
en-têtes de sécurité + cache). Connecter le dépôt à Netlify, c'est tout.

## 🎨 Re-générer les favicons / l'OG image

Les PNG ont été générés depuis `public/favicon.svg` avec ImageMagick :

```bash
magick -background none public/favicon.svg -resize 32x32 public/favicon-32x32.png
# … (voir l'historique pour les autres tailles)
```
