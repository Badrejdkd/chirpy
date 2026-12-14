// A4 — Une valeur dérivée, pas un état
//
// Leçon : une valeur que l'on peut calculer à partir des props ne va pas
// dans un état. On la calcule pendant le rendu (« you might not need state »).
// En français, 0 et 1 prennent le singulier : « 0 caractère », « 1 caractère ».

interface CharCountProps {
  text: string;
}

export function CharCount({ text }: CharCountProps) {
  const n = text.length;
  return (
    <span>
      {n} {n <= 1 ? "caractère" : "caractères"}
    </span>
  );
}
