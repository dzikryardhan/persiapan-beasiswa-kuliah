// Persiapan Beasiswa Kuliah — API: akun nama pengguna + PIN 6 digit, progres tersimpan di D1.
interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

const PIN_RE = /^\d{6}$/;
const UNAME_RE = /^[a-z0-9_.-]{3,24}$/;
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
const SESSION_MS = 90 * 24 * 60 * 60 * 1000;
const MAX_BODY = 900_000; // shortcut: batas ±900 KB per akun, naikkan jika catatan jawaban wawancara makin panjang
const ITER = 100_000;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const b64 = (buf: ArrayBuffer | Uint8Array) => {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (const c of u) s += String.fromCharCode(c);
  return btoa(s);
};
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function hashPin(pin: string, salt: Uint8Array): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITER }, key, 256);
  return b64(bits);
}

async function sha256(s: string): Promise<string> {
  return b64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}

function safeEq(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

let ready = false;
async function init(db: D1Database) {
  if (ready) return;
  await db.batch([
    db.prepare(
      "CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, uname TEXT UNIQUE NOT NULL, name TEXT, salt TEXT NOT NULL, hash TEXT NOT NULL, fails INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)"
    ),
    db.prepare("CREATE TABLE IF NOT EXISTS sessions(th TEXT PRIMARY KEY, user_id INTEGER NOT NULL, exp INTEGER NOT NULL)"),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS progress(user_id INTEGER PRIMARY KEY, rev INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL DEFAULT '{}', updated_at INTEGER NOT NULL DEFAULT 0)"
    ),
  ]);
  ready = true;
}

async function newSession(db: D1Database, userId: number) {
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const token = b64(raw).replace(/[+/=]/g, (c) => (c === "+" ? "-" : c === "/" ? "_" : ""));
  const now = Date.now();
  await db.batch([
    db.prepare("DELETE FROM sessions WHERE exp < ?").bind(now),
    db.prepare("INSERT INTO sessions(th,user_id,exp) VALUES(?,?,?)").bind(await sha256(token), userId, now + SESSION_MS),
  ]);
  return token;
}

async function authed(req: Request, db: D1Database): Promise<number | null> {
  const m = /^Bearer (.+)$/.exec(req.headers.get("authorization") || "");
  if (!m) return null;
  const row = await db
    .prepare("SELECT user_id, exp FROM sessions WHERE th = ?")
    .bind(await sha256(m[1]))
    .first<{ user_id: number; exp: number }>();
  if (!row || row.exp < Date.now()) return null;
  return row.user_id;
}

