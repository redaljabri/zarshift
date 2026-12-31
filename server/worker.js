// وسيط ZAR Shift: صندوق بريد مشفّر. اللابتوبات تضع أوراقها، وهاتف المشرف وحده يقرؤها ويفك تشفيرها.
// الوسيط لا يرى اسمًا ولا رقم مستند، ولا يملك مفتاح الفك. وعند وجود فرق ينبّه الهاتف بإشعار فارغ، والهاتف يقرأ التفاصيل بنفسه.
import { DurableObject } from "cloudflare:workers";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "GET, PUT, OPTIONS", "Access-Control-Max-Age": "86400" };
const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
// خدمات الإشعارات المعروفة وحدها
const PUSH_OK = /^https:\/\/([\w-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//;
const MAX_BODY = 60000, MAX_ROWS = 3000, KEEP = 30 * 864e5;

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    const u = new URL(req.url), room = (id) => env.ROOM.get(env.ROOM.idFromName(id));
    if (u.pathname === "/") return json({ app: "zarshift-live", v: 3 });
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
    // عنوان الإشعارات: يكتبه الهاتف وحده. الجسم {ep, pub, jwk}، أو {} للإيقاف. يُرسل إشعار تجربة فورًا
    if (u.pathname === "/push" && req.method === "PUT") {
      const t = (req.headers.get("Authorization") || "").replace(/^Bearer /, ""); if (!/^[\w-]{40,64}$/.test(t)) return json({ error: "auth" }, 401);
      let b; try { b = JSON.parse(await req.text()); } catch (e) { return json({ error: "body" }, 400); }
      if (b.ep && !(typeof b.ep === "string" && b.ep.length < 2000 && (PUSH_OK.test(b.ep) || env.PUSH_TEST && b.ep.startsWith(env.PUSH_TEST)) && /^[\w-]{87}$/.test(b.pub) && b.jwk && b.jwk.d)) return json({ error: "body" }, 400);
      return json(await room(b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))).setPush(b.ep ? JSON.stringify({ ep: b.ep, pub: b.pub, jwk: b.jwk }) : "", u.searchParams.get("test") === "1"));
    }
    const sm = u.pathname.match(/^\/staff\/([\w-]{43})$/);
    if (sm && req.method === "GET") return json(await room(sm[1]).staff());
    const m = u.pathname.match(/^\/put\/([\w-]{43})\/([\w-]{8,64})$/);
    if (m && req.method === "PUT") {
      const body = await req.text(), v = +u.searchParams.get("v") || 0;
      if (!body || body.length > MAX_BODY || !/^[\w-]+(\.[\w-]+)*$/.test(body)) return json({ error: "body" }, 400);
      const r = await room(m[1]).put(m[2], v, body, u.searchParams.get("a") === "1");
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
  async setPush(body, test) {
    this.sql.exec("CREATE TABLE IF NOT EXISTS push(k INTEGER PRIMARY KEY, body TEXT)");
    if (body) this.sql.exec("INSERT INTO push VALUES(1,?) ON CONFLICT(k) DO UPDATE SET body=excluded.body", body); else this.sql.exec("DELETE FROM push");
    return { ok: 1, push: body && test ? await this.ring() : 0 };
  }
  // يرن الهاتف (Web Push بتوقيع VAPID، بلا محتوى). يرجع رد خدمة الإشعارات
  async ring() {
    if (!this.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='push'").toArray().length) return 0;
    const row = this.sql.exec("SELECT body FROM push").toArray()[0]; if (!row) return 0;
    const { ep, pub, jwk } = JSON.parse(row.body), enc = (o) => b64u(new TextEncoder().encode(JSON.stringify(o)));
    let st = 0;
    for (let i = 0; i < 3; i++) {
      if (i) await new Promise((r) => setTimeout(r, i * 1500));
      try {
        const head = enc({ typ: "JWT", alg: "ES256" }) + "." + enc({ aud: new URL(ep).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://redaljabri.github.io/zarshift/" });
        const key = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: jwk.x, y: jwk.y, d: jwk.d }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
        const sig = b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(head)));
        st = (await fetch(ep, { method: "POST", headers: { Authorization: `vapid t=${head}.${sig}, k=${pub}`, TTL: "43200", Urgency: "high" } })).status;
      } catch (e) { st = 599; }
      if (st < 500 && st !== 429) break;
    }
    if (st === 404 || st === 410) this.sql.exec("DELETE FROM push WHERE body = ?", row.body);   // الهاتف ألغى الإشعارات
    return st;
  }
  put(id, v, body, alert) {
    if (!this.open()) return { error: "room" };
    const old = this.sql.exec("SELECT v FROM sheets WHERE id = ?", id).toArray()[0];
    if (old && old.v >= v) return { ok: 1 };              // نسخة أقدم وصلت متأخرة
    if (!old && this.sql.exec("SELECT COUNT(*) AS n FROM sheets").one().n >= MAX_ROWS) return { error: "full" };
    const seq = this.sql.exec("SELECT COALESCE(MAX(seq),0)+1 AS n FROM sheets").one().n;
    this.sql.exec("INSERT INTO sheets VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET seq=excluded.seq, v=excluded.v, at=excluded.at, body=excluded.body", id, seq, v, Date.now(), body);
    if (alert) this.ctx.waitUntil(this.ring());
    this.sql.exec("DELETE FROM sheets WHERE at < ? AND seq < ?", Date.now() - KEEP, seq);
    return { ok: 1 };
  }
}
