import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./FollowSuggestion.css";

interface FollowSuggestionProps {
  user: User;
}

export function FollowSuggestion({ user }: FollowSuggestionProps) {
  return (
    <li className="follow-suggestion">
      <Avatar user={user} size={40} />
      <div className="follow-suggestion__identity">
        <strong className="follow-suggestion__name">{user.displayName}</strong>
        <span className="follow-suggestion__username">@{user.username}</span>
      </div>
      <button type="button" className="follow-suggestion__button">
        Suivre
      </button>
    </li>
  );
}
