// The showreel plays short passages of the finished films back to back. Two players take turns, so the next one is always ready.
import { $, $$, clamp } from "./motion.js";
import { reel, films } from "./media.js";
let api = null;
export const openReel = () => (api ??= setup()).open();
function setup() {
  const d = $("#reel-d"), vs = $$("video", d), bars = $$(".rl-bar i", d); let i = 0, cur = 0, loud = false, play = true, raf = 0, back = null;
  const film = (k) => films.find((f) => f.id === reel[k].film), load = (v, k) => { const c = reel[k]; if (v._k !== k) { v._k = k; v.poster = `media/${c.film}.webp`; v.src = `media/${c.film}.mp4#t=${c.from}`; v.preload = "auto"; } if (Math.abs(v.currentTime - c.from) > .2) v.currentTime = c.from; };
  const label = () => { const f = film(i); $("#rl-t").textContent = f.title; $("#rl-k").textContent = `${f.kind} for ${f.client}`; d.style.setProperty("--bg", f.bg ?? "#0C0C0C"); $$("[data-ch]", d).forEach((b, k) => { b.setAttribute("aria-label", `Chapter ${k + 1}, ${film(k).title}`); k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); }); };
  const go = (k) => { i = (k + reel.length) % reel.length; const next = vs[1 - cur], old = vs[cur]; if (next._k !== i) load(next, i); else next.currentTime = reel[i].from; next.muted = !loud; cur = 1 - cur; next.classList.add("on"); old.classList.remove("on"); old.pause(); if (play) next.play().catch(() => {}); label(); setTimeout(() => d.open && load(vs[1 - cur], (i + 1) % reel.length), 500); };
  const tick = () => { const v = vs[cur], c = reel[i], k = clamp((v.currentTime - c.from) / (c.to - c.from)); bars.forEach((b, n) => (b.style.scale = `${n < i ? 1 : n === i ? k : 0} 1`)); if (play && (v.currentTime >= c.to || v.ended)) go(i + 1); raf = d.open ? requestAnimationFrame(tick) : 0; };
  const set = (p) => { play = p; $("#rl-play").textContent = p ? "Pause" : "Play"; p ? vs[cur].play().catch(() => {}) : vs[cur].pause(); };
  const sound = () => { loud = !loud; vs[cur].muted = !loud; $("#rl-sound").textContent = loud ? "Turn sound off" : "Turn sound on"; $("#rl-sound").setAttribute("aria-pressed", String(loud)); };
  const close = () => { cancelAnimationFrame(raf); vs.forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); v._k = null; }); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); d.close(); back?.focus({ preventScroll: true }); };
  vs.forEach((v) => (v.onerror = () => { if (d.open && v === vs[cur] && v.getAttribute("src")) go(i + 1); }));
  $("#rl-play").onclick = () => set(!play); $("#rl-sound").onclick = sound; $("#rl-full").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : d.requestFullscreen?.())?.catch?.(() => {}); if (!document.fullscreenEnabled) $("#rl-full").hidden = true;
  $$("[data-ch]", d).forEach((b) => (b.onclick = () => go(+b.dataset.ch))); $("[data-x]", d).onclick = close; d.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  $("#rl-film").onclick = () => { const id = reel[i].film; close(); document.querySelector(`[data-open="${id}"]`)?.click(); };
  d.addEventListener("keydown", (e) => { const k = { ArrowRight: () => go(i + 1), ArrowLeft: () => go(i - 1), m: sound, " ": () => set(!play) }[e.key]; if (!k || (e.key === " " && e.target.closest("button"))) return; e.preventDefault(); k(); });
  document.addEventListener("visibilitychange", () => d.open && document.hidden && set(false));
  return { open() { back = document.activeElement; d.showModal(); play = true; set(true); i = 0; load(vs[1 - cur], 0); go(0); raf = requestAnimationFrame(tick); } };
}
