"use strict";
// ======================= الربط المباشر مع Daftar =======================
// كل لابتوب يرسل ورقته مشفرة بمفتاح هذا الهاتف إلى الوسيط، والهاتف وحده يفكها. SET.link = { url, tok, room, pub, prv, seq }
const LIVE_EVERY = 5000, b64u = (b) => { let s = ""; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const ub64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const RELAY = "https://zarshift-live.aliredafui.workers.dev";   // يظهر جاهزًا في الإعدادات
const EC = { name: "ECDH", namedCurve: "P-256" };
let liveState = "", liveBusy = false, liveKey = null;

async function liveUnseal(body) {
  const [pk, iv, ct] = body.split(".").map(ub64), K = SET.link;
  if (!liveKey || liveKey.id !== K.room) liveKey = { id: K.room, k: await crypto.subtle.importKey("jwk", K.prv, EC, false, ["deriveBits"]) };
  const bits = await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", pk, EC, false, []) }, liveKey.k, 256);
  const key = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", bits), "AES-GCM", false, ["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct)));
}
async function liveOpen(body) {
  const d = await liveUnseal(body);
  if (typeof d.id !== "string" || !Array.isArray(d.items)) throw 0;
  return { id: d.id, start: +d.start || 0, in: +d.in || 0, out: +d.out || 0, name: String(d.name || "").slice(0, 60), emp: typeof d.emp === "string" ? d.emp.slice(0, 40) : "", items: d.items.filter((x) => Array.isArray(x) && x[0] && +x[1]).map(([n, t, c]) => { const r = ckRes(c); return r ? [latin(n).slice(0, 24), +t, r] : [latin(n).slice(0, 24), +t]; }) };
}
const liveCode = () => { const K = SET.link; return `ZS1.${K.pub}.${K.room}.${b64u(new TextEncoder().encode(K.url))}`; };
const liveGet = async (url, tok, after) => { const r = await fetch(`${url}/read?after=${after}`, { headers: { Authorization: "Bearer " + tok }, cache: "no-store", signal: AbortSignal.timeout(12000) }); if (!r.ok) throw new Error("net"); return r.json(); };

async function liveConnect(raw) {
  let url; try { url = new URL(/^https?:/.test(raw.trim()) ? raw.trim() : "https://" + raw.trim()).origin; } catch (e) { throw new Error("url"); }
  const hi = await (await fetch(url + "/", { cache: "no-store", signal: AbortSignal.timeout(12000) })).json(); if (hi.app !== "zarshift-live") throw new Error("url");
  const kp = await crypto.subtle.generateKey(EC, true, ["deriveBits"]), tok = b64u(rnd(32));
  const link = { url, tok, room: b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(tok))), pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)), prv: await crypto.subtle.exportKey("jwk", kp.privateKey), seq: 0 };
  await liveGet(url, tok, 0); SET.link = link; saveSet(); liveState = "ok";
}

