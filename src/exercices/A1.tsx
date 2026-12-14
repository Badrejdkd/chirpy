// A1 — Corriger 3 bugs
//
// Code de départ :
//   function post({ content }) {
//     return <div class="post">{content}</div>;
//   }
//
// 1. `post` en minuscule : JSX le prend pour une balise HTML <post>.
//    Un composant s'écrit en PascalCase → `Post`.
// 2. `class` est un mot-clé JS : en JSX, c'est `className`.
// 3. Props non typées : en mode strict, TypeScript refuse un paramètre
//    implicitement `any`. On écrit une interface dédiée.

interface PostProps {
  content: string;
}

export function Post({ content }: PostProps) {
  return <div className="post">{content}</div>;
}
