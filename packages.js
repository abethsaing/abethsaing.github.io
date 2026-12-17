// The packages section: one shared choice (package, style, notes) drives the carousel, planner, value bars, drawers and order message.
import { $, $$, calm, clamp, onScroll, countTo, copy } from "./motion.js";
import { getWhatsAppLink } from "./brand.config.js";
import { rupiah } from "./pricing.js";
import { plans, plan, recommend, supplyDays, bonusesFor, benefits, standard, percent, each, styles, orderMessage, SINGLE } from "./bundles.js";
const KEY = "abeth-order-1", money = (el, v) => countTo(el, [v], (n) => rupiah(n));

export function build() {
  const root = $("#build"), steps = $$(".build-head li", root).map((l) => l.textContent), at = [0, .1, .25, .33, .44, .54, .74, .86], say = $("#build-step"); let on = 0;
  if (calm.matches) { root.style.setProperty("--p", 1); return; }
  onScroll((h) => { const r = root.getBoundingClientRect(); if (r.bottom < -50 || r.top > h + 50) return; const p = clamp(-r.top / Math.max(1, r.height - h)); root.style.setProperty("--p", p.toFixed(4)); root.classList.toggle("over", p > .95);
    const i = Math.max(0, at.findLastIndex((a) => p >= a)); if (i !== on) { on = i; say.textContent = steps[i]; say.animate({ transform: ["translateY(14px)", "none"], opacity: [0, 1] }, { duration: 300, easing: "cubic-bezier(.16,1,.3,1)" }); } });
}