// ----- توزيع الدفاتر على المناوبات
// الدفتر كله لمناوبة واحدة هي التي فُتح فيها، من اختيار الموظف اسمه إلى إغلاقه، مهما تأخر
const LIVE_MAX = 16 * 36e5;
function liveDate(sh) { const t = sh.in || sh.start || (sh.items[0] && sh.items[0][1]); if (!t || !(sh.in || sh.items.length)) return ""; const d = new Date(t); if (d.getHours() < 12) d.setDate(d.getDate() - 1); return ymd(d); }
const liveIsOpen = (s) => !!s.in && !s.out && Date.now() - s.in < LIVE_MAX;
// الاسم المكتوب على اللابتوب قد يكون الاسم الأول فقط
function liveWho(name, emps) {
  const k = fold(name).trim().replace(/\s+/g, " "); if (!k) return "";
  const al = (SET.alias || {})[k]; if (al && emps.some((e) => e.id === al)) return al;
  const w = k.split(" "), hit = emps.filter((e) => { const n = fold(e.name).trim().split(/\s+/); let i = 0; return n[0] === w[0] && w.every((x) => { while (i < n.length && n[i] !== x) i++; return i++ < n.length; }); });
  const same = hit.filter((e) => fold(e.name).trim().replace(/\s+/g, " ") === k);
  return same.length === 1 ? same[0].id : hit.length === 1 ? hit[0].id : "";
}
// من اختار نفسه من القائمة يصل معرّفه، فلا حاجة إلى تخمين الاسم
const liveWhoOf = (s, emps) => s.emp && emps.some((e) => e.id === s.emp) ? s.emp : liveWho(s.name, emps);
const liveSheets = (n) => Object.entries(n.live || {}).map(([id, s]) => ({ id, ...s }));
// يحدّث حضور الموظف وعدد فوجراته من أوراقه، ولا يلمس ما كتبه المشرف بيده
function liveApply(n, emps) {
  const got = {}; liveSheets(n).forEach((s) => { const id = liveWhoOf(s, emps); if (id) (got[id] = got[id] || new Set()) && s.items.forEach((x) => got[id].add(x[0])); });
  for (const id of new Set([...Object.keys(got), ...Object.keys(n.e)])) {
    const c = got[id] ? got[id].size : 0, r = n.e[id] || (n.e[id] = {});
    if (got[id]) { if (!r.st && !r.aSt) { r.st = "p"; r.aSt = 1; } if (!r.vou || r.vou === r.aVou) r.vou = r.aVou = c ? String(c) : ""; }
    else { if (r.aVou !== undefined) { if (r.vou === r.aVou) r.vou = ""; delete r.aVou; } if (r.aSt) { if (r.st === "p") r.st = ""; delete r.aSt; } }
  }
}
async function liveStore(sheets) {
  const emps = await all("emps"), dates = new Set(), parts = sheets.map((s) => [s, liveDate(s)]), ids = new Set(sheets.map((s) => s.id));
  parts.forEach(([, p]) => p && dates.add(p));
  (await all("nights")).forEach((n) => { if (n.live && Object.keys(n.live).some((k) => ids.has(k))) dates.add(n.date); });
  for (const d of dates) {
    const cur = night && night.date === d ? night : null, n = cur || await loadNight(d); n.live = n.live || {};
    for (const [s, p] of parts) if (p === d) n.live[s.id] = { name: s.name, emp: s.emp, in: s.in, out: s.out, items: s.items }; else delete n.live[s.id];
    liveApply(n, emps); await put("nights", n);
    if (!cur && night && night.date === d) night = null;   // فُتحت هذه المناوبة أثناء الحفظ، فتُقرأ من جديد
  }
  return dates;
}
// أسماء الموظفين الفعّالين تُرسل إلى اللابتوبات كي يختار كل واحد نفسه. الاسم والوظيفة فقط، ومفتاحها مشتق من رمز الربط
let staffAt = 0;
async function liveStaff(K) {
  const list = JSON.stringify((await activeEmps()).map((e) => [e.id, e.name, e.role || ""])); if (K.staff === list || Date.now() - staffAt < 60000 && K.old) return; staffAt = Date.now();
  const key = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", new TextEncoder().encode("staff:" + K.pub)), "AES-GCM", false, ["encrypt"]), iv = rnd(12);
  const body = [iv, await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(list))].map(b64u).join(".");
  const r = await fetch(K.url + "/staff", { method: "PUT", headers: { Authorization: "Bearer " + K.tok }, body, signal: AbortSignal.timeout(12000) }), old = K.old;
  if (r.ok) { K.staff = list; delete K.old; } else if (r.status === 404) K.old = 1; else throw new Error("net");
  if (SET.link === K) saveSet(); if (old !== K.old && curPage === "set") drawLiveSet();
}
async function liveSync() {
  if (!SET.link || locked || liveBusy || document.hidden) return; liveBusy = true; const was = liveState, K = SET.link; let hit = false;
  try {
    for (let i = 0; i < 40; i++) {
      const r = await liveGet(K.url, K.tok, K.seq); if (SET.link !== K) return;
      if (r.last < K.seq) { K.seq = 0; delete K.staff; saveSet(); continue; }          // الوسيط أُعيد إنشاؤه
      if (!r.rows.length) break;
      const ok = []; for (const x of r.rows) { try { ok.push(await liveOpen(x.body)); } catch (e) {} }
      const ds = await liveStore(ok); if (ok.length && !locked) await drawChk(); hit = hit || ds.has(nDate);
      K.seq = r.rows[r.rows.length - 1].seq; saveSet(); if (r.rows.length < 100) break;
    }
    await liveStaff(K); liveState = "ok";
  } catch (e) { liveState = "net"; } finally { liveBusy = false; }
  if ($("m-nb").open && !locked) { if (hit) nbDraw(); }
  else if ((curPage === "night" || curPage === "docs") && !locked && !document.querySelector("dialog[open]") && (hit || was !== liveState || !night)) render();
  else if (curPage === "set" && was !== liveState) drawLiveSet();
}
setInterval(liveSync, LIVE_EVERY); addEventListener("online", liveSync);

