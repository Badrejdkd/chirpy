import assert from "node:assert/strict";
import { test } from "node:test";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

test("SQLite conserve comptes, sessions, posts et réactions après redémarrage", { timeout: 30000 }, async () => {
  const directory = await mkdtemp(join(tmpdir(), "chirpy-sqlite-test-"));
  const databasePath = join(directory, "chirpy.sqlite");
  let child;
  let base;
  async function start() {
    child = spawn(process.execPath, [fileURLToPath(new URL("../dist/server.js", import.meta.url))], {
      env: { ...process.env, DB_PATH: databasePath, PORT: "0", DELAY_MS: "0", JWT_SECRET: "sqlite-integration-test" },
      stdio: ["ignore", "pipe", "pipe"],
    });
    base = await new Promise((resolveUrl, reject) => {
      let output = "";
      const timer = setTimeout(() => reject(new Error("Démarrage impossible : " + output)), 10000);
      child.once("error", error => { clearTimeout(timer); reject(error); });
      child.once("exit", code => { clearTimeout(timer); reject(new Error("Serveur arrêté : " + code + " " + output)); });
      child.stderr.on("data", chunk => { output += chunk; });
      child.stdout.on("data", chunk => {
        output += chunk;
        const match = output.match(/http:\/\/localhost:(\d+)/);
        if (match) { clearTimeout(timer); resolveUrl("http://127.0.0.1:" + match[1]); }
      });
    });
  }
  async function stop() {
    if (child && child.exitCode === null && child.signalCode === null) {
      const exited = once(child, "exit");
      child.kill();
      await exited;
    }
  }
  async function request(path, { method = "GET", token, body, status = 200 } = {}) {
    const res = await fetch(base + path, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    assert.equal(res.status, status, method + " " + path);
    return status === 204 ? undefined : res.json();
  }
  try {
    await start();
    assert.equal((await request("/posts")).length, 15);
    const alice = await request("/auth/login", { method: "POST", body: { username: "alice", password: "alice123" } });
    const account = await request("/auth/register", {
      method: "POST", status: 201, body: { username: "persist_user", password: "persist123", displayName: "Compte persistant" },
    });
    assert.equal("passwordHash" in account.user, false);
    const token = account.token;
    await request("/auth/register", { method: "POST", status: 409, body: { username: "PERSIST_USER", password: "persist123", displayName: "Doublon" } });
    await request("/auth/login", { method: "POST", status: 401, body: { username: "persist_user", password: "incorrect" } });
    const post = await request("/posts", { method: "POST", token, status: 201, body: { content: "Message persistant" } });
    await request("/posts/" + post.id, { method: "PATCH", token: alice.token, status: 403, body: { content: "Interdit" } });
    await request("/posts/" + post.id, { method: "PATCH", token, body: { content: "Message modifié" } });
    await request("/posts/" + post.id + "/like", { method: "POST", token });
    await request("/posts/" + post.id + "/bookmark", { method: "POST", token });
    await stop();
    await start();
    assert.equal((await request("/auth/me", { token })).id, account.user.id);
    assert.equal((await request("/auth/me", { token: alice.token })).id, alice.user.id);
    const login = await request("/auth/login", { method: "POST", body: { username: "PERSIST_USER", password: "persist123" } });
    assert.equal(login.user.id, account.user.id);
    const persisted = await request("/posts/" + post.id, { token });
    assert.equal(persisted.content, "Message modifié");
    assert.equal(persisted.likes, 1);
    assert.equal(persisted.likedByMe, true);
    assert.equal(persisted.bookmarkedByMe, true);
    const otherView = await request("/posts/" + post.id, { token: alice.token });
    assert.equal(otherView.likedByMe, false);
    assert.equal(otherView.bookmarkedByMe, false);
    assert.equal((await request("/posts")).length, 16);
    assert.equal((await request("/posts/" + post.id + "/like", { method: "POST", token })).likes, 0);
    assert.equal((await request("/posts/" + post.id + "/bookmark", { method: "POST", token })).bookmarkedByMe, false);
    await request("/posts/" + post.id + "/like", { method: "POST", token });
    await request("/posts/" + post.id + "/bookmark", { method: "POST", token });
    await request("/posts/" + post.id, { method: "DELETE", token, status: 204 });
    await stop();
    const db = new DatabaseSync(databasePath);
    try {
      assert.equal(db.prepare("SELECT count(*) AS n FROM likes WHERE postId = ?").get(post.id).n, 0);
      assert.equal(db.prepare("SELECT count(*) AS n FROM bookmarks WHERE postId = ?").get(post.id).n, 0);
      assert.equal(db.prepare("SELECT passwordHash FROM users WHERE id = ?").get(account.user.id).passwordHash.includes("persist123"), false);
      db.exec("PRAGMA foreign_keys = ON; DELETE FROM posts");
    } finally { db.close(); }
    await start();
    await request("/posts/" + post.id, { status: 404 });
    assert.equal((await request("/posts")).length, 0);
    assert.equal((await request("/auth/me", { token })).id, account.user.id);
    await stop();
    assert.equal((await readFile(databasePath)).subarray(0, 15).toString(), "SQLite format 3");
  } finally {
    await stop();
    const resolved = resolve(directory);
    const root = resolve(tmpdir()) + sep;
    if (!resolved.startsWith(root) || !resolved.slice(root.length).startsWith("chirpy-sqlite-test-")) throw new Error("Chemin temporaire inattendu");
    await rm(resolved, { recursive: true, force: true });
  }
});
