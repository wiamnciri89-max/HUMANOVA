# HUMANOVA

## Présentation
Musée numérique des réussites de l’Humanité (2006–2046).
## Fonctionnalités
- Salles et collections thématiques
- Fiches d’inventions
- Recherche et filtres
- Plan interactif 3D (Three.js)
- Observatoire statistique
- Quiz pédagogique
## Technologies
HTML, CSS, JavaScript, Three.js, PHP, MySQL.
Environnement local : WAMP (Windows).
## Prérequis
- Windows + WAMP
- Navigateur récent avec WebGL pour la vue 3D
- Git
## Installation locale
1. Cloner le dépôt dans le dossier www de WAMP.
2. Démarrer Apache et MySQL.
3. Créer la base humanova.
4. Importer database/humanova.sql.
5. Copier config.example.php vers la configuration locale
 et renseigner les paramètres locaux.
6. Ouvrir http://localhost/humanova/.
## Mode frontend autonome
Les pages peuvent utiliser les fichiers JSON de frontend/data
pour fonctionner avant la disponibilité des API.
## API
Documenter pour chaque endpoint : méthode, URL, paramètres,
exemple de réponse JSON, codes d’erreur.
## Structure du projet
Voir l’arborescence dans le cahier des charges.
## RGPD et confidentialité
Décrire les données réellement collectées, finalités,
durées, destinataires et contact. Ne pas ajouter de traceur
non nécessaire sans analyse et consentement appropriés.
## Équipe
Indiquer les membres, rôles et contributions.
## Sources et crédits
Lister les sources des contenus, images, modèles 3D et licences.

# HUMANOVA

Musée numérique des réussites de l'Humanité (2006–2046), réalisé pour la 20e édition de la Nuit de l'Info 2026.

## Fonctionnalités
- Salles thématiques et catalogue filtrable (recherche, catégorie, statut réel/prospectif, période)
- Distinction éditoriale systématique entre faits avérés (2006–2026) et projections (2027–2046)
- Plan architectural interactif en 3D (Three.js) avec alternative HTML accessible
- Observatoire statistique (Chart.js) et Quiz pédagogique 100 % côté client

## Installation locale (WAMP)
1. Copier le dossier `HUMANOVA` dans `C:\wamp64\www\humanova\`.
2. Démarrer Apache et MySQL via WAMP.
3. Importer `database/humanova.sql` dans phpMyAdmin (facultatif en mode frontend autonome).
4. Ouvrir `http://localhost/humanova/frontend/index.html`.