// ----- فحص الأرقام: المكرر والناقص
// الأرقام المتقاربة تسلسل واحد. الفراغ الكبير يعني تسلسلًا آخر، فلا يُحسب ما بينهما ناقصًا
const SEQ_GAP = 30;
function liveCheck(sheets, others) {
  const by = new Map(); sheets.forEach((s) => s.items.forEach(([n, t]) => { if (!by.has(n)) by.set(n, []); by.get(n).push({ s, t }); }));
  const dup = [...by].filter(([, a]) => new Set(a.map((x) => x.s.id)).size > 1).map(([n, a]) => ({ n, a: a.sort((x, y) => x.t - y.t) }));
  const groups = {}; for (const n of by.keys()) if (/^\d{1,15}$/.test(n)) (groups[n.length] = groups[n.length] || []).push(+n);
  const miss = [], seqs = []; const far = [];
  for (const [len, g] of Object.entries(groups)) {
    g.sort((a, b) => a - b); const cl = []; g.forEach((v) => { const c = cl[cl.length - 1]; if (c && v - c[c.length - 1] <= SEQ_GAP) c.push(v); else cl.push([v]); });
    for (const c of cl) {
      const a = c[0], b = c[c.length - 1];
      if (c.length < 5 || c.length / (b - a + 1) < .5) { if (c.length <= 2 && by.size >= 20) far.push(...c.map((v) => String(v).padStart(+len, "0"))); continue; }
      const has = new Set(c), m = []; for (let v = a; v <= b; v++) { const k = String(v).padStart(+len, "0"); if (!has.has(v) && !others.has(k)) m.push(k); }
      seqs.push({ a: String(a).padStart(+len, "0"), b: String(b).padStart(+len, "0"), c: c.length, m: m.length }); miss.push(...m);
    }
  }
  return { count: by.size, dup, miss, seqs, far: seqs.length ? far : [] };
}
async function liveCheckOf(n) {
  const o = new Set(); for (const d of [-1, 1]) liveSheets(await loadNight(addDays(n.date, d))).forEach((s) => s.items.forEach((x) => o.add(x[0])));
  return liveCheck(liveSheets(n), o);
}
const hm = (t) => new Date(t).toTimeString().slice(0, 5), sepL = () => isAr() ? "، " : ", ";

