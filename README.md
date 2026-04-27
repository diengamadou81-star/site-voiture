# 🚗 Auto Prestige — Site vitrine automobile de luxe

Site vitrine moderne pour la vente de véhicules de prestige, construit avec **Vite + React 18**, **Tailwind CSS v3** et **Framer Motion**. Déployable en zéro configuration sur **Vercel**.

---

## ✨ Fonctionnalités

- **Design luxe sombre** — Palette noir profond + accent or (#D4A017), glassmorphism, grain texture CSS
- **Animations Framer Motion** — Transitions de pages fluides, révélations au scroll, parallaxe hero
- **4 pages complètes** — Accueil, Catalogue (filtrable), Fiche détail, Contact
- **15 véhicules mocqués** — BMW, Mercedes, Audi, Tesla, Porsche, Peugeot, VW, Renault, Toyota
- **Filtres en temps réel** — Marque, type, carburant, année, budget (slider)
- **Formulaire de contact** — Validation côté client, toast de confirmation, pré-rempli depuis la fiche
- **Responsive mobile-first** — 1 col mobile / 2 tablette / 3 desktop
- **Accessibilité de base** — aria-labels, alt sur images, focus visible, rôles sémantiques
- **SPA routing** — Refresh géré par `vercel.json`

---

## 🚀 Installation et démarrage

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-username/auto-prestige.git
cd auto-prestige

# 2. Installer les dépendances
npm install

# 3. Lancer en développement
npm run dev
# → http://localhost:5173

# 4. Build de production
npm run build

# 5. Prévisualiser le build
npm run preview
```

> **Node.js 18+** requis.

---

## 📁 Structure du projet

```
auto-prestige/
├── public/
│   └── favicon.svg              # Icône de l'onglet
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation fixe + menu mobile
│   │   ├── Hero.jsx              # Section plein écran avec parallaxe
│   │   ├── CarCard.jsx           # Carte glassmorphism d'un véhicule
│   │   ├── CarGrid.jsx           # Grille responsive de CarCards
│   │   ├── FilterBar.jsx         # Filtres marque/type/carburant/prix
│   │   ├── ContactForm.jsx       # Formulaire avec validation + toast
│   │   └── Footer.jsx            # Pied de page avec coordonnées
│   ├── data/
│   │   └── cars.js               # 15 véhicules mocqués
│   ├── pages/
│   │   ├── Home.jsx              # Accueil : Hero + vedettes + avantages + stats
│   │   ├── Catalogue.jsx         # Catalogue filtrable en temps réel
│   │   ├── Detail.jsx            # Fiche complète + galerie + formulaire
│   │   └── Contact.jsx           # Page contact + coordonnées + Maps
│   ├── App.jsx                   # Router + AnimatePresence
│   ├── main.jsx                  # Point d'entrée React
│   └── index.css                 # Styles globaux + utilitaires
├── index.html                    # HTML racine + Google Fonts
├── tailwind.config.js            # Config Tailwind avec palette or
├── postcss.config.js
├── vite.config.js
├── vercel.json                   # Rewrites SPA pour Vercel
├── package.json
└── README.md
```

---

## ☁️ Déploiement sur Vercel

### Option 1 — Via l'interface Vercel (recommandé)

1. Pousser le code sur GitHub
2. Aller sur [vercel.com/new](https://vercel.com/new)
3. Importer le dépôt GitHub
4. **Zéro configuration requise** — Vercel détecte automatiquement Vite
5. Cliquer sur **Deploy** ✅

Le fichier `vercel.json` gère automatiquement le routing SPA (refresh sur `/voiture/:id` fonctionne).

### Option 2 — Via la CLI Vercel

```bash
npm install -g vercel
vercel
# Suivre les instructions interactives
```

---

## 🛠️ Stack technique

| Technologie | Version | Usage |
|---|---|---|
| React | 18 | Framework UI |
| Vite | 5 | Bundler & dev server |
| Tailwind CSS | 3 | Styling utility-first |
| React Router DOM | 6 | Routing SPA |
| Framer Motion | 11 | Animations & transitions |
| Lucide React | 0.344 | Icônes SVG |

---

## 🎨 Système de design

**Palette**
- Noir profond : `#0a0a0a`
- Anthracite : `#2a2a2a`
- Or principal : `#D4A017`
- Or clair : `#E8B830`

**Typographie**
- Titres : *Playfair Display* (serif élégant)
- Corps : *DM Sans* (sans-serif moderne)

**Composants clés**
- `.glass-card` — Glassmorphism sombre avec hover gold
- `.btn-gold` — Bouton CTA or avec shimmer
- `.btn-outline-gold` — Bouton contour or
- `.badge-gold` — Pill/tag doré
- `.gold-line` — Séparateur dégradé or
- `.mesh-bg` — Fond gradient mesh sombre
- `.input-dark` — Champ de formulaire sombre

---

## 📝 Personnalisation

### Modifier les véhicules
Éditez `src/data/cars.js` pour ajouter, modifier ou supprimer des voitures. Le format est documenté en commentaires dans le fichier.

### Changer les couleurs
Dans `tailwind.config.js`, modifiez la palette `gold` et dans `src/index.css`, mettez à jour la variable `--gold`.

### Ajouter un backend
Le formulaire de contact est côté client uniquement. Pour connecter un vrai backend, remplacez la simulation dans `ContactForm.jsx` (timeout dans `handleSubmit`) par un vrai `fetch()` vers votre API.

---

## 📄 Licence

MIT — Libre d'utilisation, modification et distribution.

---

*Conçu avec ❤️ — Auto Prestige © 2025*
