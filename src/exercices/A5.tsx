// A5 — Composer avec `children`
//
// Question : que dit TypeScript si on oublie `children` dans l'interface ?
// → <Panel title="…">…</Panel> est refusé : la propriété `children` n'existe pas
//   sur le type `PanelProps`. React passe toujours `children`, mais c'est à nous
//   de le déclarer.
//
// - `import type` est obligatoire pour un type seul (verbatimModuleSyntax).
// - ReactNode accepte texte, nombres, JSX, tableaux, null, false.

import type { ReactNode } from "react";
import { CharCount } from "./A4";

interface PanelProps {
  title: string;
  children: ReactNode;
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function PanelDemo() {
  return (
    <>
      <Panel title="À propos">
        <p>Dev front-end.</p>
      </Panel>

      <Panel title="Statistiques">
        <CharCount text="Bonjour" />
      </Panel>
    </>
  );
}
