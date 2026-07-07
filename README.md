# Site vitrine — Camping du Lac de Damazan

Refonte complète du site du Camping du Lac de Damazan (47), livrée prête à mettre en ligne.
Site statique : **aucune dépendance, aucun framework, aucune base de données.**

## Direction artistique « Rive & Braise »

| Élément | Valeur |
|---|---|
| Vert pin profond (fonds sombres, texte fort) | `#14261B` / `#1E3B2A` |
| Vert mousse (icônes, titres secondaires) | `#35624A` |
| Braise (CTA, badges) | `#E08A1E` (hover `#C97511`, texte sur clair `#8A4D03`) |
| Rivière (liens, touches « eau ») | `#1F6272` |
| Fond de page | `#F5F7F1` |
| Titres | Bricolage Grotesque 700/800 (Google Fonts) |
| Texte | Nunito Sans 400/700/800 (Google Fonts) |
| Élément signature | Vagues de rive (SVG) entre les sections + logo tipi/lac |

Tous les tokens sont dans `assets/css/style.css` (`:root`) — un changement de couleur se fait à un seul endroit.

## Structure

```
/
├── index.html                  → Accueil
├── a-propos.html               → Le camping & ses hôtes
├── hebergements.html           → Vue d'ensemble des hébergements
├── hebergement-tipi.html       → Page service : Tipis (2 pers.)
├── hebergement-bivouac.html    → Page service : Bivouacs (2 pers.)
├── hebergement-amazone.html    → Page service : Amazone (4 pers.)
├── emplacements-camping.html   → Page service : Emplacements 80/110/150 m²
├── lac-peche-baignade.html     → Page service : Pêche & baignade
├── accueil-velo.html           → Page service : Label Accueil Vélo
├── bar-petit-dejeuner.html     → Page service : Bar & restauration
├── decouvrir-region.html       → Recommandations touristiques
├── avis.html                   → Avis campeurs (placeholders à remplacer)
├── reservation.html            → Réservation en ligne (module existant embarqué)
├── contact.html                → Contact, horaires, carte, accès
├── mentions-legales.html       → Mentions légales (champs à compléter)
├── sitemap.xml · robots.txt · llm.txt
└── assets/
    ├── css/style.css           → Feuille de styles unique partagée
    ├── js/main.js              → Menu mobile + animations d'apparition (2 Ko)
    └── img/                    → 28 photos .webp optimisées + logo.svg
```

## Mise en ligne (pas à pas)

1. **Choisir un hébergeur** : OVH, o2switch, Ionos… (mutualisé suffit largement) — ou gratuit via Netlify / Vercel / GitHub Pages.
2. **Transférer les fichiers** : envoyer TOUT le contenu du dossier (fichiers HTML à la racine + dossier `assets/`) par FTP (FileZilla) dans le répertoire web (`www/` ou `public_html/`).
3. **Pointer le domaine** : conserver `www.camping-du-lac-damazan.fr` (le domaine actuel) en mettant à jour la zone DNS chez le registrar vers le nouvel hébergement.
4. **Activer le HTTPS** : certificat Let's Encrypt gratuit, en un clic chez tous les hébergeurs cités.
5. **Vérifier le module de réservation** : la page `reservation.html` embarque le module existant (`/book/embeded/` de Weebnb). ⚠️ Si le site quitte la plateforme Weebnb, remplacer l'URL de l'iframe par la nouvelle URL du moteur de réservation.
6. **Déclarer le site à Google** : [Google Search Console](https://search.google.com/search-console) → ajouter la propriété → soumettre `sitemap.xml`. Mettre à jour le lien du site sur la fiche Google Business.
7. **Brancher le formulaire de contact** (optionnel) : le formulaire fonctionne en `mailto:`. Pour un envoi direct sans logiciel de messagerie, créer un compte gratuit [Formspree](https://formspree.io) et remplacer l'attribut `action` du formulaire de `contact.html`.

## SEO — ce qui est déjà en place

- 1 page par service avec title + meta description uniques, canonical, Open Graph, Twitter Cards
- JSON-LD : `Campground` (accueil + contact), `Service` (chaque page service), `BreadcrumbList` (toutes les pages)
- HTML sémantique, un seul `h1` par page, `alt` sur toutes les images
- `sitemap.xml`, `robots.txt`, `llm.txt` (référencement moteurs IA)
- Maillage interne dense (hébergements ↔ services ↔ accueil ↔ réservation)
- Images `.webp` avec dimensions explicites et `loading="lazy"` (hors hero)

## À FOURNIR / À VALIDER (pour le webdesigner)

### Indispensable avant mise en ligne
1. **Avis Google réels** — `avis.html` et section témoignages de `index.html` contiennent 3 avis factices marqués « à remplacer ». Copier de vrais avis de la fiche Google (prénom + note).
2. **Mentions légales** — compléter dans `mentions-legales.html` : forme juridique, SIRET, directeur de publication, hébergeur, crédits agence.
3. **Coordonnées GPS exactes** — le JSON-LD (index + contact) utilise les coordonnées du bourg de Damazan (44.2929, 0.2757). Remplacer par la position exacte du camping (clic droit sur la fiche Google Maps → copier les coordonnées).

### À valider avec le client
4. **Équipement des hébergements toilés** — literie fournie ou non dans tipis/bivouacs/amazone (marqué `[à confirmer]` sur les 3 pages).
5. **Conditions de pêche** — carte de pêche, no-kill, espèces (`lac-peche-baignade.html`).
6. **Restauration du soir** — jours et type de plats (`bar-petit-dejeuner.html`).
7. **Tarifs** — aucun tarif public sur l'ancien site (hors petit-déj 8 € et animaux 3 €). Si le client souhaite les afficher, ajouter un tableau tarifs sur chaque page hébergement.
8. **Sortie d'autoroute** — l'accès indique « A62 sortie 6 Damazan-Aiguillon » (`contact.html`) : à faire confirmer.

### Souhaitable
9. **Logo définitif** — un logo SVG (tipi + lac + soleil) a été créé (`assets/img/logo.svg`). À faire valider ou remplacer par un logo fourni par le client.
10. **Photos complémentaires** — souhaitées pour enrichir : intérieur des tipis/bivouacs/amazone, le bar, plats de la restauration du soir, photos de saison (couchers de soleil). Les 28 photos actuelles proviennent du site existant.
11. **Paiement en ligne** — mentionné comme « à venir » sur `reservation.html` : activer côté module Weebnb le moment venu, puis retirer la mention.

## Performance

- Une seule feuille CSS (~15 Ko), un seul JS (~2 Ko, `defer`), pas de framework
- Polices via Google Fonts avec `preconnect` + `display=swap`
- Animations en CSS, `prefers-reduced-motion` respecté
- Poids images : la plupart < 250 Ko. Pour gagner encore : recompresser les plus lourdes (`bivouac-terrasse-bois.webp`, `parc-arbore-bord-lac.webp`) à qualité 60.
