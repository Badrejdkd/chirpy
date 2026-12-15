import type { Post, SortMode } from "../types";

// Fonctions pures : elles renvoient un nouveau tableau (ou le même, inchangé)
// et ne modifient jamais celui qu'on leur donne.

/** Garde les posts dont le texte contient la recherche, sans tenir compte de la casse. */
export function filterPosts(posts: Post[], query: string): Post[] {
  const search = query.trim().toLowerCase();
  if (search === "") {
    return posts;
  }
  return posts.filter((post) => post.content.toLowerCase().includes(search));
}

/** Trie les posts : les plus récents d'abord, ou les plus likés d'abord. */
export function sortPosts(posts: Post[], mode: SortMode): Post[] {
  // toSorted() renvoie une copie triée. sort() trierait le tableau reçu,
  // donc muterait l'état de App.
  if (mode === "popular") {
    return posts.toSorted((a, b) => b.likes - a.likes);
  }
  return posts.toSorted((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}