export function packs() {
  const state = { plan: "growth", custom: 0, style: "", total: 10 };
  const cards = $$(".pk"), flow = $("#flow"), dots = $$("[data-go]"), head = $(".dots i"), covers = $("#covers");
  let pos = 2, goal = 2, v = 0, raf = 0, last = 0, act = -1;

  // --- 3D coverflow: one spring moves one number, every card reads its place from it.
  const paint = () => {
    const w = cards[0].offsetWidth, small = innerWidth < 900;
    cards.forEach((c, i) => { const d = i - pos, a = Math.abs(d), n = Math.min(a, 1), m = Math.max(a - 1, 0), s = Math.sign(d);
      c.style.transform = `translate3d(calc(-50% + ${(s * (n * w * (small ? .94 : .93) + m * w * (small ? .6 : .5))).toFixed(1)}px),0,${(-n * (small ? 90 : 190) - m * 110).toFixed(1)}px) rotateY(${(-s * n * (small ? 22 : 38)).toFixed(2)}deg)`;
      c.style.setProperty("--dim", Math.min(.78, n * .42 + m * .22).toFixed(3)); c.style.visibility = a > 3.4 ? "hidden" : ""; c.style.zIndex = 20 - Math.round(a * 4); });
    const k = clamp(pos, 0, 5), i = Math.floor(k), A = dots[i], B = dots[Math.min(5, i + 1)], mid = (x) => x.offsetLeft + x.offsetWidth / 2; head.style.transform = `translateX(${mid(A) + (mid(B) - mid(A)) * (k - i)}px)`;
  };
  const tick = (t) => { const dt = Math.min(.032, (t - last) / 1000 || .016); last = t; v += ((goal - pos) * 120 - v * 17) * dt; pos += v * dt; if (Math.abs(goal - pos) < .0006 && Math.abs(v) < .004) { pos = goal; v = 0; raf = 0; paint(); return; } paint(); raf = requestAnimationFrame(tick); };
  const spring = () => { if (calm.matches) { pos = goal; v = 0; paint(); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const go = (i, quiet) => { goal = clamp(Math.round(i), 0, 5); spring(); if (goal !== act) { act = goal; cards.forEach((c, n) => c.toggleAttribute("data-on", n === act)); dots.forEach((b, n) => (n === act ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"))); $("#pk-prev").disabled = act === 0; $("#pk-next").disabled = act === 5; state.plan = plans[act].id; value(plans[act]); if (!quiet) $("#pk-say").textContent = `${plans[act].name}, ${rupiah(plans[act].price)}`; save(); } };

  // --- What the package in front is worth
  const value = (p) => {
    money($("#w-a"), p.alone); money($("#w-b"), p.price); money($("#w-s"), p.save); $("#w-i").style.scale = `${p.price / p.alone} 1`;
    $("#w-t").textContent = p.tier ? `${p.qty} videos, two ways to order` : "One video, the base price"; $("#w-n").textContent = p.tier ? `As a ${p.name}` : "As a Single Project"; $("#w-p").textContent = p.tier ? `stays with you, ${percent(p.percent)}` : "saved yet. Packages start at 5 videos.";
    $$(".gifts li").forEach((l) => l.toggleAttribute("data-open", p.tier >= +l.dataset.t)); const c = bonusesFor(p).find((b) => b.kind === "covers"); $("span", covers).textContent = c ? c.name : "3 custom video covers"; $$(".cmp [data-c]").forEach((x) => x.toggleAttribute("data-on", +x.dataset.c === p.tier));
  };

  // --- Planner
  const wk = $("#p-week"), sp = $("#p-span"), tot = $("#p-total");
  const fit = (move) => {
    const per = +wk.value, n = state.total, { fit: f, alt } = recommend(n), box = $("#fit"); $("#p-week-o").textContent = per; $("#p-span-o").textContent = sp.value; for (const x of [wk, sp]) x.style.setProperty("--v", (x.value - x.min) / (x.max - x.min));
    box.toggleAttribute("data-custom", !f); $("dl", box).hidden = !f; $("#fit-custom").hidden = !!f; $("#fit-k").textContent = f ? "Your match" : "Above 30 videos"; $("#fit-n").textContent = f ? f.name : "A custom bundle";
    if (!f) { $("#fit-note").textContent = `${n} videos is more than the largest package. Let's put together one that fits.`; return; }
    money($("#fit-p"), f.price); money($("#fit-e"), f.each); money($("#fit-s"), f.save); $("#fit-d").textContent = `${supplyDays(f.qty, per)} days`;
    const spare = f.qty - n; $("#fit-note").textContent = alt ? `Need exactly ${n}? ${alt.base.tier ? `${alt.base.name} plus ${alt.extra} single project${alt.extra > 1 ? "s" : ""}` : `${n} single projects`} ${alt.base.tier ? "costs" : "cost"} ${rupiah(alt.cost)}.` : spare ? `That leaves ${spare} extra video${spare > 1 ? "s" : ""} to use later.` : `Exactly ${n} video${n > 1 ? "s" : ""}, nothing left over.`;
    if (move) go(f.tier, true);
  };
  for (const x of [wk, sp]) x.addEventListener("input", () => { state.total = wk.value * sp.value; tot.value = state.total; fit(true); save(); });
  tot.addEventListener("input", () => { const n = Math.round(+tot.value); if (!(n >= 1 && n <= 200)) return; state.total = n; sp.value = Math.ceil(n / wk.value); fit(true); save(); });
  tot.addEventListener("blur", () => (tot.value = state.total));

  // --- Pointer, touch and keys
  let down = null, wasOn = 0, byPointer = false;
  flow.addEventListener("pointerdown", (e) => { if (e.button) return; byPointer = true; wasOn = act; down = { x: e.clientX, p: pos, t: e.timeStamp, lx: e.clientX, s: 0, moved: false, id: e.pointerId }; });
  addEventListener("pointermove", (e) => { if (!down || e.pointerId !== down.id) return; const dx = e.clientX - down.x; if (!down.moved) { if (Math.abs(dx) < 8) return; down.moved = true; flow.classList.add("drag"); cancelAnimationFrame(raf); raf = 0; v = 0; } const w = cards[0].offsetWidth * .8; down.s = .7 * down.s + .3 * ((down.lx - e.clientX) / w / Math.max(.001, (e.timeStamp - down.t) / 1000)); down.lx = e.clientX; down.t = e.timeStamp; pos = clamp(down.p - dx / w, -.35, 5.35); paint(); });
  const up = (e) => { if (!down || e.pointerId !== down.id) return; const d = down; down = null; setTimeout(() => (byPointer = false), 60); if (!d.moved) return; flow.classList.remove("drag"); v = clamp(d.s, -9, 9); go(pos + clamp(d.s * .1, -.7, .7)); flow.dataset.dragged = "1"; setTimeout(() => delete flow.dataset.dragged, 60); };
  addEventListener("pointerup", up); addEventListener("pointercancel", up); flow.addEventListener("dragstart", (e) => e.preventDefault());
  // A click on a side card brings it forward; only the card in front can be ordered.
  flow.addEventListener("click", (e) => { const c = e.target.closest(".pk"); if (flow.dataset.dragged) { e.preventDefault(); e.stopPropagation(); return; } if (c && e.detail && +c.dataset.i !== wasOn) { e.preventDefault(); e.stopPropagation(); go(+c.dataset.i); } }, true);
  flow.addEventListener("focusin", (e) => { const c = e.target.closest(".pk"); if (c && !byPointer) go(+c.dataset.i); });
  const keys = (e) => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!s) return; e.preventDefault(); go(goal + s); const b = document.activeElement.closest(".pk,.dots"); if (b?.matches(".pk")) $(".btn", cards[goal]).focus({ preventScroll: true }); else if (b) dots[goal].focus({ preventScroll: true }); };
  flow.addEventListener("keydown", keys); $(".scrub").addEventListener("keydown", keys);
  $("#pk-prev").onclick = () => go(goal - 1); $("#pk-next").onclick = () => go(goal + 1); dots.forEach((b) => (b.onclick = () => go(+b.dataset.go)));
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !calm.matches) cards.forEach((c) => { const b = $(".box", c); c.addEventListener("pointermove", (e) => { if (!c.hasAttribute("data-on") || down?.moved) return; const r = flow.getBoundingClientRect(), k = (e.clientX - r.left - r.width / 2) / c.offsetWidth, q = (e.clientY - r.top) / r.height - .5; b.style.transform = `rotateY(${(k * 9).toFixed(2)}deg) rotateX(${(-q * 7).toFixed(2)}deg)`; }); c.addEventListener("pointerleave", () => (b.style.transform = "")); });
  addEventListener("resize", paint, { passive: true });

  // --- Style library
  const looks = $$('.look input'), setStyle = (id) => { state.style = id; looks.forEach((r) => (r.checked = r.value === id)); const o = $(`[name="o-style"][value="${id}"]`); if (o) o.checked = true; save(); };
  looks.forEach((r) => { r.addEventListener("change", () => { setStyle(r.value); run(); }); const l = r.closest(".look"), vid = $("video", l); l.onpointerenter = (e) => e.pointerType !== "touch" && play(vid, true); l.onpointerleave = () => run(); });
  let see = false; const play = (one, yes) => { $$(".look video").forEach((x) => { if (x !== one) { x.pause(); x.classList.remove("live"); } }); if (!one || !yes || calm.matches) return; one.src ||= one.dataset.src; one.onplaying = () => one.classList.add("live"); one.play().catch(() => {}); };
  const run = () => { const c = $(".look input:checked"); play(c && $("video", c.closest(".look")), see); };
  new IntersectionObserver(([e]) => { see = e.isIntersecting; run(); }, { threshold: .3 }).observe($(".looks"));

  // --- Drawers
  const pv = $("#plan-view"), order = $("#order"), form = $("#or-form"), val = (n) => $(`[name="${n}"]:checked`, form)?.value ?? "";
  const showPlan = (id) => { const p = plan(id); $$("[data-pv]").forEach((x) => { x.hidden = x.dataset.pv !== id; $("h2", x).id = x.hidden ? "" : "pv-t"; }); $("#pv-no").textContent = `${p.no} of 06`; $("#pv-go").dataset.order = id; pv.showModal(); $(".dr", pv).scrollTop = 0; };
  let text = "";
  const draw = () => {
    const id = val("o-plan"), isC = id === "custom", p = plan(id), q = Math.round(+$("#o-qty").value), okQ = !isC || (q >= 1 && q <= 200); $("#or-custom").hidden = !isC; $("#o-qty").setAttribute("aria-invalid", String(!okQ));
    $("#or-t").textContent = isC ? "Custom bundle" : p.name;
    const rows = isC ? [["Videos", okQ ? q : "–"], ["Price", "Quoted for you"]] : [["Videos", p.qty], ["Price", rupiah(p.price)], p.qty > 1 ? ["Average", each(p)] : ["Length", "Up to 1 minute"], p.save && ["You save", `${rupiah(p.save)}, ${percent(p.percent)}`]].filter(Boolean);
    $("#or-rows").replaceChildren(...rows.map(([k, x]) => { const r = document.createElement("div"); r.append(Object.assign(document.createElement("dt"), { textContent: k }), Object.assign(document.createElement("dd"), { textContent: x })); return r; }));
    $("#or-get").replaceChildren(...(isC ? standard : [...bonusesFor(p).map((b) => `Bonus: ${b.name}`), ...benefits.filter((b) => b.tier <= p.tier).sort((a, b) => b.tier - a.tier).map((b) => b.name), ...standard]).map((t) => Object.assign(document.createElement("li"), { textContent: t })));
    text = orderMessage({ id, custom: isC ? (okQ ? q : 0) || 1 : 0, style: val("o-style"), type: val("o-type"), delivery: val("o-del"), notes: $("#o-notes").value.trim() }); const a = $("#or-send"); a.toggleAttribute("data-off", !okQ); okQ ? (a.href = getWhatsAppLink(text)) : a.removeAttribute("href");
    if (p) go(p.tier, true); setStyleQuiet(val("o-style")); save();
  };
  const setStyleQuiet = (id) => { state.style = id; looks.forEach((r) => (r.checked = r.value === id)); };
  const openOrder = (id) => { pv.close(); const r = $(`[name="o-plan"][value="${id}"]`); r.checked = true; if (id === "custom") $("#o-qty").value = Math.max(1, state.total > 30 ? state.total : 40); draw(); order.showModal(); form.scrollTop = 0; };
  form.addEventListener("input", draw); form.addEventListener("submit", (e) => e.preventDefault());
  $("#or-copy").onclick = async (e) => { const b = e.currentTarget; await copy(text, b, "Copied"); $("#or-status").textContent = b.textContent; setTimeout(() => (b.textContent = "Copy message"), 1800); };
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-plan],[data-order],[data-custom]"); if (!a || a === $("#fit")) return; if (a.dataset.plan) showPlan(a.dataset.plan); else if (a.dataset.order !== undefined) openOrder(a.dataset.order || state.plan); else if (a.matches("a")) { e.preventDefault(); openOrder("custom"); } });
  for (const d of [pv, order]) d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });

  // --- Remember the choice for this visit
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ ...state, week: wk.value, span: sp.value })); } catch {} };
  let first = 2; try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o) { wk.value = o.week; sp.value = o.span; state.total = tot.value = +o.total || 10; if (styles.some((s) => s.id === o.style)) setStyle(o.style); first = plan(o.plan)?.tier ?? 2; } } catch {}
  fit(false); go(first, true); pos = goal; paint();
  // The reel spins in once, from the largest package to the one that fits, so every size is seen.
  if (!calm.matches) { pos = 5.6; paint(); const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); flow.classList.add("in"); if (pos > 5) spring(); } }, { threshold: .25 }); io.observe(flow); } else flow.classList.add("in");
  const nums = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; nums.unobserve(e.target); const b = e.target, n = +b.dataset.n, end = b.textContent, f = end.startsWith("Rp") ? rupiah : end.endsWith("%") ? (x) => `${x.toFixed(2)}%` : end.endsWith("×") ? (x) => `${Math.round(x)}×` : (x) => `${Math.round(x)} days`; if (calm.matches) return; const t0 = performance.now(), st = (t) => { const k = clamp((t - t0) / 1100); b.textContent = k < 1 ? f(n * (1 - (1 - k) ** 4)) : end; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }), { threshold: .6 }); $$(".sums [data-n]").forEach((b) => nums.observe(b));
}
