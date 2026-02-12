# 🍕 Bella Napoli - Site Vitrine Pizzeria

Site vitrine moderne et élégant pour une pizzeria italienne, avec animations au scroll et effets interactifs.

## ✨ Fonctionnalités

- **Hero animé** avec pizza flottante réagissant au scroll et au mouvement de la souris
- **Animations au scroll** subtiles sur toutes les sections
- **Menu filtrable** par catégorie (Classiques, Spéciales, Végétariennes)
- **Hover effects** sophistiqués sur les cartes du menu
- **Design responsive** optimisé pour mobile et desktop
- **Thème sombre** avec accents orange (#e85d04)

## 📁 Structure du projet

```
Restaurant italien/
│
├── index.html          # Page principale
├── css/
│   └── style.css      # Tous les styles
├── js/
│   └── main.js        # Animations et interactions
└── images/            # Vos images à ajouter ici
    ├── pizza-hero.png         # Pizza principale (OBLIGATOIRE)
    ├── chef.jpg              # Photo du chef/restaurant
    ├── margherita.jpg        # Photos des pizzas
    ├── regina.jpg
    ├── napolitaine.jpg
    ├── quattro-formaggi.jpg
    ├── diavola.jpg
    ├── prosciutto.jpg
    ├── vegetariana.jpg
    ├── funghi.jpg
    └── caprese.jpg
```

## 🖼️ Images à ajouter

### Image obligatoire :
- **pizza-hero.png** : Votre pizza PNG avec fond transparent (pour le hero)
  - Recommandé : 800x800px minimum
  - Format : PNG avec transparence

### Images suggérées :
- **chef.jpg** : Photo du restaurant, du chef ou de l'ambiance (600x800px)
- **Photos des pizzas** : 9 photos pour le menu (600x600px minimum)

> **Note** : Si vous n'avez pas encore toutes les images, le site s'affichera quand même. Vous pourrez les ajouter progressivement.

## 🚀 Comment utiliser

1. **Ajoutez votre pizza PNG** :
   ```
   Placez votre image dans : images/pizza-hero.png
   ```

2. **Ouvrez le fichier** :
   ```
   Double-cliquez sur index.html
   ```

3. **Ajoutez vos images** progressivement dans le dossier `images/`

## 🎨 Personnalisation

### Couleurs (dans css/style.css) :
```css
:root {
    --bg-dark: #0a0a0a;           /* Fond principal */
    --accent-orange: #e85d04;      /* Couleur d'accent */
    --text-cream: #f5f3f0;         /* Texte principal */
}
```

### Textes :
Modifiez directement dans `index.html` :
- Nom du restaurant (ligne 18, 22, etc.)
- Contenu des sections
- Pizzas du menu
- Coordonnées

## ✨ Effets spéciaux

### Pizza flottante :
- **Scroll** : La pizza tourne et se déplace avec le scroll
- **Souris** : Suit légèrement le mouvement de la souris dans le hero

### Menu :
- **Hover** : Les cartes s'élèvent avec une lueur orange
- **Filtres** : Cliquez sur les boutons pour filtrer par catégorie

### Easter Egg :
- **Triple-clic sur le logo** : Toutes les pizzas tournent ! 🎉

## 📱 Responsive

Le site est entièrement responsive et s'adapte automatiquement :
- Desktop (1200px+)
- Tablette (768px - 1199px)
- Mobile (< 768px)

## 🛠️ Technologies utilisées

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript Vanilla (Intersection Observer API)
- Google Fonts (Playfair Display, Poppins)

## 📝 À faire

- [ ] Ajouter votre pizza PNG principale
- [ ] Ajouter les photos des pizzas
- [ ] Personnaliser les textes (nom, adresse, horaires)
- [ ] Intégrer Google Maps dans la section contact
- [ ] Ajouter vos liens réseaux sociaux

## 💡 Conseils

- Pour de meilleures performances, optimisez vos images avant de les ajouter (compressez-les)
- Utilisez des images de bonne qualité pour un rendu professionnel
- Les images PNG avec fond transparent fonctionnent mieux pour la pizza du hero

---

**Développé avec Claude Code** 🤖
