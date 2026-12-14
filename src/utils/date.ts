// Unités de la plus grande à la plus petite, avec leur durée en secondes.
const UNITS: Array<[Intl.RelativeTimeFormatUnit, number]> = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["week", 60 * 60 * 24 * 7],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
  ["second", 1],
];

// numeric: "auto" donne « hier », « avant-hier », « maintenant »…
// plutôt que « il y a 1 jour », « il y a 0 seconde ».
const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

/**
 * Formate une date ISO en temps relatif : « il y a 2 heures », « hier »,
 * « il y a 3 jours ».
 *
 * Fonction pure : même entrée, même sortie, aucun effet de bord.
 * C'est pour ça que `now` est un paramètre (on peut le fixer dans un test).
 */
export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) {
    return "date inconnue";
  }

  // Négatif pour une date passée, positif pour une date future.
  const diffSeconds = (time - now.getTime()) / 1000;

  for (const [unit, secondsInUnit] of UNITS) {
    if (Math.abs(diffSeconds) >= secondsInUnit) {
      // trunc : 47 h → 1 jour (« hier »), pas 2 jours (« avant-hier »).
      return rtf.format(Math.trunc(diffSeconds / secondsInUnit), unit);
    }
  }

  return rtf.format(0, "second"); // « maintenant »
}