// ----- العرض في صفحة المناوبة
async function drawLive(emps) {
  const box = $("liveBox"), n = night, sh = liveSheets(n), today = nDate === shiftDate();
  $("lvState").className = "lv " + (liveState || "wait"); $("lvState").textContent = SET.link && today ? (liveState === "net" ? L.lvOff : liveState === "ok" ? L.lvOn : L.lvWait) : ""; box.hidden = !sh.length; if (box.hidden) return;
  const c = await liveCheckOf(n); if (night !== n) return;
  const nm = (s) => { const e = emps.find((x) => x.id === liveWhoOf(s, emps)); return e ? e.name : s.name || L.lvNoName; };
  const last = sh.reduce((m, s) => { const x = s.items[s.items.length - 1]; return !x ? m : !m || x[1] > m.t ? { t: x[1], n: x[0], s } : m; }, null);
  const unk = [...new Set(sh.filter((s) => s.name && !liveWhoOf(s, emps)).map((s) => s.name))];
  box.querySelector("[data-b]").innerHTML = `<div class="figs"><div><b>${num(c.count)}</b><span>${L.lvDocs}</span></div><div><b class="${c.miss.length ? "warn" : ""}">${num(c.miss.length)}</b><span>${L.lvMiss}</span></div><div><b class="${c.dup.length ? "bad" : ""}">${num(c.dup.length)}</b><span>${L.lvDup}</span></div></div>
    ${last ? `<p class="hint">${L.lvLast(`<bdi>${esc(last.n)}</bdi>`, esc(nm(last.s)), `<bdi>${hm(last.t)}</bdi>`)}</p>` : ""}${sh.some((s) => s.items.some((x) => x[2])) ? `<p class="hint">${L.ckCount(num(new Set(sh.flatMap((s) => s.items.filter((x) => x[2]).map((x) => x[0]))).size), num(c.count))}</p>` : ""}` +
    unk.map((u) => `<div class="nudge"><span>${L.lvWho(esc(u))}</span><button class="lnk" data-who="${esc(u)}">${L.lvPick}</button></div>`).join("") +
    (c.dup.length || c.miss.length || c.far.length ? `<button class="btn s" data-more>${L.lvMore}</button>` : "");
  box.onclick = (ev) => { const b = ev.target.closest("button"); if (!b) return; if (b.dataset.who) livePick(b.dataset.who, emps); else if ("more" in b.dataset) liveDetails(c, nm); };
}
function livePick(name, emps) {
  const M = $("m-live");
  M.innerHTML = `<div class="top"><h2>${L.lvWho(esc(name))}</h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div><div class="chips">${emps.map((e) => `<button class="chip" data-id="${e.id}">${esc(e.name)}</button>`).join("")}</div>`;
  M.onclick = async (ev) => {
    const b = ev.target.closest("button"); if (!b) return; if (!b.dataset.id) return M.close();
    SET.alias = { ...SET.alias, [fold(name).trim().replace(/\s+/g, " ")]: b.dataset.id }; saveSet(); const list = await all("emps");
    for (const n of await all("nights")) if (n.live) { const x = night && night.date === n.date ? night : n; liveApply(x, list); await put("nights", x); }
    M.close(); render();
  };
  openD(M);
}
function liveDetails(c, nm) {
  const M = $("m-live"), nums = (a) => `<div class="nums">${a.map((x) => `<bdi>${esc(x)}</bdi>`).join("")}</div>`;
  M.innerHTML = `<div class="top"><h2>${L.lvTitle}</h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div>` +
    (c.miss.length ? `<span class="lab">${L.lvMiss} (${c.miss.length})</span><p class="hint">${L.lvMissHint}</p>${nums(c.miss)}` : "") +
    (c.dup.length ? `<span class="lab">${L.lvDup} (${c.dup.length})</span>${c.dup.map((d) => `<div class="note"><p><b><bdi>${esc(d.n)}</bdi></b> ${d.a.map((x) => `${esc(nm(x.s))} <bdi>${hm(x.t)}</bdi>`).join(sepL())}</p></div>`).join("")}` : "") +
    (c.far.length ? `<span class="lab">${L.lvFar} (${c.far.length})</span><p class="hint">${L.lvFarHint}</p>${nums(c.far)}` : "") +
    `<div class="foot"><button class="btn s" data-x>${L.close}</button><button class="btn" data-sh>${ic("share")}${L.lvShare}</button></div>`;
  M.onclick = (ev) => {
    if (ev.target === M) return M.close(); const b = ev.target.closest("button"); if (!b) return;
    if ("sh" in b.dataset) share([`${L.lvTitle} ${nDate}`, `${L.lvDocs}: ${c.count}`, c.miss.length && `${L.lvMiss} (${c.miss.length}): ${c.miss.join(sepL())}`, c.dup.length && `${L.lvDup}:\n` + c.dup.map((d) => `${d.n}: ${d.a.map((x) => `${nm(x.s)} ${hm(x.t)}`).join(sepL())}`).join("\n"), c.far.length && `${L.lvFar}: ${c.far.join(sepL())}`].filter(Boolean).join("\n"), L.lvTitle);
    else M.close();
  };
  openD(M);
}
// دفتر موظف واحد داخل نافذته: من فتحه إلى إغلاقه
function liveOfEmp(id, emps) {
  const mine = liveSheets(night).filter((s) => liveWhoOf(s, emps) === id), it = mine.flatMap((s) => s.items).sort((a, b) => a[1] - b[1]); if (!mine.length) return "";
  const t = [...mine.flatMap((s) => [s.in, s.out]), ...it.map((x) => x[1])].filter(Boolean), a = Math.min(...t), b = Math.max(...t), c = new Set(it.map((x) => x[0])).size, B = (x) => `<bdi>${hm(x)}</bdi>`;
  return `<details class="docs"><summary>${mine.some(liveIsOpen) ? L.lvEmpOpen(c, B(a)) : L.lvEmp(c, B(a), B(b))}</summary><div class="nums">${it.map(([n, t]) => `<bdi>${esc(n)}<small>${hm(t)}</small></bdi>`).join("")}</div></details>`;
}

