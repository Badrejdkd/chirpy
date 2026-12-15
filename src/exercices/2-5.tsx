// 2.5 — Contrôlé ou non contrôlé ?
//
// - Contrôlé : React détient la valeur (value + onChange). Un rendu par frappe.
// - Non contrôlé : le navigateur détient la valeur. On la lit une seule fois, à
//   l'envoi, avec FormData. Le champ doit avoir un `name`.
//
// Lequel préférer ?
// - Ici, le NON CONTRÔLÉ suffit : on n'a besoin du texte qu'à l'envoi. Pas
//   d'état, pas de rendu à chaque frappe, moins de code.
// - Le CONTRÔLÉ devient nécessaire dès que l'écran dépend du texte pendant la
//   saisie : compteur de caractères, bouton désactivé, recherche en direct…
//   C'est le cas de NewPostForm dans Chirpy.

import type { FormEvent } from "react";

export function Form() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // get() peut renvoyer un fichier ou null : String() garantit une chaîne.
    const content = String(new FormData(form).get("content") ?? "");
    console.log(content);
    form.reset(); // le champ garde sa valeur dans le DOM : on le vide nous-mêmes
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Contenu <input name="content" defaultValue="" />
      </label>
      <button type="submit">OK</button>
    </form>
  );
}
