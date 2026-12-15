export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string; // chaîne vide = pas d'image, on affichera les initiales
  bio: string;
}

// Champs communs à tous les posts (non exporté : on manipule toujours un Post).
interface BasePost {
  id: string;
  author: User;
  content: string;
  createdAt: string; // date ISO 8601, ex. "2026-12-14T08:30:00Z"
  likes: number;
  comments: number;
  likedByMe: boolean; // est-ce que l'utilisateur connecté a liké ce post ?
}

export interface TextPost extends BasePost {
  kind: "text";
}

export interface ImagePost extends BasePost {
  kind: "image";
  imageUrl: string;
  imageAlt: string;
}

// Union discriminée sur `kind` : TypeScript n'autorise `post.imageUrl`
// qu'après avoir vérifié `post.kind === "image"`.
export type Post = TextPost | ImagePost;

// Les deux façons de trier le fil. Une union plutôt qu'un string :
// une faute de frappe ("populaire") devient une erreur de compilation.
export type SortMode = "recent" | "popular";
