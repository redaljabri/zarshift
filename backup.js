"use strict";
// ======================= النسخ الاحتياطي التلقائي =======================
// كلمة السر ← PBKDF2 ← مفتاح تشفير لا يخرج من الهاتف + رمز دخول للمخزن. SET.bk = { url, tok, key, at }
// في المخزن: b-<صورة>.<جزء>، و s-<ختم>.<جزء> للسجلات، و m-<يوم>-<ختم> يُكتب أخيرًا فلا تُعتمد نسخة ناقصة
const BK_EVERY = 6 * 36e5, BK_PART = 1500000, BK_KEEP = 7;
const bkNorm = (p) => latin(String(p).normalize("NFKC")).toLowerCase().replace(/[\s\-_–—]/g, "");
async function bkKeys(pw, url) {
  const b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode("zarshift-backup-1"), iterations: 600000 }, await crypto.subtle.importKey("raw", new TextEncoder().encode(bkNorm(pw)), "PBKDF2", false, ["deriveBits"]), 512);
  return { url, key: b64u(b.slice(0, 32)), tok: b64u(b.slice(32)) };
}
const bkAes = (K) => crypto.subtle.importKey("raw", ub64(K.key), "AES-GCM", false, ["encrypt", "decrypt"]), bkAad = (n) => new TextEncoder().encode(n);
async function bkCall(K, method, n, body) {
  const r = await fetch(`${K.url}/bk${n ? "/" + n : ""}`, { method, body, headers: { Authorization: "Bearer " + K.tok }, cache: "no-store", signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error("bk " + r.status); return r;
}
const bkList = async (K) => (await (await bkCall(K, "GET")).json()).items;
async function bkPut(K, a, n, bytes) { const iv = rnd(12), ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: bkAad(n) }, a, bytes)), o = new Uint8Array(12 + ct.length); o.set(iv); o.set(ct, 12); await bkCall(K, "PUT", n, o); }
async function bkGet(K, a, n) { const b = new Uint8Array(await (await bkCall(K, "GET", n)).arrayBuffer()); return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12), additionalData: bkAad(n) }, a, b.slice(12))); }
const bkParts = (len) => Math.max(1, Math.ceil(len / BK_PART));
async function bkGetAll(K, a, base, n) { const p = []; for (let i = 0; i < n; i++) p.push(await bkGet(K, a, `${base}.${i}`)); return new Blob(p); }
const bkZip = async (blob, dir) => new Uint8Array(await new Response(blob.stream().pipeThrough(new (dir ? CompressionStream : DecompressionStream)("gzip"))).arrayBuffer());
// m-2026-12-31-<ختم>-<عدد الأجزاء>، الأحدث أولًا
const bkShots = (items) => items.map((x) => x.n.match(/^m-(\d{4}-\d\d-\d\d)-(\d+)-(\d+)$/)).filter(Boolean).map((m) => ({ n: m[0], day: m[1], at: +m[2], parts: +m[3] })).sort((a, b) => b.at - a.at);

let bkBusy = false, bkTry = 0;
async function bkRun(say) {
  const K = SET.bk; if (!K || bkBusy) return; bkBusy = true; bkTry = Date.now(); if (say) toast(L.bkWait);
  try {
    const a = await bkAes(K), have = await bkList(K), names = new Set(have.map((x) => x.n)), blobs = await all("blobs"), emps = await all("emps"), nights = await all("nights"), notes = await all("notes"), list = [];
    if (!emps.length && !notes.length && bkShots(have).length) throw new Error("empty");        // تطبيق فارغ لا يحل محل نسخة سابقة
    for (const b of blobs) {
      const n = bkParts(b.blob.size); list.push({ id: b.id, type: b.blob.type || "image/jpeg", n });
      for (let i = 0; i < n; i++) if (!names.has(`b-${b.id}.${i}`)) await bkPut(K, a, `b-${b.id}.${i}`, new Uint8Array(await b.blob.slice(i * BK_PART, (i + 1) * BK_PART).arrayBuffer()));
    }
    const { pinHash, pin, faceId, bk, ...set } = SET, at = Date.now(), z = await bkZip(new Blob([JSON.stringify({ app: "zarshift", v: 1, at, set, emps, nights, notes, blobs: list })]), 1), parts = bkParts(z.length);
    for (let i = 0; i < parts; i++) await bkPut(K, a, `s-${at}.${i}`, z.slice(i * BK_PART, (i + 1) * BK_PART));
    const me = `m-${ymd(new Date(at))}-${at}-${parts}`; await bkPut(K, a, me, new Uint8Array([1])); if (SET.bk !== K) return;
    K.at = SET.lastBackup = at; delete K.bad;
    // تبقى آخر نسخة من كل يوم لسبعة أيام، والصور المحذوفة تبقى حتى تنتهي النسخ التي تحتاجها
    const keep = [], days = new Set(); for (const s of bkShots([...have, { n: me }])) if (!days.has(s.day) && days.size < BK_KEEP) { days.add(s.day); keep.push(s); }
    const mk = new Set(keep.map((s) => s.n)), sk = new Set(keep.map((s) => String(s.at))), live = new Set(blobs.map((b) => b.id)), gone = K.gone || {}, next = {};
    for (const { n } of have) {
      const b = n.match(/^b-(.+)\.\d+$/); let drop = n[0] === "m" ? !mk.has(n) : n[0] === "s" ? !sk.has(n.slice(2).split(".")[0]) : false;
      if (b && !live.has(b[1])) { next[b[1]] = gone[b[1]] || at; drop = at - next[b[1]] > 30 * 864e5; }
      if (drop) await bkCall(K, "DELETE", n);
    }
    K.gone = next; saveSet(); if (say) toast(L.bkDone);
  } catch (e) { if (SET.bk === K) { K.bad = 1; saveSet(); } if (say) toast(e.message === "empty" ? L.bkHasEmpty : L.bkFail); } finally { bkBusy = false; }
  if (curPage === "set" && !locked) renderSet();
}
const bkTick = () => { const K = SET.bk; if (K && !locked && !document.hidden && Date.now() - (K.at || 0) > BK_EVERY && Date.now() - bkTry > 10 * 6e4) bkRun(); };
setInterval(bkTick, 30000);

