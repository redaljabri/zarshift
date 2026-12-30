// وسيط ZAR Shift: صندوق بريد مشفّر. اللابتوبات تضع أوراقها، وهاتف المشرف وحده يقرؤها ويفك تشفيرها.
// الوسيط لا يرى اسمًا ولا رقم مستند، ولا يملك مفتاح الفك.
import { DurableObject } from "cloudflare:workers";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "GET, PUT, OPTIONS", "Access-Control-Max-Age": "86400" };
const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const MAX_BODY = 60000, MAX_ROWS = 3000, KEEP = 30 * 864e5;

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    const u = new URL(req.url), room = (id) => env.ROOM.get(env.ROOM.idFromName(id));
    if (u.pathname === "/") return json({ app: "zarshift-live", v: 2 });
    // القراءة لمن يملك المفتاح السري، ومعرّف الصندوق هو بصمته
    if (u.pathname === "/read" && req.method === "GET") {
      const t = (req.headers.get("Authorization") || "").replace(/^Bearer /, "");
      if (!/^[\w-]{40,64}$/.test(t)) return json({ error: "auth" }, 401);
      const id = b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
      return json(await room(id).read(Math.max(0, +u.searchParams.get("after") || 0)));
    }
    // أسماء الموظفين مشفّرة: يكتبها الهاتف وحده، ويقرؤها من لديه رمز الربط
    if (u.pathname === "/staff" && req.method === "PUT") {
      const t = (req.headers.get("Authorization") || "").replace(/^Bearer /, ""), body = await req.text();
      if (!/^[\w-]{40,64}$/.test(t)) return json({ error: "auth" }, 401);
      if (!body || body.length > MAX_BODY || !/^[\w-]+\.[\w-]+$/.test(body)) return json({ error: "body" }, 400);
      return json(await room(b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))).setStaff(body));
    }
    const sm = u.pathname.match(/^\/staff\/([\w-]{43})$/);
    if (sm && req.method === "GET") return json(await room(sm[1]).staff());
    const m = u.pathname.match(/^\/put\/([\w-]{43})\/([\w-]{8,64})$/);
    if (m && req.method === "PUT") {
      const body = await req.text(), v = +u.searchParams.get("v") || 0;
      if (!body || body.length > MAX_BODY || !/^[\w-]+(\.[\w-]+)*$/.test(body)) return json({ error: "body" }, 400);
      const r = await room(m[1]).put(m[2], v, body);
      return json(r, r.ok ? 200 : r.error === "full" ? 507 : 404);
    }
    return json({ error: "path" }, 404);
  },
};

export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.sql = ctx.storage.sql; }
  // الصندوق يُفتح أول مرة يقرأ منه الهاتف، فلا يستطيع غيره إنشاء صناديق بالكتابة
  open() { return this.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='sheets'").toArray().length > 0; }
  read(after) {
    this.sql.exec("CREATE TABLE IF NOT EXISTS sheets(id TEXT PRIMARY KEY, seq INTEGER, v INTEGER, at INTEGER, body TEXT)");
    const rows = this.sql.exec("SELECT id, seq, body FROM sheets WHERE seq > ? ORDER BY seq LIMIT 100", after).toArray();
    return { rows, last: this.sql.exec("SELECT COALESCE(MAX(seq),0) AS n FROM sheets").one().n };
  }
  setStaff(body) {
    this.sql.exec("CREATE TABLE IF NOT EXISTS staff(k INTEGER PRIMARY KEY, body TEXT)");
    this.sql.exec("INSERT INTO staff VALUES(1,?) ON CONFLICT(k) DO UPDATE SET body=excluded.body", body); return { ok: 1 };
  }
  staff() {
    if (!this.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='staff'").toArray().length) return { body: "" };
    return { body: this.sql.exec("SELECT body FROM staff").toArray()[0]?.body || "" };
  }
  put(id, v, body) {
    if (!this.open()) return { error: "room" };
    const old = this.sql.exec("SELECT v FROM sheets WHERE id = ?", id).toArray()[0];
    if (old && old.v >= v) return { ok: 1 };              // نسخة أقدم وصلت متأخرة
    if (!old && this.sql.exec("SELECT COUNT(*) AS n FROM sheets").one().n >= MAX_ROWS) return { error: "full" };
    const seq = this.sql.exec("SELECT COALESCE(MAX(seq),0)+1 AS n FROM sheets").one().n;
    this.sql.exec("INSERT INTO sheets VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET seq=excluded.seq, v=excluded.v, at=excluded.at, body=excluded.body", id, seq, v, Date.now(), body);
    this.sql.exec("DELETE FROM sheets WHERE at < ? AND seq < ?", Date.now() - KEEP, seq);
    return { ok: 1 };
  }
}
