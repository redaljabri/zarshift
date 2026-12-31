// يعمل والتطبيق مغلق: يصل إشعار فارغ، فيقرأ الدفاتر الجديدة من الوسيط ويفكها هنا ويعرض الفرق
const P_TXT = {
  ar: { f: { d: "رقم المستند", l: "اللتر", b: "البرميل", k: "الكيلوغرام" }, t: (d) => `فرق في المستند ${d}`, n: (n) => `فروق جديدة: ${n}`, x: (f, a, b) => `${f}: كُتب ${a} وفي الورقة ${b}`, p: (b) => `الورقة الممسوحة تعود إلى المستند ${b}`, m: (n) => `عدد الأختام ${n} من 3`, s: "، ", any: "يوجد فرق بانتظار مراجعتك", on: "الإشعارات تعمل. سيصلك كل فرق والتطبيق مغلق" },
  en: { f: { d: "Document number", l: "Litres", b: "Barrels", k: "Kilograms" }, t: (d) => `Difference in document ${d}`, n: (n) => `${n} new differences`, x: (f, a, b) => `${f}: typed ${a}, paper says ${b}`, p: (b) => `The scanned paper belongs to document ${b}`, m: (n) => `${n} of 3 stamps`, s: ", ", any: "A difference is waiting for your review", on: "Notifications work. Differences will reach you with the app closed" },
};
const pDb = () => new Promise((ok, no) => { const r = indexedDB.open("zarshift-push", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const pKv = async (v) => { const d = await pDb(); const r = await new Promise((ok, no) => { const t = d.transaction("kv", v ? "readwrite" : "readonly"), q = v ? t.objectStore("kv").put(v, "s") : t.objectStore("kv").get("s"); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }); d.close(); return r; };
const pB = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function pOpen(prv, body) {
  const [pk, iv, ct] = body.split(".").map(pB), EC = { name: "ECDH", namedCurve: "P-256" };
  const bits = await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", pk, EC, false, []) }, await crypto.subtle.importKey("jwk", prv, EC, false, ["deriveBits"]), 256);
  const key = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", bits), "AES-GCM", false, ["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct)));
}
async function pFresh(s) {
  const out = [], seen = new Set(s.seen);
  for (let i = 0; i < 20; i++) {
    const r = await fetch(`${s.url}/read?after=${s.seq}`, { headers: { Authorization: "Bearer " + s.tok }, cache: "no-store", signal: AbortSignal.timeout(10000) }); if (!r.ok) break;
    const d = await r.json(); if (d.last < s.seq) { s.seq = 0; continue; } if (!d.rows.length) break;
    for (const x of d.rows) {
      try { const o = await pOpen(s.prv, x.body); for (const [n, t, c] of o.items) if (Array.isArray(c) && c.length) { const k = o.id + "|" + n + "|" + JSON.stringify(c); if (!seen.has(k)) { seen.add(k); out.push({ n: String(n), t: +t, c, who: String(o.name || "") }); } } } catch (e) {}
      s.seq = x.seq;
    }
    if (d.rows.length < 100) break;
  }
  s.seen = [...seen].slice(-800); return out.sort((a, b) => b.t - a.t);
}
async function pRun() {
  let s = null, T = P_TXT.ar, title = "ZAR Shift", body = "", tag = "zs";
  try {
    s = await pKv(); if (s && s.lang === "en") T = P_TXT.en; body = T.any;
    if (s && s.test) { body = T.on; delete s.test; await pKv(s); }
    else if (s) {
      const a = await pFresh(s), line = (x) => x.c.map(([f, y, z]) => f === "p" ? T.p(z) : f === "s" ? T.m(z) : T.x(T.f[f] || "", y, z)).join(T.s); await pKv(s);
      if (a.length === 1) { title = T.t(a[0].n); body = [a[0].who, line(a[0])].filter(Boolean).join("\n"); tag = "zs" + a[0].n; }
      else if (a.length) { title = T.n(a.length); body = a.slice(0, 4).map((x) => [x.n, x.who].filter(Boolean).join(T.s)).join("\n"); tag = "zs" + a[0].n; }
    }
  } catch (e) { body = body || T.any; }
  await self.registration.showNotification(title, { body, tag, renotify: true, icon: "icons/icon-192.png", badge: "icons/icon-192.png", dir: T === P_TXT.en ? "ltr" : "rtl", lang: T === P_TXT.en ? "en" : "ar" });
}
let pLine = Promise.resolve();                          // إشعاران معًا: واحدًا بعد الآخر حتى لا يتكرر الفرق
self.addEventListener("push", (e) => { pLine = pLine.then(pRun, pRun); e.waitUntil(pLine); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((c) => { if (!c[0]) return self.clients.openWindow("./#docs"); c[0].postMessage("docs"); return c[0].focus(); }));
});
