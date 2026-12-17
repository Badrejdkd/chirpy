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
Le backend stocke ses données en mémoire ; son redémarrage invalide les sessions.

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
