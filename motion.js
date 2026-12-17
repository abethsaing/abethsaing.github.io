// Shared motion tools. Content is visible by default; every effect here only adds to it.
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calm = matchMedia("(prefers-reduced-motion: reduce)");
const jobs = new Set(); let queued = false;
const run = () => { queued = false; for (const j of jobs) j(innerHeight); };
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask, { passive: true });
export const onScroll = (job) => { jobs.add(job); ask(); };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Masked lines open once when they enter the frame.
export function reveal(nodes) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.35 });
  nodes.forEach((n) => io.observe(n));
}
// A view change that morphs when the browser can, and simply happens when it cannot.
let live = null;
export async function morph(change, setup, clean) {
  if (!document.startViewTransition || calm.matches) { change(); clean?.(); return; }
  live?.skipTransition(); setup?.();
  const t = (live = document.startViewTransition(change));
  t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {});
  try { await t.finished; } catch {} finally { clean?.(); if (live === t) live = null; }
}
// Details open and close by height, survive repeated clicks, and share one open row per group.
export function fold(d) {
  const s = $("summary", d), f = $(".fold", d), group = d.getAttribute("name"); let a = null, want = d.open;
  if (group) { d.removeAttribute("name"); d.dataset.group = group; }
  const set = (open) => {
    if (open === want) return; want = open; const from = d.open ? f.offsetHeight : 0; a?.cancel(); a = null;
    if (open) { if (group) $$(`details[data-group="${group}"]`).forEach((o) => o !== d && o._set?.(false)); d.open = true; }
    if (calm.matches || !f.animate) { d.open = open; return; }
    f.style.overflow = "hidden"; a = f.animate({ height: [`${from}px`, `${open ? f.scrollHeight : 0}px`] }, { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
    a.onfinish = () => { a = null; f.style.overflow = ""; d.open = want; };
  };
  d._set = set; s.addEventListener("click", (e) => { e.preventDefault(); if (!a) want = d.open; set(!want); });
}
export const countTo = (el, to, fmt, unit = 500) => {
  const from = el._v ?? to; el._v = to; cancelAnimationFrame(el._r);
  if (calm.matches || from.every((v, i) => v === to[i])) { el.textContent = fmt(...to); return; }
  const t0 = performance.now(), step = (t) => { const k = clamp((t - t0) / 380), e = 1 - (1 - k) ** 4; el.textContent = fmt(...to.map((v, i) => Math.round((from[i] + (v - from[i]) * e) / unit) * unit)); if (k < 1) el._r = requestAnimationFrame(step); else el.textContent = fmt(...to); };
  el._r = requestAnimationFrame(step);
};
export const copy = async (text, el, done) => { try { await navigator.clipboard.writeText(text); el.textContent = done; } catch { el.textContent = "Copy was blocked. Select the text instead."; } };
