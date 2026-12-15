// 2.2 — Le bouton refusé par TypeScript
//
// L'erreur :
//   Type 'void' is not assignable to type 'MouseEventHandler<HTMLButtonElement> | undefined'.
//
// Ce qu'elle dit : onClick attend une FONCTION à appeler plus tard, au clic.
// Or onDelete(id) est un APPEL : il s'exécute tout de suite et son résultat
// (void, c'est-à-dire rien) est donné à onClick.
//
// En JavaScript pur, rien ne nous préviendrait : onDelete(id) serait appelé
// pendant le rendu, pour chaque ligne. Toutes les tâches seraient supprimées dès
// l'affichage, sans aucun clic.
//
// Correction : donner une fonction fléchée, qui appellera onDelete au clic.
//   onClick={onDelete(id)}        appelé pendant le rendu
//   onClick={() => onDelete(id)}  appelé au clic

interface TodoItemProps {
  id: string;
  text: string;
  onDelete: (id: string) => void;
}

export function TodoItem({ id, text, onDelete }: TodoItemProps) {
  return (
    <li>
      {text}
      <button type="button" onClick={() => onDelete(id)}>
        Supprimer
      </button>
    </li>
  );
}
