import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  emptyMessage: string;
  currentUserId: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
}

// Feed connaît l'id de chaque post : il l'ajoute lui-même aux callbacks.
// PostCard reçoit donc des fonctions sans paramètre, prêtes à être appelées.
export function Feed({ posts, emptyMessage, currentUserId, onToggleLike, onDelete }: FeedProps) {
  if (posts.length === 0) {
    return <p className="feed-empty">{emptyMessage}</p>;
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUserId={currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={() => onDelete(post.id)}
        />
      ))}
    </section>
  );
}
