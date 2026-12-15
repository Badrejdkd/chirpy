import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post, SortMode } from "./types";
import { filterPosts, sortPosts } from "./utils/posts";

// On ne se suggère pas soi-même. Hors du composant : cette liste ne change jamais.
const suggestions = users.filter((user) => user.id !== currentUser.id);

function App() {
  // Où vit l'état ? Dans l'ancêtre commun de ceux qui le lisent et le modifient :
  // - posts       : modifié par NewPostForm et PostCard, lu par Feed ;
  // - query, sort : modifiés par FeedToolbar, lus pour calculer ce que Feed affiche ;
  // - followedIds : modifié par WhoToFollow, lu par Header.
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  // Valeurs dérivées : recalculées à chaque rendu, donc toujours à jour.
  const visiblePosts = sortPosts(filterPosts(posts, query), sortMode);
  const search = query.trim();
  const emptyMessage = search === "" ? "Aucun post pour l'instant" : `Aucun post ne contient « ${search} »`;

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(), // généré une fois, à la création
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) {
          return p; // pas le post visé : inchangé
        }
        // Un NOUVEL objet : modifier p directement muterait l'état.
        return {
          ...p,
          likedByMe: !p.likedByMe,
          likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
        };
      }),
    );
  }

  function deletePost(postId: string) {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  }

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  return (
    <Layout
      header={<Header followingCount={followedIds.length} />}
      sidebar={<WhoToFollow users={suggestions} followedIds={followedIds} onToggleFollow={toggleFollow} />}
    >
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar query={query} onQueryChange={setQuery} sortMode={sortMode} onSortModeChange={setSortMode} />
      <Feed
        posts={visiblePosts}
        emptyMessage={emptyMessage}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDelete={deletePost}
      />
    </Layout>
  );
}

export default App;
