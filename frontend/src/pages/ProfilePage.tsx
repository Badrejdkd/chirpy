import { useParams } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { Feed } from "../components/Feed";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import { useToggleBookmark } from "../hooks/useToggleBookmark";

export function ProfilePage() {
  const { username = "" } = useParams();
  const { user } = useAuth();
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const toggleLike = useToggleLike();
  const toggleBookmark = useToggleBookmark();
  const ownPosts = posts.filter(post => post.author.username.toLowerCase() === username.toLowerCase());
  const author = ownPosts[0]?.author;
  const likes = ownPosts.reduce((sum, post) => sum + post.likes, 0);
  return <Layout header={<Header />}>
    <section className="profile-summary">
      <h2>{author?.displayName ?? "@" + username}</h2>
      {author && <p>@{author.username}</p>}
      {author?.bio && <p>{author.bio}</p>}
      {!isPending && !error && <p>{ownPosts.length} post(s) · {likes} like(s) reçus</p>}
    </section>
    {isPending ? <p className="feed-status" role="status">Chargement…</p> :
      error ? <div role="alert"><p>{error.message}</p><button className="btn btn--outline" onClick={() => refetch()}>Réessayer</button></div> :
        <Feed posts={ownPosts} currentUserId={user?.id} onToggleLike={id => toggleLike.mutate(id)} onToggleBookmark={id => toggleBookmark.mutate(id)} />}
  </Layout>;
}
