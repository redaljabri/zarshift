"use strict";
// ======================= البحث عن مستند وتسجيل الخطأ عليه =======================
// الخطأ ملاحظة من نوع err في سجل الموظف، ومعها رقم المستند (doc) ونوع الخطأ (et) وليلة المستند (nd)
const ERR = ["qty", "drv", "veh", "doc", "prod", "stm", "oth"];
async function docFind(q) {
  const out = [], z = (s) => s.replace(/^0+(?=\d)/, "");
  for (const n of await all("nights")) for (const s of liveSheets(n)) for (const [d, t, c] of s.items) { const eq = z(d) === z(q); if (eq || (q.length >= 3 && d.includes(q))) out.push({ d, t, c, s, date: n.date, eq }); }
  const ex = out.filter((x) => x.eq); return (ex.length ? ex : out).sort((a, b) => b.t - a.t);
}
async function docOpen(q, only) {
  const M = $("m-live"), emps = await all("emps"), hit = (await docFind(q)).filter((x) => !only || x.s.id === only), list = hit.slice(0, 15), errs = (await all("notes")).filter((n) => n.k === "err" && n.doc);
  const who = (s) => emps.find((e) => e.id === liveWhoOf(s, emps));
  M.innerHTML = `<div class="top"><h2>${L.dcTitle} <bdi>${esc(q)}</bdi></h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div>` +
    list.map((x, i) => { const e = who(x.s), er = errs.filter((n) => n.doc === x.d && (!e || n.emp === e.id)); return `<div class="dc"><b>${esc(e ? e.name : x.s.name || L.lvNoName)}</b><p>${hit[0].eq ? "" : `<bdi>${esc(x.d)}</bdi>${sepL()}`}${fmtD(x.date)}${sepL()}<bdi>${hm(x.t)}</bdi></p>${Array.isArray(x.c) && x.c.length ? x.c.map((c) => `<p class="er">${esc(ckText([c]))}</p>`).join("") + ckPicTag(x.d, x.c) : ""}${er.map((n) => `<p class="er">${esc(n.text)}</p>`).join("")}<button class="btn s sm" data-i="${i}">${ic("pen")}${L.dcErr}</button></div>`; }).join("") +
    (list.length ? hit.length > list.length ? `<p class="hint">${L.dcMore(hit.length - list.length)}</p>` : "" : `<p class="hint">${L.dcNone}</p><button class="btn s" data-i="-1">${ic("pen")}${L.dcErr}</button>`);
  M.onclick = (ev) => {
    if (ev.target === M) return M.close(); const b = ev.target.closest("button"); if (!b) return; if (b.dataset.pic) return ckZoom(b); if (!("i" in b.dataset)) return M.close();
    const x = list[+b.dataset.i]; docErr({ q, only, d: x ? x.d : q, date: x ? x.date : nDate, e: x && who(x.s) }, emps);
  };
  openD(M); ckPics(M);
}
function docErr(c, emps) {
  const M = $("m-live"), chips = (id, a) => `<div class="chips" id="${id}">${a.map(([v, t]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="false">${esc(t)}</button>`).join("")}</div>`;
  let emp = c.e ? c.e.id : "", et = "";
  M.innerHTML = `<div class="top"><h2>${L.dcErr} <bdi>${esc(c.d)}</bdi></h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div>` +
    (c.e ? `<p>${esc(c.e.name)}${sepL()}${fmtD(c.date)}</p>` : `<span class="lab">${L.emp}</span>${chips("dcEmp", emps.filter((e) => e.active !== false).sort(byName).map((e) => [e.id, e.name]))}`) +
    `<span class="lab">${L.dcType}</span>${chips("dcType", ERR.map((k) => [k, L.errs[k]]))}<label class="lab" for="dcNote">${L.dcNote}</label><textarea id="dcNote" rows="2"></textarea>
    <div class="foot"><button class="btn s" data-back>${L.cancel}</button><button class="btn" data-ok>${L.save}</button></div>`;
  M.onclick = async (ev) => {
    if (ev.target === M) return M.close(); const b = ev.target.closest("button"); if (!b) return;
    const g = b.parentElement.id; if (g === "dcEmp") return press("dcEmp", emp = b.dataset.v); if (g === "dcType") return press("dcType", et = b.dataset.v);
    if ("back" in b.dataset) return docOpen(c.q, c.only); if (!("ok" in b.dataset)) return M.close();
    if (!emp) return toast(L.dcPickEmp); if (!et) return toast(L.dcPickType); b.disabled = true;
    const x = $("dcNote").value.trim(), n = { id: uid(), emp, k: "err", doc: c.d, et, nd: c.date, t: Date.now(), text: `${L.dcDoc(c.d)}: ${L.errs[et]}${x ? `. ${x}` : ""}` };
    await put("notes", n); M.close(); render(); nbDraw(); toast(L.dcSaved((emps.find((e) => e.id === emp) || {}).name || ""), L.undo, async () => { await del("notes", n.id); render(); nbDraw(); });
  };
  openD(M);
}
$("dcForm").onsubmit = (ev) => { ev.preventDefault(); const q = latin($("dcNo").value).replace(/\s/g, ""); if (!q) return $("dcNo").focus(); $("dcNo").blur(); docOpen(q); };
// أخطاء شهر: لكل موظف، ولكل نوع
const errDay = (n) => n.nd || ymd(new Date(n.t));
const errsOf = async (month) => (await all("notes")).filter((n) => n.k === "err" && errDay(n).startsWith(month));
const errTypes = (list) => { const c = {}; list.forEach((n) => { const k = ERR.includes(n.et) ? n.et : "oth"; c[k] = (c[k] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
