# Chirpy — TP Jour 4

Mini réseau social React / TypeScript, avec React Router et TanStack Query.

## Démarrage

Dans un premier terminal PowerShell :
    cd backend
    npm install
    $env:DELAY_MS=400
    npm run dev

Dans un second terminal :
    cd frontend
    npm install
    Copy-Item .env.example .env.local
    npm run dev

Ouvrir http://localhost:5173 (adresse autorisée par le CORS du backend).
Se connecter avec alice / alice123 ou bob / bob123, ou créer un compte.
Aucun token à copier : la session est restaurée après actualisation.
Le backend conserve les données dans backend/data/chirpy.sqlite. Les comptes, posts,
likes et favoris survivent aux redémarrages. Les sessions restent valides pendant
7 jours, à condition de conserver la même base et le même JWT_SECRET.

## Pages et fonctionnalités

- /feed : fil protégé, recherche, tri, favoris et création de posts.
- /login : connexion et retour à la page demandée.
- /register : validation Zod par champ, erreurs serveur et connexion automatique.
- /profile/:username : posts de l'auteur, bio, nombre de posts et likes reçus.
- Page 404, liens actifs et déconnexion sur une réponse 401 authentifiée.

Le fil et le profil utilisent la même query ["posts"]. La création invalide cette
query : le nouveau post apparaît donc aussi sur le profil sans recharger.
Le cache est vidé à chaque connexion, inscription et déconnexion pour ne pas
conserver les likes ou favoris de l'utilisateur précédent.

## Vérifications

Dans frontend : npm run build et npm run lint.
Parcours manuels : accès protégé, mauvais mot de passe, connexion, F5,
déconnexion/changement d'utilisateur, retour au profil demandé, inscription
invalide et doublon, création d'un post visible sur son profil.

## Stockage SQLite

Node.js 24 ou plus est nécessaire. La base est créée automatiquement au démarrage.
Les comptes de démonstration sont insérés seulement à la première initialisation.
Le fichier SQLite et ses fichiers annexes sont exclus de Git.

DB_PATH permet de choisir un autre fichier ; par défaut le chemin est toujours
backend/data/chirpy.sqlite, quel que soit le dossier depuis lequel le serveur démarre.
Pour sauvegarder, arrêter le backend et copier le dossier backend/data.

Les comptes créés avec l'ancien stockage en mémoire ne sont pas importés :
les recréer une fois après cette migration. Le token reste dans le localStorage
du navigateur ; les comptes et les hashes de mots de passe sont dans SQLite.

Tests de persistance : dans backend, exécuter npm test.
