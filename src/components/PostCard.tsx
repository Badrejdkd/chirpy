import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImageBody } from "./PostImageBody";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
}

// PostCard reçoit l'objet `post` entier (3 props ou plus viennent du même
// objet métier) ; chaque sous-composant ne reçoit que ce dont il a besoin.
export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {post.kind === "image" ? <PostImageBody post={post} /> : <PostBody content={post.content} />}
      <PostActions likes={post.likes} comments={post.comments} />
    </article>
  );
}
