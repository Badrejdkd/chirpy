// A3 — Typer les props d'un Button
//
// - Une prop optionnelle absente vaut `undefined` : onClick={undefined} est
//   valide sur un <button>, pas besoin de valeur par défaut.
// - `type="button"` évite qu'un bouton placé dans un <form> ne soumette le formulaire.
// - <Button label="OK" variant="warning" /> est refusé à la compilation :
//   Type '"warning"' is not assignable to type '"primary" | "danger"'.
//   L'union de littéraux restreint les valeurs possibles et documente l'API.

interface ButtonProps {
  label: string;
  variant: "primary" | "danger";
  onClick?: () => void;
}

export function Button({ label, variant, onClick }: ButtonProps) {
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}

// Preuve que "warning" est refusé : si le type l'acceptait,
// `@ts-expect-error` deviendrait inutile et `npm run build` échouerait.
export function ButtonDemo() {
  return (
    <>
      <Button label="Enregistrer" variant="primary" />
      <Button label="Supprimer" variant="danger" onClick={() => console.log("supprimé")} />
      {/* @ts-expect-error "warning" ne fait pas partie de l'union "primary" | "danger" */}
      <Button label="OK" variant="warning" />
    </>
  );
}
