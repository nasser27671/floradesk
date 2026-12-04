# FloraDesk 🌱

## Présentation

FloraDesk est une application web de gestion de pépinière. Elle permet de gérer les plantes, suivre les stocks et consulter les conditions météorologiques d'une ville.

Le projet utilise des données externes pour aider à mieux gérer les plantes et anticiper les besoins en arrosage.

## Fonctionnalités

- Afficher la liste des plantes.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante.
- Afficher une alerte lorsque le stock est faible (5 plantes ou moins).
- Consulter les statistiques de l'inventaire.
- Rechercher des plantes par nom.
- Filtrer les plantes par catégorie.
- Trier les plantes par nom, prix ou quantité.
- Consulter la météo d'une ville.
- Afficher des conseils selon les conditions météorologiques.
- Sauvegarder les plantes et la dernière ville recherchée avec LocalStorage.

## Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript (ES6 Modules)
- LocalStorage
- Open-Meteo API
- JSON

## Structure du projet

```text
FloraDesk/
│
├── index.html
├── plants.json
├── tailwind.config.js
├── README.md
│
└── js/
    ├── plants.js
    ├── script.js
    ├── utils.js
    └── weather.js
```


