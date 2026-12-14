import type { User } from "../types";
import "./Avatar.css";

interface AvatarProps {
  user: User;
  size?: number;
}

export function Avatar({ user, size = 48 }: AvatarProps) {
  if (user.avatarUrl) {
    return <img className="avatar" src={user.avatarUrl} alt="" width={size} height={size} />;
  }

  const initials = user.displayName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  // Style inline autorisé ici : la taille est une valeur calculée (prop).
  return (
    <span className="avatar avatar--initials" style={{ width: size, height: size }} aria-hidden="true">
      {initials}
    </span>
  );
}
