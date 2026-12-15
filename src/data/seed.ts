import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const chloe: User = {
  id: "u-3",
  username: "chloe",
  displayName: "Chloé Bernard",
  avatarUrl: "",
  bio: "UX designer, amatrice de typographie.",
};

const yassine: User = {
  id: "u-4",
  username: "yassine",
  displayName: "Yassine Amrani",
  avatarUrl: "",
  bio: "Étudiant M2, fan de TypeScript.",
};

export const users: User[] = [alice, bob, chloe, yassine];

// L'utilisateur connecté, en dur jusqu'au jour 4.
export const currentUser: User = yassine;

// Du plus récent au plus ancien, comme un vrai fil d'actualité.
export const posts: Post[] = [
  {
    id: "p-3",
    kind: "text",
    author: alice,
    content: "Rappel du jour : map retourne un tableau, forEach retourne undefined. Ma liste vide vient de comprendre.",
    createdAt: "2026-12-14T11:05:00Z",
    likes: 18,
    comments: 2,
    likedByMe: false,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: true,
  },
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: false,
  },
  {
    id: "p-4",
    kind: "text",
    author: chloe,
    content: "Une prop étroite vaut mieux qu'un objet entier. Mes composants respirent mieux depuis.",
    createdAt: "2026-12-13T17:45:00Z",
    likes: 25,
    comments: 4,
    likedByMe: true,
  },
  {
    id: "p-5",
    kind: "image",
    author: chloe,
    content: "La maquette de Chirpy, version papier, avant de la découper en composants.",
    imageUrl: "/images/maquette-chirpy.svg",
    imageAlt: "Croquis de la page Chirpy : un en-tête, une colonne de posts et une colonne de suggestions.",
    createdAt: "2026-12-12T15:20:00Z",
    likes: 31,
    comments: 6,
    likedByMe: false,
  },
  {
    id: "p-6",
    kind: "text",
    author: yassine,
    content: "Trois jours que je découpe des maquettes en composants. Je vois des PostCard partout, même dans le métro.",
    createdAt: "2026-12-11T10:00:00Z",
    likes: 12,
    comments: 1,
    likedByMe: false,
  },
];
