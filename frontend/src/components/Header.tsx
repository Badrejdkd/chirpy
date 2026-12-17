import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";
export function Header() {
  const { user, logout } = useAuth();
  return <div className="header">
    <NavLink to="/feed" className="header__logo" aria-label="Chirpy, accueil">C</NavLink>
    <h1 className="header__title">Chirpy</h1>
    <nav className="header__nav" aria-label="Navigation principale">
      {user ? <>
        <NavLink to="/feed">Fil</NavLink>
        <NavLink to={"/profile/" + user.username}>@{user.username}</NavLink>
        <button type="button" className="btn btn--outline btn--sm" onClick={logout}>Déconnexion</button>
      </> : <NavLink to="/login">Connexion</NavLink>}
    </nav>
  </div>;
}
