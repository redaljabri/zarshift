"use strict";
// ======================= صفحة المستندات والدفاتر =======================
const nmOf = (s, emps) => { const e = emps.find((x) => x.id === liveWhoOf(s, emps)); return e ? e.name : s.name || L.lvNoName; };
const bdT = (t) => `<bdi>${hm(t)}</bdi>`, nbStart = (s) => s.in || (s.items[0] && s.items[0][1]) || 0;
// في المناوبة الحالية تظهر كل الدفاتر المفتوحة الآن، حتى ما فُتح في المناوبة السابقة
async function openBooks() {
  const l = liveSheets(night).map((s) => ({ s, date: night.date }));
  if (nDate === shiftDate()) for (const d of [-1, 1]) { const n = await loadNight(addDays(nDate, d)); l.push(...liveSheets(n).map((s) => ({ s, date: n.date }))); }
  return l.filter((x) => liveIsOpen(x.s)).sort((a, b) => nbStart(a.s) - nbStart(b.s));
}
// الصف الوحيد في صفحة المناوبة
async function drawLink() {
  const n = night, open = (await openBooks()).length, bad = (await ckOpen()).length; if (night !== n) return;
  const c = new Set(liveSheets(n).flatMap((s) => s.items.map((x) => x[0]))).size;
  $("dLink").innerHTML = `${ic("file")}<span class="nm"><b>${L.docs}</b><small class="${bad ? "bad" : ""}">${bad ? L.docsNew(num(bad)) : L.docsOpen(open)}</small></span><strong>${num(c)}</strong>${ic(isAr() ? "L" : "R")}`;
}
let dSeq = 0;
async function renderDocs() {
  const seq = ++dSeq, want = nDate, n = night && night.date === want ? night : await loadNight(want), emps = await activeEmps(); if (seq !== dSeq) return;
  if (night !== n) { night = n; $("nNote").value = n.note || ""; $("evText").value = $("evTime").value = ""; }
  const today = nDate === shiftDate(); $("dDay").textContent = fmtD(nDate) + (today ? sepL() + L.tonight : ""); $("dNext").disabled = today;
  const everyone = await all("emps"), open = await openBooks(), ids = new Set(open.map((x) => x.s.id)); if (seq !== dSeq) return;
  const done = liveSheets(n).filter((s) => !ids.has(s.id) && (s.items.length || s.out)).map((s) => ({ s, date: n.date })).sort((a, b) => nbStart(a.s) - nbStart(b.s));
  const row = ({ s, date }) => {
    const x = s.items[s.items.length - 1], a = nbStart(s), b = s.out || (x && x[1]), live = ids.has(s.id);
    return `<button class="nb${live ? " on" : ""}" data-id="${esc(s.id)}" data-d="${date}"><span class="nm"><b>${esc(nmOf(s, everyone))}</b><small>${live ? L.nbSince(bdT(a)) : L.nbFromTo(bdT(a), b ? bdT(b) : "")}${date !== nDate ? sepL() + fmtD(date, { day: "numeric", month: "long" }) : ""}</small>${x && live ? `<small>${L.nbLast(`<bdi>${esc(x[0])}</bdi>`, bdT(x[1]))}</small>` : ""}</span><strong>${num(s.items.length)}</strong></button>`;
  };
  $("nbOpen").innerHTML = open.map(row).join("") || `<p class="hint">${today ? L.nbNone : L.nbNonePast}</p>`;
  $("nbOld").hidden = !done.length; $("nbDone").innerHTML = done.map(row).join("");
  await drawErrs(everyone, n); drawRank(emps.map((e) => [e, n.e[e.id] || {}])); await drawLive(emps); await drawChk();
}
async function drawErrs(emps, n) {
  const m = await errsOf(n.date.slice(0, 7)), l = m.filter((x) => errDay(x) === n.date).sort((a, b) => b.t - a.t); if (night !== n) return;
  $("erSum").textContent = m.length ? L.erMonth(num(m.length)) : "";
  $("erList").innerHTML = l.map((x) => `<div class="dc er1"><div class="nm"><b>${esc((emps.find((e) => e.id === x.emp) || {}).name || L.lvNoName)}</b><p>${esc(x.text)}</p></div><button class="ib" data-id="${x.id}" aria-label="${L.delete}">${ic("x")}</button></div>`).join("") || `<p class="hint">${L.erNone}</p>`;
}
$("erList").onclick = async (ev) => {
  const b = ev.target.closest("[data-id]"); if (!b) return; const x = (await all("notes")).find((n) => n.id === b.dataset.id); if (!x) return;
  await del("notes", x.id); render(); toast(L.erDel, L.undo, async () => { await put("notes", x); render(); });
};
$("dLink").onclick = () => { go("docs"); $("p-docs").scrollTop = 0; };
$("dBack").onclick = () => go("night");
$("dPrev").onclick = () => goDay(addDays(nDate, -1));
$("dNext").onclick = () => { if (nDate !== shiftDate()) goDay(addDays(nDate, 1)); };
$("nbOpen").onclick = $("nbDone").onclick = (ev) => { const b = ev.target.closest("[data-id]"); if (b) nbShow(b.dataset.id, b.dataset.d); };

