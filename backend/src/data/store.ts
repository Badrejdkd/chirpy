import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { Post, User } from "../types.js";

const defaultPath = fileURLToPath(new URL("../../data/chirpy.sqlite", import.meta.url));

export function createStore(path = process.env.DB_PATH ?? defaultPath) {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;");
  db.exec([
    "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, username TEXT NOT NULL COLLATE NOCASE UNIQUE, passwordHash TEXT NOT NULL, displayName TEXT NOT NULL, bio TEXT NOT NULL, createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS posts (id TEXT PRIMARY KEY, authorId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, content TEXT NOT NULL, createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS likes (postId TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE, userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY (postId, userId))",
    "CREATE TABLE IF NOT EXISTS bookmarks (postId TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE, userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY (postId, userId))",
    "CREATE TABLE IF NOT EXISTS metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL)",
    "CREATE INDEX IF NOT EXISTS posts_createdAt ON posts(createdAt DESC)",
    "CREATE INDEX IF NOT EXISTS posts_authorId ON posts(authorId)",
  ].join(";"));

  function transaction<T>(work: () => T): T {
    db.exec("BEGIN IMMEDIATE");
    try {
      const result = work();
      db.exec("COMMIT");
      return result;
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  function getUser(id: string): User | undefined {
    return db.prepare("SELECT * FROM users WHERE id = ?").get(id) as unknown as User | undefined;
  }
  function getUserByUsername(username: string): User | undefined {
    return db.prepare("SELECT * FROM users WHERE username = ?").get(username) as unknown as User | undefined;
  }
  function insertUser(user: User): boolean {
    const result = db.prepare("INSERT INTO users (id, username, passwordHash, displayName, bio, createdAt) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(username) DO NOTHING")
      .run(user.id, user.username, user.passwordHash, user.displayName, user.bio, user.createdAt);
    return result.changes === 1;
  }
  function withRelations(row: Omit<Post, "likedBy" | "bookmarkedBy">): Post {
    return {
      ...row,
      likedBy: db.prepare("SELECT userId FROM likes WHERE postId = ?").all(row.id).map(item => String(item.userId)),
      bookmarkedBy: db.prepare("SELECT userId FROM bookmarks WHERE postId = ?").all(row.id).map(item => String(item.userId)),
    };
  }
  function getPost(id: string): Post | undefined {
    const row = db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
    return row ? withRelations(row as unknown as Omit<Post, "likedBy" | "bookmarkedBy">) : undefined;
  }
  function listPosts(): Post[] {
    return db.prepare("SELECT * FROM posts ORDER BY createdAt DESC").all()
      .map(row => withRelations(row as unknown as Omit<Post, "likedBy" | "bookmarkedBy">));
  }
  // Appelée dans la transaction de seed ou seule pour un nouveau post sans réactions.
  function insertPost(post: Post): void {
    db.prepare("INSERT INTO posts (id, authorId, content, createdAt) VALUES (?, ?, ?, ?)")
      .run(post.id, post.authorId, post.content, post.createdAt);
    for (const userId of post.likedBy) db.prepare("INSERT INTO likes VALUES (?, ?)").run(post.id, userId);
    for (const userId of post.bookmarkedBy) db.prepare("INSERT INTO bookmarks VALUES (?, ?)").run(post.id, userId);
  }
  function updatePost(id: string, content: string): void {
    db.prepare("UPDATE posts SET content = ? WHERE id = ?").run(content, id);
  }
  function deletePost(id: string): void {
    db.prepare("DELETE FROM posts WHERE id = ?").run(id);
  }
  function toggleReaction(table: "likes" | "bookmarks", postId: string, userId: string): Post {
    return transaction(() => {
      // Le nom de table est une union interne, les valeurs passent par des paramètres.
      const removed = db.prepare("DELETE FROM " + table + " WHERE postId = ? AND userId = ?").run(postId, userId);
      if (removed.changes === 0) db.prepare("INSERT INTO " + table + " (postId, userId) VALUES (?, ?)").run(postId, userId);
      const post = getPost(postId);
      if (!post) throw new Error("Post introuvable");
      return post;
    });
  }
  function initialize(work: () => void): void {
    transaction(() => {
      if (db.prepare("SELECT value FROM metadata WHERE key = 'seed'").get()) return;
      work();
      db.prepare("INSERT INTO metadata (key, value) VALUES ('seed', '1')").run();
    });
  }
  return { getUser, getUserByUsername, insertUser, getPost, listPosts, insertPost, updatePost, deletePost, toggleReaction, initialize, close: () => db.close() };
}
export const store = createStore();
