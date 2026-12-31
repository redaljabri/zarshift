"use strict";
// ======================= ZAR Check: فروق بين ما كتبه الموظف والورقة =======================
// العنصر في الدفتر [رقم، وقت، نتيجة]: 1 مطابق، أو [[الحقل، المكتوب، الورقة]]. لا يُحسب الفرق خطأً إلا بعد أن يقرّه المشرف (night.ck)
const CKF = { d: "doc", l: "qty", b: "qty", k: "qty", p: "oth", s: "stm" };
const ckRes = (c) => c === 1 ? 1 : Array.isArray(c) ? c.filter((x) => Array.isArray(x) && Object.hasOwn(CKF, x[0])).slice(0, 6).map((x) => [x[0], latin(String(x[1])).slice(0, 20), latin(String(x[2])).slice(0, 20)]) : 0;
const ckKey = (s, n, c) => s.id + "|" + n + "|" + JSON.stringify(c);
const ckText = (c) => c.map(([f, a, b]) => f === "p" ? L.ckPaper(b) : f === "s" ? L.ckStm(b, [...a].map((k) => L.ckStms[k] || "").filter(Boolean).join(sepL())) : L.ckDiff(L.ckf[f], a, b)).join(isAr() ? "؛ " : "; ");
const ckOpen = async () => (await all("nights")).flatMap((n) => liveSheets(n).flatMap((s) => s.items.filter((x) => Array.isArray(x[2]) && x[2].length).map(([d, t, c]) => ({ date: n.date, s, d, t, c, k: ckKey(s, d, c), done: n.ck })))).filter((x) => !(x.done && x.done[x.k])).sort((a, b) => b.t - a.t);
// قصاصة الورقة: تُجلب عند العرض وتبقى في الذاكرة فقط. اسمها بصمة لا يعرفها الوسيط
const ckImg = new Map(), ckPicTag = (d, c) => { const k = d + "|" + JSON.stringify(c), v = ckImg.get(k); return `<button class="ckp" data-pic="${esc(k)}" aria-label="${L.ckPic}"${v && v.u ? "" : " hidden"}><img alt=""${v && v.u ? ` src="${v.u}"` : ""}></button>`; };
const ckPicId = async (K, k) => b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(K.pub + "|" + k)));
async function ckPics(root) {
  const K = SET.link; if (!K) return;
  await Promise.all([...new Set([...root.querySelectorAll(".ckp[hidden]")].map((b) => b.dataset.pic))].map(async (k) => {
    const was = ckImg.get(k); if (was && !was.u && Date.now() - was.t < 60000) return; let u = was && was.u;
    if (!u) {
      ckImg.set(k, { t: Date.now() });
      try {
        const r = await fetch(`${K.url}/pic/${await ckPicId(K, k)}`, { headers: { Authorization: "Bearer " + K.tok }, cache: "no-store", signal: AbortSignal.timeout(15000) }), { body } = r.ok ? await r.json() : {}; if (!body) return;
        u = URL.createObjectURL(new Blob([ub64((await liveUnseal(body)).img)], { type: "image/jpeg" })); ckImg.set(k, { u });
      } catch (e) { return; }
    }
    // الصفحة قد تُرسم من جديد أثناء التنزيل، فتوضع الصورة في كل مكان ينتظرها الآن
    for (const b of document.querySelectorAll(".ckp[hidden]")) if (b.dataset.pic === k) { b.querySelector("img").src = u; b.hidden = false; }
  }));
}
const ckZoom = (b) => { $("viewImg").src = b.querySelector("img").src; openD($("viewer")); };
let ckSeen = null;
async function drawChk() {
  const list = await ckOpen(), emps = await all("emps"), box = $("ckBox"), who = (x) => emps.find((e) => e.id === liveWhoOf(x.s, emps));
  const fresh = ckSeen ? list.filter((x) => !ckSeen.has(x.k)) : []; ckSeen = new Set(list.map((x) => x.k));
  if (fresh.length) { const x = fresh[0], e = who(x); toast(fresh.length > 1 ? L.ckNewN(fresh.length) : L.ckNew(x.d, e ? e.name : x.s.name || L.lvNoName)); if (navigator.vibrate) navigator.vibrate(200); }
  if (navigator.setAppBadge) (list.length ? navigator.setAppBadge(list.length) : navigator.clearAppBadge()).catch(() => {});
  box.hidden = !list.length; if (!list.length) { box.querySelector("[data-b]").innerHTML = ""; return; }
  $("ckSum").textContent = num(list.length);
  box.querySelector("[data-b]").innerHTML = list.slice(0, 20).map((x, i) => { const e = who(x); return `<div class="dc"><b>${L.dcDoc(`<bdi>${esc(x.d)}</bdi>`)}${sepL()}${esc(e ? e.name : x.s.name || L.lvNoName)}</b><p>${fmtD(x.date)}${sepL()}<bdi>${hm(x.t)}</bdi></p>${x.c.map((c) => `<p class="er">${esc(ckText([c]))}</p>`).join("")}${ckPicTag(x.d, x.c)}<div class="ckb"><button class="btn sm" data-i="${i}" data-v="1">${L.dcErr}</button><button class="btn s sm" data-i="${i}" data-v="0">${L.ckNo}</button></div></div>`; }).join("") + (list.length > 20 ? `<p class="hint">${L.ckMore(list.length - 20)}</p>` : "");
  ckPics(box);
  box.onclick = async (ev) => {
    const pic = ev.target.closest(".ckp"); if (pic) return ckZoom(pic);
    const b = ev.target.closest("[data-i]"); if (!b) return; const x = list[+b.dataset.i], e = who(x), yes = b.dataset.v === "1"; if (yes && !e) return toast(L.dcPickEmp);
    box.onclick = null; const id = uid();
    if (yes) await put("notes", { id, emp: e.id, k: "err", doc: x.d, et: CKF[x.c[0][0]], nd: x.date, t: Date.now(), text: `${L.dcDoc(x.d)}: ${ckText(x.c)}` });
    await ckSet(x, yes ? id : "no"); render();
    toast(yes ? L.dcSaved(e.name) : L.ckNoDone, L.undo, async () => { if (yes) await del("notes", id); await ckSet(x, null); ckSeen.add(x.k); render(); });
  };
}
async function ckSet(x, v) {
  const n = night && night.date === x.date ? night : await loadNight(x.date); n.ck = n.ck || {}; if (v) n.ck[x.k] = v; else delete n.ck[x.k]; await put("nights", n);
}
