import "./Header.css";

export function Header() {
  return (
    <header className="header">
      <h1 className="header__title">
        <span className="header__logo" aria-hidden="true" />
        Chirpy
      </h1>
      <p className="header__tagline">Des messages courts, des idées qui volent loin.</p>
    </header>
  );
}