async function readJson(req: Request): Promise<any | null> {
  try {
    const t = await req.text();
    if (t.length > MAX_BODY) return null;
    return JSON.parse(t);
  } catch {
    return null;
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);

    try {
      await init(env.DB);
      const db = env.DB;
      const p = url.pathname;

      if (p === "/api/health") return json({ ok: true });

      if (p === "/api/register" && req.method === "POST") {
        const b = await readJson(req);
        const uname = String(b?.uname || "").trim().toLowerCase();
        const pin = String(b?.pin || "");
        const name = String(b?.name || "").trim().slice(0, 60);
        if (!UNAME_RE.test(uname)) return json({ error: "Nama pengguna 3–24 karakter: huruf kecil, angka, titik, garis bawah atau strip." }, 400);
        if (!PIN_RE.test(pin)) return json({ error: "PIN harus 6 digit angka." }, 400);
        const taken = await db.prepare("SELECT id FROM users WHERE uname = ?").bind(uname).first();
        if (taken) return json({ error: "Nama pengguna sudah dipakai. Coba nama lain." }, 409);
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const hash = await hashPin(pin, salt);
        const now = Date.now();
        const r = await db
          .prepare("INSERT INTO users(uname,name,salt,hash,created_at) VALUES(?,?,?,?,?)")
          .bind(uname, name || uname, b64(salt), hash, now)
          .run();
        const id = Number(r.meta.last_row_id);
        await db.prepare("INSERT INTO progress(user_id,rev,data,updated_at) VALUES(?,?,?,?)").bind(id, 0, "{}", now).run();
        return json({ token: await newSession(db, id), user: { uname, name: name || uname } });
      }

      if (p === "/api/login" && req.method === "POST") {
        const b = await readJson(req);
        const uname = String(b?.uname || "").trim().toLowerCase();
        const pin = String(b?.pin || "");
        if (!UNAME_RE.test(uname) || !PIN_RE.test(pin)) return json({ error: "Nama pengguna atau PIN tidak sesuai." }, 401);
        const u = await db
          .prepare("SELECT id,name,salt,hash,fails,locked_until FROM users WHERE uname = ?")
          .bind(uname)
          .first<{ id: number; name: string; salt: string; hash: string; fails: number; locked_until: number }>();
        if (!u) {
          await hashPin(pin, new Uint8Array(16)); // samakan waktu respons
          return json({ error: "Nama pengguna atau PIN tidak sesuai." }, 401);
        }
        const now = Date.now();
        if (u.locked_until > now) {
          const mnt = Math.ceil((u.locked_until - now) / 60000);
          return json({ error: `Terlalu banyak percobaan. Coba lagi dalam ${mnt} menit.` }, 429);
        }
        const h = await hashPin(pin, unb64(u.salt));
        if (!safeEq(h, u.hash)) {
          const fails = u.fails + 1;
          if (fails >= MAX_FAILS) {
            await db.prepare("UPDATE users SET fails = 0, locked_until = ? WHERE id = ?").bind(now + LOCK_MS, u.id).run();
            return json({ error: "PIN salah 5 kali. Akun dikunci 15 menit." }, 429);
          }
          await db.prepare("UPDATE users SET fails = ? WHERE id = ?").bind(fails, u.id).run();
          return json({ error: `PIN salah. Sisa percobaan: ${MAX_FAILS - fails}.` }, 401);
        }
        await db.prepare("UPDATE users SET fails = 0, locked_until = 0 WHERE id = ?").bind(u.id).run();
        return json({ token: await newSession(db, u.id), user: { uname, name: u.name } });
      }

      if (p === "/api/logout" && req.method === "POST") {
        const m = /^Bearer (.+)$/.exec(req.headers.get("authorization") || "");
        if (m) await db.prepare("DELETE FROM sessions WHERE th = ?").bind(await sha256(m[1])).run();
        return json({ ok: true });
      }

      if (p === "/api/data") {
        const uid = await authed(req, db);
        if (!uid) return json({ error: "Sesi berakhir. Masuk lagi dengan PIN." }, 401);

        if (req.method === "GET") {
          const r = await db
            .prepare("SELECT rev,data,updated_at FROM progress WHERE user_id = ?")
            .bind(uid)
            .first<{ rev: number; data: string; updated_at: number }>();
          return json({ rev: r?.rev ?? 0, data: JSON.parse(r?.data || "{}"), updated_at: r?.updated_at ?? 0 });
        }

        if (req.method === "PUT") {
          const b = await readJson(req);
          if (!b || typeof b.data !== "object" || b.data === null || Array.isArray(b.data)) return json({ error: "Data tidak valid atau terlalu besar." }, 400);
          const base = Number(b.rev) || 0;
          const body = JSON.stringify(b.data);
          if (body.length > MAX_BODY) return json({ error: "Data terlalu besar (maks ±900 KB)." }, 413);
          const now = Date.now();
          const r = await db
            .prepare("UPDATE progress SET rev = rev + 1, data = ?, updated_at = ? WHERE user_id = ? AND rev = ?")
            .bind(body, now, uid, base)
            .run();
          if (!r.meta.changes) {
            const cur = await db
              .prepare("SELECT rev,data,updated_at FROM progress WHERE user_id = ?")
              .bind(uid)
              .first<{ rev: number; data: string; updated_at: number }>();
            return json({ error: "conflict", rev: cur?.rev ?? 0, data: JSON.parse(cur?.data || "{}"), updated_at: cur?.updated_at ?? 0 }, 409);
          }
          return json({ rev: base + 1, updated_at: now });
        }
      }

      return json({ error: "Tidak ditemukan." }, 404);
    } catch {
      return json({ error: "Terjadi kesalahan server. Coba lagi sebentar." }, 500);
    }
  },
};
