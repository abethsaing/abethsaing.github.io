// The project brief: style first, then the project, then one message with everything in it. The draft stays on this device.
import { $, $$, calm, copy, countTo } from "./motion.js";
import { getWhatsAppLink } from "./brand.config.js";
import { range, rupiah, turnaround } from "./pricing.js";
import { films } from "./media.js";
import { dna, project, defaults, result, price, level, word, briefMessage } from "./brief.data.js";
const KEY = "abeth-brief-1"; let api = null;
export const openBrief = (seed) => (api ??= setup()).open(seed);
function setup() {
  const d = $("#brief"), f = $("#br-f"), pages = $$("[data-pg]", d); let s = { ...defaults }, at = 0, text = "", back = null;
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) s = { ...s, ...o }; } catch {}
  const put = () => { for (const q of [...dna, ...project]) $$(`[name="b-${q.id}"]`, f).forEach((i) => (i.checked = [].concat(s[q.id]).includes(i.value))); $("#b-qty").value = s.qty; $("#b-notes").value = s.notes; };
  const read = () => { for (const q of [...dna, ...project]) { const v = $$(`[name="b-${q.id}"]:checked`, f).map((i) => i.value); s[q.id] = q.many ? v : v[0] ?? s[q.id]; } const n = Math.round(+$("#b-qty").value); if (n >= 1 && n <= 50) s.qty = n; s.notes = $("#b-notes").value; };
  const row = (k, v) => { const r = document.createElement("div"); r.append(Object.assign(document.createElement("dt"), { textContent: k }), Object.assign(document.createElement("dd"), { textContent: v })); return r; };
  const draw = () => {
    const p = price(s), r = result(s), show = p.pack; text = briefMessage(s); $("#br-send").href = getWhatsAppLink(text);
    $("#br-lv").textContent = `Estimate, ${level(s).toLowerCase()}${p.qty > 1 ? ` × ${p.qty}` : ""}`; countTo($("#br-price"), [p.e.low, p.e.high], range); $("#br-pk").textContent = show ? `${show.name} covers this for ${rupiah(show.price)}` : "Final price is confirmed after I see the footage";
    $("#br-style").textContent = r.main.name; $("#br-mix").textContent = `${r.main.text}${r.second ? ` With a touch of ${r.second.name}.` : ""}`;
    $("#br-dna").replaceChildren(...r.rank.filter((x) => x.share).map((x) => { const b = document.createElement("p"), i = document.createElement("i"); i.style.width = `${x.share}%`; b.append(Object.assign(document.createElement("span"), { textContent: x.name }), i, Object.assign(document.createElement("b"), { textContent: `${x.share}%` })); return b; }));
    const ref = films.find((x) => x.id === r.main.film); $("#br-film").textContent = `Watch an example: ${ref.title}`; $("#br-film").dataset.film = ref.id;
    $("#br-rows").replaceChildren(row("Videos", p.qty), ...[...project, ...dna].map((q) => row(q.label.replace("?", ""), q.id === "ref" ? films.find((x) => x.id === s.ref).title : word(s, q.id) || "–")), row("Schedule", p.express ? "Faster than normal, agreed first" : turnaround({ format: p.long ? "long" : "short", complexity: p.full ? "complex" : "simple", qty: p.qty })[0]), row("50% down payment", range(p.e.depositLow, p.e.depositHigh)), ...(s.notes.trim() ? [row("Notes", s.notes.trim())] : []));
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  };
  const go = (n, focus = true) => { const dir = n >= at ? 1 : -1; at = n; pages.forEach((p, i) => (p.hidden = i !== n)); $$("[data-st]", d).forEach((b, i) => { i === n ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); b.parentElement.classList.toggle("past", i <= n); }); $("#br-back").hidden = !n; $("#br-next").hidden = n === 2; $("#br-send").hidden = n !== 2; $("#br-body").scrollTop = 0; if (!calm.matches) pages[n].animate({ transform: [`translateX(${dir * 50}px)`, "none"], opacity: [0, 1] }, { duration: 400, easing: "cubic-bezier(.16,1,.3,1)" }); if (focus) { const h = $("h2", pages[n]); h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  const close = () => { d.close(); back?.focus({ preventScroll: true }); };
  f.addEventListener("input", (e) => { const q = project.find((x) => x.many && e.target.name === `b-${x.id}`); if (q?.id === "have") $$(`[name="b-have"]`, f).forEach((i) => { if (i !== e.target && e.target.checked && (e.target.value === "none" || i.value === "none")) i.checked = false; }); read(); draw(); $("#br-st").textContent = "Draft saved on this device"; });
  f.addEventListener("submit", (e) => { e.preventDefault(); if (at < 2) go(at + 1); }); $("#b-qty").addEventListener("blur", (e) => (e.target.value = s.qty));
  d.addEventListener("click", (e) => { const t = e.target; if (t === d || t.closest("[data-x]")) return close(); const st = t.closest("[data-st]"), q = t.closest("[data-q]"); if (st) go(+st.dataset.st); if (q) { s.qty = Math.min(50, Math.max(1, s.qty + +q.dataset.q)); $("#b-qty").value = s.qty; draw(); } });
  $("#br-next").onclick = () => go(at + 1); $("#br-back").onclick = () => go(at - 1);
  $("#br-copy").onclick = () => copy(text, $("#br-st"), "Brief copied"); $("#br-reset").onclick = () => { s = { ...defaults }; put(); draw(); go(0); $("#br-st").textContent = "Started over"; };
  $("#br-film").onclick = (e) => { const id = e.currentTarget.dataset.film; close(); document.querySelector(`[data-open="${id}"]`)?.click(); };
  return { open(seed) { back = document.activeElement; if (seed) Object.assign(s, seed); put(); read(); draw(); d.showModal(); go(0, false); $("#br-st").textContent = ""; } };
}
