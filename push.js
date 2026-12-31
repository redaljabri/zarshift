"use strict";
// ======================= الإشعار والتطبيق مغلق =======================
// الوسيط يرسل إشعارًا فارغًا عند وصول فرق جديد، وملف push-sw.js يقرأ التفاصيل ويفكها على الهاتف ويعرضها
const pushOk = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const pushDB = () => new Promise((ok, no) => { const r = indexedDB.open("zarshift-push", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function pushSave(v) { const d = await pushDB(); await new Promise((ok, no) => { const t = d.transaction("kv", "readwrite"); v ? t.objectStore("kv").put(v, "s") : t.objectStore("kv").delete("s"); t.oncomplete = ok; t.onerror = () => no(t.error); }); d.close(); }
async function pushLoad() { const d = await pushDB(); const v = await new Promise((ok) => { const q = d.transaction("kv").objectStore("kv").get("s"); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); }); d.close(); return v; }
const pushPut = (K, b, test) => fetch(`${K.url}/push${test ? "?test=1" : ""}`, { method: "PUT", headers: { Authorization: "Bearer " + K.tok }, body: JSON.stringify(b), signal: AbortSignal.timeout(20000) });
async function pushSub(K, fresh) {
  const reg = await navigator.serviceWorker.ready; let s = await reg.pushManager.getSubscription();
  if (s && fresh) { await s.unsubscribe(); s = null; }
  return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: ub64(K.vap.pub) });
}
async function pushOn() {
  if (!pushOk()) return toast(L.puHome);
  if (await Notification.requestPermission() !== "granted") return toast(L.puDenied); toast(L.lvWait);
  const K = SET.link;
  try {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign"]);
    K.vap = { pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)), jwk: await crypto.subtle.exportKey("jwk", kp.privateKey) };
    const s = await pushSub(K, true), seen = (await all("nights")).flatMap((n) => liveSheets(n).flatMap((x) => x.items.filter((i) => Array.isArray(i[2])).map((i) => ckKey(x, i[0], i[2]))));
    await pushSave({ url: K.url, tok: K.tok, prv: K.prv, lang: SET.lang, seq: K.seq || 0, seen: seen.slice(-800), test: 1 });
    const r = await pushPut(K, { ep: s.endpoint, pub: K.vap.pub, jwk: K.vap.jwk }, true);
    if (r.status === 404) throw new Error("old"); const j = r.ok ? await r.json() : {}; if (!(j.push >= 200 && j.push < 300)) throw new Error("push " + (j.push || r.status));
    K.ep = s.endpoint; saveSet(); toast(L.puDone);
  } catch (e) { delete K.vap; delete K.ep; saveSet(); pushSave(null).catch(() => {}); toast(e.message === "old" ? L.puOld : `${L.puFail} (${String(e.message || e).slice(0, 60)})`); }
  if (curPage === "set") drawLiveSet();
}
async function pushOff(K) {
  delete K.vap; delete K.ep; saveSet(); await pushSave(null).catch(() => {}); pushPut(K, {}).catch(() => {});
  try { const s = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) {}
}
// الهاتف قد يبدّل عنوان الإشعارات وحده، فيُفحص عند كل فتح
async function pushCheck() {
  const K = SET.link; if (!K || !K.vap || !pushOk() || Notification.permission !== "granted") return;
  try {
    const v = await pushLoad(); if (!v || v.tok !== K.tok) return; if (v.lang !== SET.lang) await pushSave({ ...v, lang: SET.lang });
    const s = await pushSub(K); if (s.endpoint !== K.ep && (await pushPut(K, { ep: s.endpoint, pub: K.vap.pub, jwk: K.vap.jwk })).ok) { K.ep = s.endpoint; saveSet(); }
  } catch (e) {}
}