// يحذف من الوسيط ما وصل إلى هذا الهاتف فقط. قصاصات الفروق التي لم تُراجع تبقى
async function liveClear() {
  const K = SET.link, call = async (m, q = "") => { const r = await fetch(`${K.url}/docs${q}`, { method: m, headers: { Authorization: "Bearer " + K.tok }, cache: "no-store", signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("net"); return r.json(); };
  toast(L.lvWait);
  try {
    await liveSync(); if (liveState !== "ok" || liveBusy) throw new Error("net");
    const u = await call("GET"); if (!u.sheets && !u.pics) return toast(L.lvClrNone);
    if (!await ask(L.lvClrQ(num(u.sheets), u.bytes < 1e6 ? Math.ceil(u.bytes / 1000) + " KB" : (u.bytes / 1e6).toFixed(1) + " MB"), L.lvClrB)) return;
    const keep = await Promise.all((await ckOpen()).slice(0, 60).map((x) => ckPicId(K, x.d + "|" + JSON.stringify(x.c))));
    await call("DELETE", `?upto=${K.seq}&keep=${keep.join(",")}`); toast(L.lvClrDone);
  } catch (e) { toast(L.lvBad); }
}

// ----- الإعدادات
function drawLiveSet() {
  const K = SET.link; $("lvSet").innerHTML = K ? `<p class="opt"><span>${liveState === "net" ? L.lvOff : L.lvOn}</span><i class="lv ${liveState || "wait"}"></i></p><button class="opt go" data-a="push"><span>${L.puT}</span><b>${K.ep ? L.puOn : L.puOff}</b></button><button class="opt go" data-a="code"><span>${L.lvCode}</span>${ic("share")}</button><button class="opt go" data-a="clr"><span>${L.lvClr}</span></button><button class="opt go" data-a="off"><span>${L.lvUnlink}</span></button>`
    : `<label class="opt col1"><span>${L.lvUrl}</span><input id="lvUrl" dir="ltr" inputmode="url" autocapitalize="off" autocomplete="off" value="${RELAY}"></label><button class="opt go" data-a="on"><span>${L.lvLink}</span></button>`;
  $("lvHint").textContent = K ? K.old ? L.lvOld : L.lvHintOn : L.lvHint;
}
$("lvSet").onclick = async (ev) => {
  const a = ev.target.closest("[data-a]")?.dataset.a; if (!a) return;
  if (a === "push") { if (!SET.link.ep) pushOn(); else if (await ask(L.puOffQ, L.puOffB)) { await pushOff(SET.link); drawLiveSet(); } }
  else if (a === "clr") liveClear();
  else if (a === "code") share(liveCode(), "ZAR Shift");
  else if (a === "off") { if (await ask(L.lvUnlinkQ, L.lvUnlink)) { if (SET.link.vap) pushOff(SET.link); delete SET.link; liveState = ""; saveSet(); drawLiveSet(); } }
  else { const v = $("lvUrl").value; if (!v.trim()) return $("lvUrl").focus(); toast(L.lvWait); try { await liveConnect(v); drawLiveSet(); toast(L.lvDone); liveSync(); } catch (e) { toast(L.lvBad); } }
};
