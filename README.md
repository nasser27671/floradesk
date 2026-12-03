# FloraDesk 🌱

## Présentation

FloraDesk est une application web qui permet de gérer facilement l'inventaire d'une pépinière. Elle permet de suivre les plantes en stock, de gérer leurs informations et de consulter la météo d'une ville.

Le projet a été réalisé avec JavaScript Vanilla, HTML et Tailwind CSS.

## Fonctionnalités

### Gestion des plantes
- Afficher les plantes depuis un fichier JSON.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Afficher une alerte lorsque le stock est inférieur ou égal à 5.

### Tableau de bord
- Afficher le nombre total de références.
- Calculer la quantité totale des plantes.
- Calculer la valeur totale de l'inventaire en DH.

### Recherche et organisation
- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les plantes par nom, prix ou quantité.
- Afficher un message lorsqu'aucun résultat n'est trouvé.

### Météo
- Rechercher une ville.
- Afficher la température actuelle.
- Consulter les informations sur le vent et les précipitations.
- Afficher un conseil simple pour l'entretien des plantes.

## Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript Vanilla (ES6+)
- Fetch API
- Open-Meteo API
- JSON
- Git et GitHub

## Structure du projet

```text
FloraDesk/
├── index.html
├── plants.json
├── tailwind.config.js
├── js/
│   ├── plants.js
│   ├── script.js
│   ├── utils.js
│   └── weather.js
└── README.md
```