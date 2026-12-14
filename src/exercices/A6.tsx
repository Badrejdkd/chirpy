// A6 — La liste qui n'affiche rien
//
// Code de départ :
//   {tags.forEach((tag) => <li>#{tag}</li>)}
//
// 1. `forEach` retourne `undefined` : React n'a rien à afficher.
//    `map` retourne un tableau d'éléments.
// 2. Une fois `map` en place, la console affiche :
//    « Each child in a list should have a unique "key" prop. »
//    Chaque élément d'une liste a besoin d'une `key` stable et unique parmi
//    ses frères. Les tags sont uniques, donc le tag lui-même convient.

interface TagListProps {
  tags: string[];
}

export function TagList({ tags }: TagListProps) {
  return (
    <ul>
      {tags.map((tag) => (
        <li key={tag}>#{tag}</li>
      ))}
    </ul>
  );
}
