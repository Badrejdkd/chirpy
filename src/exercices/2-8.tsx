// 2.8 — Lever l'état
//
// Où mettre l'état ? Dans l'ancêtre commun le plus proche de ceux qui le lisent.
// Ici Sum doit lire a ET b, mais un composant ne peut pas lire l'état de son
// voisin. On remonte donc a et b dans un parent, Counters :
// - les valeurs descendent par les props (value, a, b) ;
// - les demandes de changement remontent par un callback (onIncrement).
//
// CounterA et CounterB n'ont plus d'état et deviennent identiques : un seul
// composant Counter suffit. La somme est dérivée : pas d'état pour elle.

import { useState } from "react";

interface CounterProps {
  value: number;
  onIncrement: () => void;
}

export function Counter({ value, onIncrement }: CounterProps) {
  return (
    <button type="button" onClick={onIncrement}>
      {value}
    </button>
  );
}

interface SumProps {
  a: number;
  b: number;
}

export function Sum({ a, b }: SumProps) {
  return <p>Somme : {a + b}</p>;
}

export function Counters() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter value={a} onIncrement={() => setA((prev) => prev + 1)} />
      <Counter value={b} onIncrement={() => setB((prev) => prev + 1)} />
      <Sum a={a} b={b} />
    </>
  );
}
