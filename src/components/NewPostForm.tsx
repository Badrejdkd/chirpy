import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

// Formulaire contrôlé : on a besoin du texte à chaque frappe, pour le compteur.
export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Valeurs dérivées : recalculées à chaque rendu, jamais stockées dans un état.
  const remaining = MAX_POST_LENGTH - content.length;
  const isBlank = content.trim() === "";

  let counterClass = "post-form__counter";
  if (remaining < 0) {
    counterClass += " is-over";
  } else if (remaining < 20) {
    counterClass += " is-warning";
  }

  // La logique d'envoi est écrite une seule fois : le bouton et Ctrl + Entrée
  // passent tous les deux par ici.
  function submit() {
    const result = PostSchema.safeParse({ content });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    onCreate(result.data.content); // le texte nettoyé par .trim()
    setContent("");
    setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // sinon le navigateur recharge la page
    submit();
  }

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    setError(null);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // metaKey = la touche Cmd sur Mac. Entrée seule garde son comportement normal.
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        label="Votre message"
        hint={`${MAX_POST_LENGTH} caractères maximum. Ctrl + Entrée pour publier.`}
        error={error}
      >
        <textarea
          className="post-form__input"
          rows={3}
          placeholder="Quoi de neuf ?"
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass}>
          {remaining}
          <span className="sr-only"> caractères restants</span>
        </span>
        <button type="submit" className="btn btn--primary" disabled={isBlank}>
          Poster
        </button>
      </div>
    </form>
  );
}
