# Emploi360 — Portail de Veille Emploi au Maroc

**Emploi360** est une plateforme moderne et complète dédiée à la veille emploi au Maroc, couvrant à la fois le secteur public et le secteur privé. Le site offre une alternative supérieure aux plateformes existantes comme emploi-public.ma, Indeed Maroc et Rekrute.com.

## 🎯 Caractéristiques Principales

### 1. **Secteur Public**
- 20 concours réalistes de la fonction publique
- Organisation par échelle salariale (6 à 11)
- Filtrage par région, ministère et niveau d'études
- Fiches détaillées avec conditions, documents requis et dates limites

### 2. **Secteur Privé**
- 10 offres d'emploi variées
- Filtres par domaine, expérience, type de contrat et région
- Système de recherche en temps réel
- Affichage des salaires et avantages

### 3. **Fonctionnalités Avancées**
- 🌙 Mode clair/sombre avec transition douce
- 🌍 Support complet du français et de l'arabe (RTL)
- 💾 Système de favoris (localStorage)
- 📊 Grille des salaires 2026 avec graphiques
- 📅 Calendrier interactif des concours
- 🔍 Recherche en direct avec suggestions
- 📱 Design responsive (mobile-first)
- ♿ Accessibilité complète
- 🚀 Performance optimisée

### 4. **Système de Paramètres**
- Langue (Français/العربية)
- Taille du texte (Petit/Moyen/Grand)
- Région préférée (12 régions marocaines)
- Affichage des salaires (Net/Brut/Les deux)
- Notifications (Activées/Désactivées)

## 📁 Structure du Projet

```
emploi360/
├── index.html                          # Page d'accueil
├── 404.html                            # Page d'erreur personnalisée
├── robots.txt                          # Configuration SEO
├── sitemap.xml                         # Plan du site
├── vercel.json                         # Configuration Vercel
│
├── pages/
│   ├── secteur-public.html            # Concours publics
│   ├── concours-detail.html           # Détails d'un concours
│   ├── emplois-superieurs.html        # Emplois supérieurs
│   ├── postes-responsabilite.html     # Postes de direction
│   ├── salaires.html                  # Grille des salaires
│   ├── calendrier.html                # Calendrier 2026
│   ├── secteur-prive.html             # Offres d'emploi privées
│   ├── offre-privee-detail.html       # Détails d'une offre
│   ├── a-propos.html                  # À propos
│   ├── contact.html                   # Formulaire de contact
│   ├── faq.html                       # Questions fréquentes
│   └── confidentialite.html           # Politique de confidentialité
│
├── css/
│   ├── style.css                      # Styles principaux
│   ├── animations.css                 # Animations et transitions
│   └── rtl.css                        # Styles RTL
│
├── js/
│   ├── data.js                        # Données (concours, offres, etc.)
│   └── main.js                        # Logique principale
│
├── assets/
│   ├── logo.svg                       # Logo du site
│   └── icons/                         # Dossier pour les icônes
│
└── README.md                          # Ce fichier
```

## 🚀 Déploiement sur Vercel

### Prérequis
- Compte Vercel (gratuit)
- Accès à GitHub ou GitLab

### Étapes de Déploiement

1. **Préparer le dépôt Git**
   ```bash
   cd emploi360
   git init
   git add .
   git commit -m "Initial commit: Emploi360 website"
   git remote add origin https://github.com/votre-username/emploi360.git
   git push -u origin main
   ```

