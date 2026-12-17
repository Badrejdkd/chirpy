# Chirpy — backend

Backend Express + TypeScript du fil rouge Chirpy (cours React JS — M2 MBDS).
Données persistantes dans data/chirpy.sqlite, avec SQLite intégré à Node.js 24.

Basé sur le backend fourni par le cours, avec les routes dont le TP3 (partie 4) a besoin : suppression, édition et favoris.

```bash
npm install
DELAY_MS=400 npm run dev          # Git Bash / macOS / Linux
$env:DELAY_MS=400; npm run dev    # PowerShell
```

Le serveur écoute sur `http://localhost:3001` et n'accepte que l'origine `http://localhost:5173` (CORS).

Comptes du seed : `alice / alice123`, `bob / bob123`, `charlie / charlie123`.

## Routes

`🔒` = header `Authorization: Bearer <token>` obligatoire. Les erreurs ont la forme `{ "error": "message" }`.

| Méthode | Route | Corps | Réponse |
| --- | --- | --- | --- |
| GET | `/health` | | `{ status: "ok" }` |
| POST | `/auth/register` | `{ username, password, displayName }` | `201 { token, user }` |
| POST | `/auth/login` | `{ username, password }` | `{ token, user }` |
| GET | `/auth/me` 🔒 | | `PublicUser` |
| GET | `/users/:id` | | `PublicUser` |
| GET | `/posts` | | `PostView[]`, du plus récent au plus ancien |
| GET | `/posts/:id` | | `PostView` |
| POST | `/posts` 🔒 | `{ content }` (1 à 280 caractères) | `201 PostView` |
| PATCH | `/posts/:id` 🔒 | `{ content }` | `PostView` — auteur uniquement, sinon `403` |
| DELETE | `/posts/:id` 🔒 | | `204` — auteur uniquement, sinon `403` |
| POST | `/posts/:id/like` 🔒 | | `PostView` (bascule) |
| POST | `/posts/:id/bookmark` 🔒 | | `PostView` (bascule) |

```ts
interface PublicUser { id: string; username: string; displayName: string; bio: string; createdAt: string }

interface PostView {
  id: string;
  author: PublicUser;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;      // false si anonyme
  bookmarkedByMe: boolean; // false si anonyme
}
```

## Base de données

Le module utilisé est [node:sqlite](https://nodejs.org/download/release/v24.12.0/docs/api/sqlite.html).
Aucun serveur de base de données séparé à installer.
Node 24 peut afficher un avertissement ExperimentalWarning pour ce module.

Tables : users (comptes et hashes), posts, likes, bookmarks et metadata
(marqueur d'initialisation). Les noms d'utilisateur sont uniques sans distinction
de casse. Les requêtes utilisent des paramètres et les clés étrangères assurent
la suppression des réactions lorsqu'un post est supprimé.

Le seed est transactionnel et exécuté une seule fois, même si tous les posts
sont supprimés ensuite. Les identifiants utilisateurs et les sessions JWT sont
donc conservés après redémarrage. Garder le même JWT_SECRET pour que les sessions
existantes restent valides (durée : 7 jours).

Variables facultatives :
- DB_PATH : chemin de la base SQLite (un chemin relatif est relatif au terminal).
- JWT_SECRET : secret de signature des sessions.
- PORT : port HTTP (3001 par défaut).
- DELAY_MS : latence artificielle du TP.

La base locale et les fichiers WAL/SHM ne sont pas versionnés. Pour une sauvegarde,
arrêter le serveur et copier le dossier data. Ne pas supprimer la base pour un
redémarrage ordinaire.

## Vérification

npm test compile le backend puis lance un test HTTP sur une base temporaire :
inscription, doublon, mauvais mot de passe, accès interdit, création, modification,
likes, favoris, redémarrages, conservation du token et suppression en cascade.
La base de l'application n'est pas utilisée par ce test.
