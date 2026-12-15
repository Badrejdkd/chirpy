// 2.6 — Le « 0 » qui s'affiche
//
// Pourquoi la page affiche-t-elle « 0 » ?
// - `a && b` renvoie `a` quand `a` est « falsy ». Donc 0 && <Badge /> vaut 0.
// - React n'affiche rien pour false, null et undefined, mais 0 est un nombre :
//   il l'affiche.
//
// Correction : mettre un vrai booléen à gauche de &&.
//   count > 0 vaut false, et React n'affiche rien.

interface BadgeProps {
  count: number;
}

export function Badge({ count }: BadgeProps) {
  return <span>{count}</span>;
}

interface NotificationsProps {
  count: number;
}

export function Notifications({ count }: NotificationsProps) {
  return <div>Notifications {count > 0 && <Badge count={count} />}</div>;
}