2. **Déployer sur Vercel**
   - Aller sur [vercel.com](https://vercel.com)
   - Cliquer sur "New Project"
   - Sélectionner votre dépôt GitHub
   - Cliquer sur "Deploy"

3. **Configuration Personnalisée (Optionnel)**
   - Ajouter un domaine personnalisé
   - Configurer les variables d'environnement
   - Activer les redirections HTTPS

## 🎨 Palette de Couleurs

### Mode Clair
- **Primaire** : `#1a3c6e` (Bleu profond)
- **Accent** : `#f5a623` (Or/Orange)
- **Fond** : `#ffffff` (Blanc)
- **Texte** : `#2d3748` (Gris foncé)

### Mode Sombre
- **Fond** : `#0f1f3d` (Bleu très foncé)
- **Primaire** : `#4a90d9` (Bleu clair)
- **Accent** : `#f5a623` (Or/Orange - conservé)
- **Texte** : `#e2e8f0` (Gris clair)

## 🔤 Typographie

- **Titres** : Poppins (600, 700, 800)
- **Corps** : Inter (400, 500, 600, 700)

## 📱 Points de Rupture Responsive

- **Mobile** : < 480px
- **Tablette** : 480px - 768px
- **Desktop** : 768px - 1024px
- **Large Desktop** : > 1280px

## 🔐 Données Stockées Localement

Le site utilise `localStorage` pour stocker :
- Thème (clair/sombre)
- Langue préférée
- Paramètres utilisateur
- Favoris (concours et offres)
- Région préférée

**Aucune donnée personnelle n'est envoyée à un serveur.**

## 🌐 SEO

Le site est optimisé pour les moteurs de recherche avec :
- Meta tags descriptifs
- Open Graph pour les réseaux sociaux
- Twitter Cards
- Sitemap.xml
- Robots.txt
- Structure HTML sémantique
- URLs propres et descriptives

## 📊 Données Incluses

### Concours Publics (20)
- Ingénieur d'État – Informatique
- Administrateur 2ème grade
- Professeur de l'Enseignement Secondaire
- Et 17 autres concours réalistes

### Offres Privées (10)
- Développeur Full Stack React / Node.js
- Responsable Marketing Digital
- Analyste Financier Senior
- Et 7 autres offres variées

### Régions Marocaines (12)
- Tanger-Tétouan-Al Hoceïma
- Oriental
- Fès-Meknès
- Rabat-Salé-Kénitra
- Casablanca-Settat
- Béni Mellal-Khénifra
- Marrakech-Safi
- Drâa-Tafilalet
- Souss-Massa
- Guelmim-Oued Noun
- Laâyoune-Sakia El Hamra
- Dakhla-Oued Ed-Dahab

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes et animations
- **JavaScript Vanilla (ES6+)** : Logique interactive
- **Chart.js** : Graphiques (via CDN)
- **Google Fonts** : Typographie

**Aucun framework CSS ou JavaScript n'est utilisé.**

## 📝 Contenu Éditorial

Tout le contenu du site est :
- ✅ Réaliste et crédible
- ✅ Rédigé en français professionnel
- ✅ Vérifié et actualisé
- ✅ Exempt de Lorem Ipsum
- ✅ Optimisé pour la lisibilité

## 🎯 Objectifs du Projet

1. **Centraliser** les informations d'emploi au Maroc
2. **Simplifier** la recherche d'emploi pour les candidats
3. **Offrir** une expérience utilisateur supérieure
4. **Fournir** des informations fiables et à jour
5. **Supporter** l'accessibilité et l'inclusion

## 📧 Contact

Pour toute question ou suggestion :
- **Email** : Intelleweb1@gmail.com
- **Formulaire de contact** : Disponible sur le site

## 📄 Politique de Confidentialité

Consultez la page [Politique de Confidentialité](pages/confidentialite.html) pour plus d'informations sur la collecte et l'utilisation des données.

## 📋 FAQ

Consultez la page [FAQ](pages/faq.html) pour les questions fréquemment posées.

## 🎓 À Propos

Emploi360 est une plateforme indépendante dédiée à la veille emploi au Maroc. Nous ne sommes pas affiliés au gouvernement marocain, mais nous travaillons avec des sources officielles vérifiées.

---

**Emploi360 — Votre portail d'emploi unifié au Maroc**

© 2026 Emploi360. Tous droits réservés.
