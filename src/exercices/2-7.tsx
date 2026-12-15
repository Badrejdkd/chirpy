// 2.7 — Le bug de key={index}
//
// Ce qu'on voit en supprimant « Apprendre React » : c'est « Se reposer » qui
// disparaît de l'écran. « Apprendre React » est toujours là !
//
// Explication :
// - La key sert à React pour reconnaître un élément d'un rendu à l'autre.
// - Avant : keys 0, 1, 2. Après : keys 0, 1. React en conclut que la ligne 2 a
//   été supprimée, et garde les lignes 0 et 1 avec leurs <input> existants.
// - Ces <input> sont non contrôlés : `defaultValue` ne compte qu'à la création,
//   ils gardent donc leur ancien texte.
// - Les données, elles, sont justes. Seul l'affichage ment : le bouton à côté de
//   « Apprendre React » supprime en réalité « Finir le TP ».
//
// Correction : une key qui vient de la donnée et la suit partout, t.id.

import { useState } from "react";

export function Todos() {
  const [todos, setTodos] = useState([
    { id: "a", text: "Apprendre React" },
    { id: "b", text: "Finir le TP" },
    { id: "c", text: "Se reposer" },
  ]);

  function remove(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          <input aria-label="Tâche" defaultValue={t.text} />
          <button type="button" onClick={() => remove(t.id)}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}