// ----- الدفتر كما يظهر على الحاسوب: 25 صفًا × 4 أعمدة، والتذييل نفسه
let nbCur = null;
async function nbShow(id, date) { nbCur = { id, date }; $("m-nb").innerHTML = ""; if (await nbDraw(1)) openD($("m-nb")); }
async function nbDraw(first) {
  const M = $("m-nb"), cur = nbCur; if (!cur || (!first && !M.open)) return false;
  const n = night && night.date === cur.date ? night : await loadNight(cur.date), s = liveSheets(n).find((x) => x.id === cur.id); if (!s) { if (M.open) M.close(); return false; }
  const emps = await all("emps"), errs = (await all("notes")).filter((x) => x.k === "err" && x.doc && errDay(x) === cur.date), c = await liveCheckOf(n); if (nbCur !== cur) return false;
  const me = liveWhoOf(s, emps), er = new Set(errs.filter((x) => x.emp === me).map((x) => x.doc)), dup = new Set(c.dup.map((x) => x.n)), it = s.items, name = nmOf(s, emps);
  const kind = (x) => er.has(x[0]) || (Array.isArray(x[2]) && x[2].length && !(n.ck && n.ck[ckKey(s, x[0], x[2])])) ? "bad" : dup.has(x[0]) ? "dup" : "";
  const a = nbStart(s), b = s.out || 0, pages = Math.max(1, Math.ceil(it.length / 100)), kinds = new Set(it.map(kind)), long = Math.max(5, ...it.map((x) => x[0].length));
  const tm = (t) => t ? new Date(t).toLocaleTimeString(isAr() ? "ar-u-nu-latn" : "en", { hour: "numeric", minute: "2-digit", hour12: true }) : "", F = (k, v) => `<div>${k}: <span>${v}</span></div>`;
  let html = "";
  for (let p = 0; p < pages; p++) {
    let rows = "";
    for (let r = 0; r < 25; r++) { rows += "<tr>"; for (let q = 0; q < 4; q++) { const k = p * 100 + q * 25 + r, x = it[k]; rows += `<td class="i">${k + 1}</td><td class="v ${x ? kind(x) : ""}">${x ? `<button data-n="${esc(x[0])}">${esc(x[0])}</button>` : ""}</td>`; } rows += "</tr>"; }
    html += `<div class="sheetp"><table style="--n:${long}"><tbody>${rows}</tbody></table><div class="ft">${F(L.nbName, esc(name))}${F(L.nbDate, a ? `<bdi>${new Date(a).getMonth() + 1}/${new Date(a).getDate()}</bdi>` : "")}${F(L.nbIn, tm(a))}${F(L.nbOut, tm(b))}${pages > 1 ? F(L.nbPage, `<bdi>${p + 1}/${pages}</bdi>`) : ""}</div></div>`;
  }
  const y = M.scrollTop, msg = M.contains(toastEl);
  M.innerHTML = `<div class="top"><button class="ib" data-x aria-label="${L.back}">${ic(isAr() ? "R" : "L")}</button><div class="gr"><h2>${L.nbTitle(esc(name))}</h2><small>${liveIsOpen(s) ? L.nbSince(bdT(a)) + sepL() : ""}${L.nbCount(num(it.length))}</small></div></div>${html}
    ${kinds.has("bad") || kinds.has("dup") ? `<p class="key">${kinds.has("bad") ? `<span class="bad">${L.nbBad}</span>` : ""}${kinds.has("dup") ? `<span class="dup">${L.nbDup}</span>` : ""}</p>` : ""}${it.length ? `<p class="hint">${L.nbTap}</p>` : ""}`;
  if (msg) M.append(toastEl);
  M.scrollTop = y; M.onclick = (ev) => { const t = ev.target.closest("button"); if (!t) return; if ("x" in t.dataset) M.close(); else docOpen(t.dataset.n, s.id); };
  M.onclose = () => { nbCur = null; if (curPage === "docs") render(); };
  return true;
}
// الضغط على الإشعار يفتح هذه الصفحة
if (location.hash === "#docs") { history.replaceState(null, "", location.pathname + location.search); go("docs"); }
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", (e) => { if (e.data === "docs") { nDate = shiftDate(); go("docs"); } });
