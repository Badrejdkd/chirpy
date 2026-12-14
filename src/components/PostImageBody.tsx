import type { ImagePost } from "../types";
import { PostBody } from "./PostBody";
import "./PostImageBody.css";

// Reçoit un ImagePost (et pas un Post) : ici, post.imageUrl existe forcément.
// 3 champs viennent du même objet métier → on passe l'objet.
interface PostImageBodyProps {
  post: ImagePost;
}

export function PostImageBody({ post }: PostImageBodyProps) {
  return (
    <div className="post-image-body">
      <PostBody content={post.content} />
      <img className="post-image-body__image" src={post.imageUrl} alt={post.imageAlt} loading="lazy" />
    </div>
  );
}
