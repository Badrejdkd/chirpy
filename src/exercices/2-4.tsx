// 2.4 — L'état en trop
//
// Les deux anti-patterns :
// 1. Copier une prop dans un état : useState(posts) ne lit `posts` qu'au PREMIER
//    rendu. Quand le parent ajoute un post, `results` garde l'ancienne liste.
// 2. Stocker une valeur dérivée : `results` se calcule à partir de `posts` et de
//    `query`. La stocker oblige à la tenir à jour à la main partout, et le
//    moindre oubli désynchronise l'écran.
//
// Correction : un seul état, `query`. La liste filtrée est une simple constante,
// recalculée à chaque rendu : elle suit donc toujours `posts` et `query`.

import { useState } from "react";
import type { ChangeEvent } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");

  const results = posts.filter((p) => p.content.includes(query)); // dérivé : pas d'état

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
  }

  return (
    <>
      <label>
        Rechercher <input value={query} onChange={handleChange} />
      </label>
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.content}</li>
        ))}
      </ul>
    </>
  );
}
