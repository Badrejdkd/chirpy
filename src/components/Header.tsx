import "./Header.css";

interface HeaderProps {
  followingCount: number;
}

export function Header({ followingCount }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">
        <span className="header__logo" aria-hidden="true" />
        Chirpy
      </h1>
      <p className="header__tagline">Des messages courts, des idées qui volent loin.</p>
      <p className="header__following">
        Vous suivez {followingCount} {followingCount > 1 ? "comptes" : "compte"}
      </p>
    </header>
  );
}
