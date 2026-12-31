// وسيط ZAR Shift: صندوق بريد مشفّر. اللابتوبات تضع أوراقها، وهاتف المشرف وحده يقرؤها ويفك تشفيرها.
// الوسيط لا يرى اسمًا ولا رقم مستند، ولا يملك مفتاح الفك. وعند وجود فرق ينبّه الهاتف بإشعار فارغ، والهاتف يقرأ التفاصيل بنفسه.
import { DurableObject } from "cloudflare:workers";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS", "Access-Control-Max-Age": "86400" };
const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
// خدمات الإشعارات المعروفة وحدها
const PUSH_OK = /^https:\/\/([\w-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//;
const MAX_PIC = 400000, MAX_PART = 1900000, MAX_BK = 2e9;
const MAX_BODY = 60000, MAX_ROWS = 3000, KEEP = 30 * 864e5;

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    const u = new URL(req.url), room = (id) => env.ROOM.get(env.ROOM.idFromName(id));
    if (u.pathname === "/") return json({ app: "zarshift-live", v: 4 });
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
    // قصاصة الورقة لمستند فيه فرق: يضعها اللابتوب مشفرة ويقرؤها الهاتف وحده
    const pm = u.pathname.match(/^\/pic\/(?:([\w-]{43})\/)?([\w-]{43})$/);
    if (pm && pm[1] && req.method === "PUT") {
      const body = await req.text(); if (!body || body.length > MAX_PIC || !/^[\w-]+(\.[\w-]+){2}$/.test(body)) return json({ error: "body" }, 400);
      const r = await room(pm[1]).putPic(pm[2], body); return json(r, r.ok ? 200 : 404);
    }
    const tok = (req.headers.get("Authorization") || "").replace(/^Bearer /, ""), mine = async () => b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(tok)));
    if (pm && !pm[1] && req.method === "GET") { if (!/^[\w-]{40,64}$/.test(tok)) return json({ error: "auth" }, 401); return json(await room(await mine()).pic(pm[2])); }
    // ما يشغله المخزن من المستندات، وحذفه بعد أن وصل إلى الهاتف. keep = قصاصات فروق لم تُراجع بعد
    if (u.pathname === "/docs" && (req.method === "GET" || req.method === "DELETE")) {
      if (!/^[\w-]{40,64}$/.test(tok)) return json({ error: "auth" }, 401); const box = room(await mine());
      if (req.method === "GET") return json(await box.usage());
      const keep = (u.searchParams.get("keep") || "").split(",").filter((x) => /^[\w-]{43}$/.test(x)).slice(0, 60);
      return json(await box.clear(Math.max(0, +u.searchParams.get("upto") || 0), keep));
    }
    // النسخ الاحتياطي: قطع مشفرة على الهاتف، في مخزن مستقل عن المستندات. المفتاح مشتق من كلمة سر لا تصل إلى هنا
    const bm = u.pathname.match(/^\/bk(?:\/([\w.-]{3,120}))?$/);
    if (bm) {
      if (!/^[\w-]{40,64}$/.test(tok)) return json({ error: "auth" }, 401); const bk = room("bk:" + await mine()), n = bm[1];
      if (req.method === "GET" && !n) return json({ items: await bk.bkList() });
      if (req.method === "GET") { const b = await bk.bkGet(n); return b ? new Response(b, { headers: { ...CORS, "Content-Type": "application/octet-stream", "Cache-Control": "no-store" } }) : json({ error: "none" }, 404); }
      if (req.method === "PUT" && n) { const b = await req.arrayBuffer(); if (!b.byteLength || b.byteLength > MAX_PART) return json({ error: "body" }, 400); const r = await bk.bkPut(n, b); return json(r, r.ok ? 200 : 507); }
      if (req.method === "DELETE" && n) return json(await bk.bkDel(n));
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
  has(t) { return this.sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name=?", t).toArray().length > 0; }
  putPic(id, body) {
    if (!this.open()) return { error: "room" };
    this.sql.exec("CREATE TABLE IF NOT EXISTS pics(id TEXT PRIMARY KEY, at INTEGER, body TEXT)");
    this.sql.exec("INSERT INTO pics VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET at=excluded.at, body=excluded.body", id, Date.now(), body);
    this.sql.exec("DELETE FROM pics WHERE at < ? OR id NOT IN (SELECT id FROM pics ORDER BY at DESC LIMIT 2000)", Date.now() - KEEP); return { ok: 1 };
  }
  pic(id) { return { body: this.has("pics") ? this.sql.exec("SELECT body FROM pics WHERE id = ?", id).toArray()[0]?.body || "" : "" }; }
  usage() {
    const q = (t, w) => this.has(t) ? this.sql.exec(`SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(body)),0) AS b FROM ${t}${w}`).one() : { n: 0, b: 0 }, a = q("sheets", " WHERE LENGTH(body) > 1"), p = q("pics", "");
    return { sheets: a.n, pics: p.n, bytes: a.b + p.b };
  }
  // السطر الأخير يُفرَّغ ولا يُحذف، حتى يستمر ترقيم الوصول ولا يفوت الهاتف شيء بعد الحذف
  clear(upto, keep) {
    if (this.has("sheets")) { this.sql.exec("DELETE FROM sheets WHERE seq <= ? AND seq < (SELECT MAX(seq) FROM sheets)", upto); this.sql.exec("UPDATE sheets SET body = '0' WHERE seq <= ?", upto); }
    if (this.has("pics")) for (const { id } of this.sql.exec("SELECT id FROM pics").toArray()) if (!keep.includes(id)) this.sql.exec("DELETE FROM pics WHERE id = ?", id);
    return { ok: 1 };
  }
  bkList() { return this.has("bk") ? this.sql.exec("SELECT n, size, at FROM bk").toArray() : []; }
  bkGet(n) { return this.has("bk") ? this.sql.exec("SELECT b FROM bk WHERE n = ?", n).toArray()[0]?.b || null : null; }
  bkPut(n, b) {
    this.sql.exec("CREATE TABLE IF NOT EXISTS bk(n TEXT PRIMARY KEY, size INTEGER, at INTEGER, b BLOB)");
    if (this.sql.exec("SELECT COALESCE(SUM(size),0) AS s FROM bk WHERE n <> ?", n).one().s + b.byteLength > MAX_BK) return { error: "full" };
    this.sql.exec("INSERT INTO bk VALUES(?,?,?,?) ON CONFLICT(n) DO UPDATE SET size=excluded.size, at=excluded.at, b=excluded.b", n, b.byteLength, Date.now(), b); return { ok: 1 };
  }
  bkDel(n) { if (this.has("bk")) this.sql.exec("DELETE FROM bk WHERE n = ?", n); return { ok: 1 }; }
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
