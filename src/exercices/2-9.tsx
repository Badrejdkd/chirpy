// 2.9 — Un schéma Zod
//
// - .trim() est placé AVANT .min(10) : on compte les caractères du texte nettoyé,
//   donc dix espaces ne passent pas.
// - .default(false) rend le champ facultatif à l'entrée : s'il manque, Zod met false.
// - z.infer déduit le type du schéma. Une seule source de vérité : si le schéma
//   change, le type suit.

import { z } from "zod";

export const ContactSchema = z.object({
  email: z.email("Adresse e-mail invalide"),
  message: z.string().trim().min(10, "Le message doit faire au moins 10 caractères"),
  newsletter: z.boolean().default(false),
});

// Le type APRÈS validation : { email: string; message: string; newsletter: boolean }
export type Contact = z.infer<typeof ContactSchema>;

// Le type AVANT validation, où newsletter est encore facultatif.
export type ContactInput = z.input<typeof ContactSchema>;
