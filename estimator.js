import { $, $$, calm, copy, countTo } from "./motion.js";
import { getWhatsAppLink } from "./brand.config.js";
import { formats, extras, needs, estimate, range, rupiah, turnaround, inquiryMessage, MAX_QTY } from "./pricing.js";
export function estimator() {
  const form = $("#est"), KEY = "abeth-estimate-2", steps = $$(".step", form), prog = $$(".prog li", form), out = $("#total"), next = $("#next"), send = $("#send"), back = $("#back"); let text = "", at = 1, ok = true;
  const el = (id) => document.getElementById(id);
  const read = () => { const f = new FormData(form), format = f.get("format"), pick = f.get(`len-${format}`), custom = pick === "custom"; return { need: f.get("need"), format, custom, length: custom ? f.get("length") : pick, qty: f.get("qty"), ratio: f.get("ratio").replace("x", ":"), complexity: f.get("complexity"), express: f.get("speed") === "express", extras: f.getAll("extras"), name: f.get("name").trim(), notes: f.get("notes").trim() }; };
  const check = (id, v, lo, hi, what) => { const n = Number(v), bad = v === "" || !Number.isInteger(n) || n < lo || n > hi; $(`#e-${id}`).textContent = bad ? `Enter a whole number from ${lo} to ${hi} ${what}.` : ""; el(`f-${id}`).setAttribute("aria-invalid", String(bad)); return !bad; };
  const draw = () => {
    const s = read(), f = formats[s.format]; $$("[data-format]", form).forEach((x) => (x.hidden = x.dataset.format !== s.format));
    $("#custom").hidden = !s.custom; $("#unit").textContent = f.unit; el("f-length").min = f.lo; el("f-length").max = f.hi;
    const a = s.custom ? check("length", s.length, f.lo, f.hi, f.unit) : (($("#e-length").textContent = ""), true), b = check("qty", s.qty, 1, MAX_QTY, "videos"); ok = a && b;
    send.toggleAttribute("data-off", !ok); next.disabled = !ok && at === 2;
    if (!ok) { cancelAnimationFrame(out._r); out.textContent = "–"; delete out._v; text = ""; send.removeAttribute("href"); return; }
    const e = estimate(s), unit = f.unitSeconds === 1 ? "sec" : "min"; countTo(out, [e.low, e.high], range); $("#sum-what").textContent = `${f.label}, ${e.len} ${unit}${e.qty > 1 ? ` × ${e.qty}` : ""}`;
    const rows = [["For", needs.find((n) => n.id === s.need).label], ["Video", `${f.label}, ${e.len} ${unit}, ${s.ratio}`], ["Price per video", rupiah(e.perVideo) + (e.minimumApplied ? " (minimum)" : "")], ["Videos", e.qty], s.express && ["Express", "adds 25–50%"], ["Edit", s.complexity === "complex" ? "Full edit" : "Simple cut"], ["Schedule", s.express ? "Faster than normal, agreed first" : turnaround({ ...s, qty: e.qty })[0]], s.extras.length && ["Quoted separately", extras.filter(([k]) => s.extras.includes(k)).map((x) => x[1]).join(", ")], ["50% down payment", range(e.depositLow, e.depositHigh)]].filter(Boolean);
    $("#rows").replaceChildren(...rows.map(([k, v]) => { const r = document.createElement("div"); r.append(Object.assign(document.createElement("dt"), { textContent: k }), Object.assign(document.createElement("dd"), { textContent: v })); return r; }));
    text = inquiryMessage(s, e); send.href = getWhatsAppLink(text);
  };
  const show = (n, focus) => {
    const dir = n >= at ? 1 : -1; at = n; steps.forEach((s, i) => (s.hidden = i !== n - 1)); prog.forEach((p, i) => { p.classList.toggle("on", i < n); p.classList.toggle("now", i === n - 1); });
    back.hidden = n === 1; next.hidden = n === 4; send.hidden = n !== 4; draw(); const s = steps[n - 1];
    if (focus) { if (!calm.matches) s.animate({ transform: [`translateX(${dir * 60}px)`, "none"], opacity: [0, 1] }, { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" }); $("legend", s).focus({ preventScroll: true }); const r = form.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.6) form.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }); }
  };
  const applyNeed = (id) => { const n = needs.find((x) => x.id === id); if (!n) return; el(`f-need-${id}`).checked = true; el(`f-format-${n.set.format}`).checked = true; el(`f-len-${n.set.format}-${n.set.length}`).checked = true; el("f-x-motion").checked = !!n.set.extras?.includes("motion"); };
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ at, v: [...form.elements].filter((x) => x.id && x.name).map((x) => [x.id, /radio|checkbox/.test(x.type) ? x.checked : x.value]) })); } catch {} };
  try { const o = JSON.parse(sessionStorage.getItem(KEY)); for (const [id, v] of o?.v ?? []) { const x = el(id); if (x) typeof v === "boolean" ? (x.checked = v) : (x.value = v); } at = Math.min(4, Math.max(1, o?.at | 0)) || 1; } catch {}
  form.addEventListener("input", (e) => { const t = e.target; if (t.name === "need") applyNeed(t.value); if (t.value === "custom" || t.name === "format") el("f-length").value = read().format === "long" ? 8 : 75; $("#est-status").textContent = ""; draw(); save(); });
  form.addEventListener("click", (e) => { const b = e.target.closest("[data-add]"); if (!b) return; const q = el("f-qty"); q.value = Math.min(MAX_QTY, Math.max(1, (parseInt(q.value) || 1) + +b.dataset.add)); draw(); save(); });
  form.addEventListener("reset", () => setTimeout(() => { show(1, true); $("#est-status").textContent = "Estimate reset."; save(); })); form.addEventListener("submit", (e) => { e.preventDefault(); if (at < 4 && ok) { show(at + 1, true); save(); } });
  next.onclick = () => { if (ok) { show(at + 1, true); save(); } }; back.onclick = () => { show(at - 1, true); save(); };
  $("#copy-est").onclick = () => text && copy(text, $("#est-status"), "Summary copied.");
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-need]"); if (a) { applyNeed(a.dataset.need); show(2, false); save(); } });
  show(at, false);
}
