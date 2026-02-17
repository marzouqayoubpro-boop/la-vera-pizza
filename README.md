# La Vera Pizza - Site Vitrine Restaurant Italien

Site vitrine pour La Vera Pizza, restaurant italien authentique à Paris. Design sombre et élégant avec accents dorés.

## Structure du projet

```
Restaurant italien/
├── index.html              # Page d'accueil
├── data.json               # Données menu, témoignages, équipe
├── robots.txt              # SEO
├── sitemap.xml             # SEO
├── assets/
│   ├── css/
│   │   ├── style.css       # Styles principaux
│   │   ├── responsive.css  # Media queries
│   │   └── animations.css  # Animations
│   ├── js/
│   │   ├── main.js         # Navigation, loader, scroll, cookies
│   │   ├── menu.js         # Chargement menu depuis data.json
│   │   └── cart.js         # Système de panier
│   └── images/
│       ├── hero/           # Images hero
│       ├── pizzas/         # Photos des pizzas
│       ├── team/           # Photos de l'équipe
│       └── gallery/        # Photos galerie
├── pages/
│   ├── about.html          # À Propos
│   ├── menu.html           # Carte complète
│   ├── reservation.html    # Formulaire réservation
│   ├── gallery.html        # Galerie photos
│   ├── contact.html        # Contact + carte
│   ├── mentions.html       # Mentions légales
│   └── privacy.html        # Politique de confidentialité
└── images/                 # Images existantes (hero)
```

## Fonctionnalités

- Menu dynamique chargé depuis data.json avec filtres par catégorie
- Panier d'achat avec persistance localStorage
- Formulaire de réservation avec validation
- Formulaire de contact
- Galerie photos avec filtres
- Animations au scroll (Intersection Observer)
- Compteurs animés
- Bannière cookies
- Notifications toast
- Design responsive (mobile, tablette, desktop)
- Accessibilité (ARIA, skip-link, focus visible)
- SEO (meta tags, Open Graph, Schema.org JSON-LD)

## Images à ajouter

Le site fonctionne sans images (placeholders intégrés), mais pour un rendu optimal :
- `assets/images/pizzas/` : photos des pizzas (margherita.jpg, napolitana.jpg, etc.)
- `assets/images/team/` : photos de l'équipe (giovanni.jpg, marco.jpg, elena.jpg)
- `assets/images/gallery/` : photos du restaurant

## Technologies

- HTML5, CSS3, JavaScript Vanilla
- Google Fonts (Montserrat, Poppins)
- Pas de dépendances externes
