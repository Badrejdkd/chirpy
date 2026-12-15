// 2.1 — Le compteur qui ne compte pas
//
// Pourquoi « +3 (1) » et pas « +3 (3) » ?
// - `count` est une constante : pendant tout le rendu, elle vaut 0.
//   Les trois lignes demandent donc la même chose : setCount(0 + 1).
// - setCount ne change pas `count` tout de suite : il demande à React un
//   nouveau rendu, avec la nouvelle valeur.
//
// Correction : donner une fonction au setter. React les met en file et passe à
// chacune le résultat de la précédente : 0 → 1 → 2 → 3.
//
// Règle : si la nouvelle valeur dépend de l'ancienne, écrire setX(prev => …).

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return (
    <button type="button" onClick={addThree}>
      +3 ({count})
    </button>
  );
}
