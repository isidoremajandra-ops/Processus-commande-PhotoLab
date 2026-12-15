# Photolab Guadeloupe – Refonte de la section « Comment commander en ligne ? »

Projet BUT MMI 2 – cours **R3.12 Développement Front et Intégration**.
Composant web accessible et responsive en HTML5, CSS3 et JavaScript natif (aucun framework, aucune bibliothèque).

## Objectif
Reprendre la section des trois étapes du site [photolabguadeloupe.com](https://photolabguadeloupe.com/) (Commander, Payer, Récupérer) et l'améliorer en gardant l'identité graphique : coloré, lumineux, joyeux.

## Analyse de l'existant (capture d'écran)
- Bandes horizontales jaune, orange, rose, violet, bleu au-dessus d'un fond bleu cyan.
- Titres rouges en majuscules, fond blanc lumineux avec transparence et effet « bokeh ».
- Papillon multicolore, icônes rondes colorées, trois étapes reliées par des flèches.
- Points faibles : textes blancs très petits sur fond cyan (contraste insuffisant), peu de hiérarchie, aucune interaction.

## Les trois améliorations
1. **Hiérarchie visuelle** : cartes blanches lisibles, titres rouges, numéros 01/02/03, texte foncé sur fond clair.
2. **Interaction JavaScript** : « En savoir plus » ouvre/ferme un complément d'information (`aria-expanded`, `aria-controls`).
3. **Responsive** : 3 colonnes alignées avec flèches sur ordinateur, empilement vertical sous 800 px (flèches masquées).

## Accessibilité
- Balises sémantiques : `main`, `section`, `ol`/`li`, titres `h2`/`h3`.
- Navigation clavier : lien d'évitement, boutons natifs, focus visible.
- ARIA : `aria-expanded`, `aria-controls`, `aria-hidden` sur les éléments décoratifs.
- Contrastes : texte foncé sur fond blanc, titres rouges `#d0021b`, orange et vert assombris pour les icônes.
- `prefers-reduced-motion` : transitions désactivées.

## Structure
```
photolab-redesign/
├── index.html
├── css/style.css
├── js/main.js
├── img/
└── README.md
```

## Ouvrir le projet dans Visual Studio Code
1. Décompressez le ZIP, puis **Fichier > Ouvrir le dossier** et choisissez `photolab-redesign`.
2. Installez l'extension **Live Server** (Ritwick Dey) dans l'onglet Extensions.
3. Clic droit sur `index.html` > **Open with Live Server** (ou bouton « Go Live » en bas à droite).
4. La page s'ouvre sur `http://127.0.0.1:5500` et se rafraîchit à chaque enregistrement.

Astuce : testez le responsive avec les outils de développement du navigateur (F12, icône mobile).

## Remarques
- La police Nunito vient de Google Fonts ; hors connexion, Trebuchet MS / Arial prennent le relais.
- Le papillon et les icônes sont des SVG dessinés pour ce projet (aucun code ni visuel copié du site original).
- Projet étudiant, non officiel, à but pédagogique.

Auteure : Majandra – BUT MMI, IUT de Saint-Claude (Université des Antilles).
