import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

export function LoginPage() {
  const { login, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const requested = (location.state as { from?: Location } | null)?.from;
  const from = requested ? { pathname: requested.pathname, search: requested.search, hash: requested.hash } : "/feed";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    setPending(true);
    try {
      await login(username.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion");
    } finally { setPending(false); }
  }
  if (status === "authed") return <Navigate to={from} replace />;
  return <Layout header={<Header />}>
    {status === "loading" ? <p role="status">Vérification de la session…</p> :
      <section className="auth-card">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} className="auth-form" aria-busy={pending}>
          <Field id="username" label="Identifiant">
            <input id="username" autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} disabled={pending} />
          </Field>
          <Field id="password" label="Mot de passe">
            <input id="password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} disabled={pending} />
          </Field>
          {error && <p className="field__error" role="alert">{error}</p>}
          <button className="btn btn--primary" disabled={pending}>{pending ? "Connexion…" : "Se connecter"}</button>
        </form>
        <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
      </section>}
  </Layout>;
}
