// A7 — Décomposer une maquette
//
// ┌───────────────────────────────────┐
// │ [avatar]  Alice                   │  ┐
// │           @alice                  │  ├ UserIdentity
// │           « Dev front-end. »      │  ┘
// │                                   │
// │ [Suivre]  [Message]               │  ← UserActions
// └───────────────────────────────────┘  ← UserCard (le tout)
//
// - UserIdentity est petit, mais il sera réutilisé (profil, en-tête,
//   suggestions…) : le signal de réutilisabilité compte plus que la taille.
// - UserActions ne reçoit que l'id : c'est tout ce dont il aura besoin pour
//   appeler l'API. Une prop étroite vaut mieux qu'un objet entier.
// - alt="" : l'avatar est décoratif, le nom est déjà écrit à côté.

interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article>
      <UserIdentity user={user} />
      <UserActions userId={user.id} />
    </article>
  );
}

interface UserIdentityProps {
  user: User;
}

export function UserIdentity({ user }: UserIdentityProps) {
  return (
    <div>
      <img src={user.avatarUrl} alt="" />
      <div>
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
        <p>{user.bio}</p>
      </div>
    </div>
  );
}

interface UserActionsProps {
  userId: string;
}

export function UserActions({ userId }: UserActionsProps) {
  return (
    <div data-user-id={userId}>
      <button type="button">Suivre</button>
      <button type="button">Message</button>
    </div>
  );
}
