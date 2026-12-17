import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { registerSchema } from "../schemas/register";
import "./AuthPage.css";

export function RegisterPage() {
  const { register, status } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: "", displayName: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string>>>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    setErrors({});
    const result = registerSchema.safeParse(values);
    if (!result.success) {
      const next: typeof errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if ((key === "username" || key === "displayName" || key === "password") && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setPending(true);
    try {
      await register(result.data.username, result.data.password, result.data.displayName);
      navigate("/feed", { replace: true });
    } catch (err) { setError(err instanceof Error ? err.message : "Erreur d'inscription"); }
    finally { setPending(false); }
  }
  if (status === "authed") return <Navigate to="/feed" replace />;
  return <Layout header={<Header />}>
    {status === "loading" ? <p role="status">Vérification de la session…</p> :
      <section className="auth-card">
        <h2>Créer un compte</h2>
        <form onSubmit={handleSubmit} className="auth-form" noValidate aria-busy={pending}>
          {(["username", "displayName", "password"] as const).map(key => (
            <Field key={key} id={key} label={{ username: "Identifiant", displayName: "Nom affiché", password: "Mot de passe" }[key]} error={errors[key]}>
              <input id={key} type={key === "password" ? "password" : "text"}
                autoComplete={{ username: "username", displayName: "nickname", password: "new-password" }[key]}
                value={values[key]} onChange={e => setValues({ ...values, [key]: e.target.value })}
                aria-invalid={!!errors[key]} aria-describedby={errors[key] ? key + "-error" : undefined} disabled={pending} required />
            </Field>
          ))}
          {error && <p className="field__error" role="alert">{error}</p>}
          <button className="btn btn--primary" disabled={pending}>{pending ? "Inscription…" : "Créer mon compte"}</button>
        </form>
        <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
      </section>}
  </Layout>;
}
