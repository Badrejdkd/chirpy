// 2.3 — Le like qui ne s'affiche pas
//
// Pourquoi rien ne change à l'écran ?
// - `like.byMe = …` modifie l'objet existant : c'est une mutation.
// - setLike(like) redonne ensuite à React le MÊME objet. React compare les
//   références (Object.is) : même référence, donc « rien n'a changé », donc pas
//   de nouveau rendu.
// - Les données ont pourtant bien changé en mémoire : si un autre état provoque
//   un rendu plus tard, le cœur se met à jour d'un coup.
//
// Correction : créer un NOUVEL objet à partir de l'ancien, sans y toucher.

import { useState } from "react";

export function LikeButton() {
  const [like, setLike] = useState({ count: 0, byMe: false });

  function toggle() {
    setLike((prev) => ({
      byMe: !prev.byMe,
      count: prev.byMe ? prev.count - 1 : prev.count + 1,
    }));
  }

  return (
    <button type="button" aria-pressed={like.byMe} onClick={toggle}>
      {like.byMe ? "♥" : "♡"} {like.count}
    </button>
  );
}