function bkDraw() {
  const K = SET.bk, row = (a, t, i = "") => `<button class="opt go" data-a="${a}"><span>${t}</span>${i}</button>`;
  $("bkSet").innerHTML = K ? `<p class="opt"><span>${K.at ? L.bkLast(new Date(K.at).toLocaleString(loc(), { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })) : L.bkNever}${K.bad ? `<br><small>${L.bkFail}</small>` : ""}</span><i class="lv ${K.bad ? "net" : K.at ? "ok" : ""}"></i></p>` + row("now", L.bkNow) + row("get", L.bkRestore) + row("off", L.bkOff) : row("on", L.bkT, `<b>${L.bkOn}</b>`) + row("get", L.bkRestore);
}
$("bkSet").onclick = async (ev) => {
  const a = ev.target.closest("[data-a]")?.dataset.a; if (!a) return;
  if (a === "now") bkRun(1); else if (a === "off") { if (await ask(L.bkOffQ, L.bkOffB)) { delete SET.bk; saveSet(); bkDraw(); } } else bkAsk(a === "on");
};
const bkSuggest = () => { const A = "abcdefghjkmnpqrstuvwxyz23456789"; let s = ""; while (s.length < 12) { const v = rnd(1)[0]; if (v < A.length * 8) s += A[v % A.length]; } return s.match(/.{4}/g).join("-"); };
function bkAsk(on) {
  const M = $("m-live");
  M.innerHTML = `<div class="top"><h2>${on ? L.bkT : L.bkRestore}</h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div><form><label class="lab" for="bkPw">${L.bkPw}</label><input id="bkPw" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
    ${on ? `<button type="button" class="btn s sm" data-sug>${L.bkSug}</button><p class="hint">${L.bkPwHint}</p>` : ""}<div class="foot"><button type="button" class="btn s" data-x>${L.cancel}</button><button class="btn" id="bkOk">${on ? L.bkOn : L.next2}</button></div></form>`;
  M.onclick = (ev) => { if (ev.target === M) return M.close(); const b = ev.target.closest("button"); if (!b) return; if ("sug" in b.dataset) $("bkPw").value = bkSuggest(); else if ("x" in b.dataset) M.close(); };
  M.querySelector("form").onsubmit = async (ev) => {
    ev.preventDefault(); const pw = bkNorm($("bkPw").value); if (pw.length < 10 || /^\d+$/.test(pw)) return toast(on ? L.bkShort : L.bkNone);
    $("bkOk").disabled = true; toast(L.lvWait);
    try {
      const K = await bkKeys(pw, SET.link ? SET.link.url : RELAY), shots = bkShots(await bkList(K));
      if (!on) { if (!shots.length) { $("bkOk").disabled = false; return toast(L.bkNone); } return bkPick(K, shots); }
      M.close(); if (shots.length) { if (!(await all("emps")).length) return toast(L.bkHasEmpty); if (!await ask(L.bkHasQ, L.bkOn)) return; }
      SET.bk = K; saveSet(); bkDraw(); await bkRun(1);
    } catch (e) { if ($("bkOk")) $("bkOk").disabled = false; toast(L.bkNet); }
  };
  openD(M); $("bkPw").focus();
}
function bkPick(K, shots) {
  const M = $("m-live"), days = shots.filter((s, i) => shots.findIndex((x) => x.day === s.day) === i);
  M.innerHTML = `<div class="top"><h2>${L.bkPick}</h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div><div class="panel">${days.map((s, i) => `<button class="opt go" data-i="${i}"><span>${new Date(s.at).toLocaleString(loc(), { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}</span></button>`).join("")}</div>`;
  M.onclick = async (ev) => {
    if (ev.target === M) return M.close(); const b = ev.target.closest("button"); if (!b) return; if (!("i" in b.dataset)) return M.close();
    if (((await all("emps")).length || (await all("nights")).length) && !await ask(L.importConfirm, L.import)) return;
    M.querySelectorAll("button").forEach((x) => (x.disabled = true)); toast(L.bkLoad);
    try { await bkRestore(K, days[+b.dataset.i]); if (M.open) M.close(); } catch (e) { M.querySelectorAll("button").forEach((x) => (x.disabled = false)); toast(e instanceof SyntaxError || e.message === "bad" ? L.importBad : L.bkNet); }
  };
  openD(M);
}
async function bkRestore(K, s) {
  const a = await bkAes(K), d = JSON.parse(new TextDecoder().decode(await bkZip(await bkGetAll(K, a, `s-${s.at}`, s.parts)))); if (d.app !== "zarshift" || !STORES.every((x) => Array.isArray(d[x]))) throw new Error("bad");
  const blobs = []; for (const b of d.blobs) { try { blobs.push({ id: b.id, blob: new Blob([await bkGetAll(K, a, `b-${b.id}`, b.n)], { type: b.type }) }); } catch (e) { if (e.message !== "bk 404") throw e; } }   // صورة مفقودة لا تمنع استعادة السجلات
  await applyData(d, blobs); SET.bk = { url: K.url, tok: K.tok, key: K.key, at: s.at }; SET.lastBackup = s.at; saveSet(); renderSet(); liveSync();
}
