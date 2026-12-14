import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";
import "./PostHeader.css";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  // Date complète en info-bulle, date relative à l'écran.
  const fullDate = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <header className="post-header">
      <Avatar user={author} />
      <div className="post-header__identity">
        <strong className="post-header__name">{author.displayName}</strong>
        <span className="post-header__username">@{author.username}</span>
      </div>
      <time className="post-header__date" dateTime={createdAt} title={fullDate}>
        {formatRelativeTime(createdAt)}
      </time>
    </header>
  );
}
