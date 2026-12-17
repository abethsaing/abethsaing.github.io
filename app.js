import { $, $$, calm, clamp, onScroll, reveal, fold, copy } from "./motion.js";
import { brand } from "./brand.config.js";
import { sections } from "./content.js";
import { hero } from "./hero.js"; import { cinema } from "./cinema.js"; import { lab } from "./lab.js"; import { i18n } from "./i18n.js"; import { tracking } from "./track.js"; import { estimator } from "./estimator.js"; import { build, packs } from "./packages.js";
// One part failing must not stop the others.
for (const part of [reviewsWall, studio, estimator, packs, build, cinema, hero, lab, scenes, timeline, type, small, i18n, tracking]) try { part(); } catch (e) { console.error(part.name, e); }

// The reviews section only exists when there is something to show, so its code loads only then.
function reviewsWall() { if ($("#wall")) import("./wall.js").then((m) => m.wall()).catch((e) => console.error("wall", e)); }

// Heavier tools load only when someone reaches or opens them.
function studio() {
  const box = $("#sim"); new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect(); import("./sim.js").then((m) => m.sim()).catch((x) => console.error("sim", x)); }, { rootMargin: "600px" }).observe(box);
  document.addEventListener("click", (e) => { if (e.target.closest("[data-reel]")) import("./reel.js").then((m) => m.openReel()); const b = e.target.closest("[data-brief]"); if (b) import("./brief.js").then((m) => m.openBrief()); });
}

// Projects stack like cuts: each covers the last. Only the one in front plays.
function scenes() {
  const all = $$(".scene"), vids = all.map((s) => $("video", s)); let on = -1;
  const play = (i) => { if (i === on) return; vids[on]?.pause(); on = i; const v = vids[i]; if (!v || calm.matches) return; if (!v.src) { v.src = v.dataset.src; v.onplaying = () => v.classList.add("live"); } v.play().catch(() => {}); };
  onScroll((h) => {
    const tops = all.map((s) => s.getBoundingClientRect().top); let front = -1;
    all.forEach((s, i) => { const enter = clamp((1 - tops[i] / h) * 1.5 - 0.12), cover = i + 1 < all.length ? clamp(1 - tops[i + 1] / h) : 0; if (tops[i] < h && !calm.matches) { s.style.setProperty("--in", enter.toFixed(3)); s.style.setProperty("--out", cover.toFixed(3)); } if (tops[i] < h * 0.55) front = i; });
    const end = all.at(-1).getBoundingClientRect().bottom; play(end < h * 0.3 || document.hidden ? -1 : front);
  });
  // Archive tiles preview on hover or focus, one at a time.
  for (const b of $$("#sheet .media")) { const v = $("video", b), go = (e) => { if (calm.matches || e.pointerType === "touch") return; v.src ||= v.dataset.src; v.onplaying = () => v.classList.add("live"); v.play().catch(() => {}); }, stop = () => { v.pause(); v.classList.remove("live"); }; b.onpointerenter = go; b.onfocus = go; b.onpointerleave = stop; b.onblur = stop; }
}
function timeline() {
  const small = matchMedia("(max-width:899px)"), still = () => { $(".tl").inert = small.matches; }; still(); small.onchange = still; // a thin progress line on phones, not a menu
  const links = $$(".tl a"), head = $(".tl i"), here = sections.filter(([id]) => document.getElementById(id)), secs = here.map(([id]) => document.getElementById(id)); let tops = [], total = 1;
  const measure = () => { tops = secs.map((s) => s.getBoundingClientRect().top + scrollY); total = document.documentElement.scrollHeight; links.forEach((a, i) => (a.style.flexGrow = (tops[i + 1] ?? total) - tops[i])); paint(innerHeight); };
  const paint = (h) => { const y = scrollY >= total - h - 4 ? total - 1 : scrollY + h * 0.4, i = Math.max(0, tops.findLastIndex((t) => y >= t)), a = links[i], k = clamp((y - tops[i]) / ((tops[i + 1] ?? total) - tops[i])); head.style.transform = `translateX(${a.offsetLeft + a.offsetWidth * k}px)`;
    $$(".tl a,.top nav a").forEach((l) => { const on = l.hash === `#${here[i][0]}`; l.toggleAttribute("data-on", on); on ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current"); }); };
  new ResizeObserver(measure).observe(document.body); measure(); onScroll(paint);
}
// Headlines that follow the scroll: one slides, one is cut in half and rejoined, one stretches.
function type() {
  reveal($$(".about .ln,.pricing h2 .ln,.pk-head .ln,.wall .ln,.contact h2 .ln")); if (calm.matches) return;
  const list = [$(".slide"), $(".sliced"), $(".contact h2"), $(".sign"), $(".me")];
  onScroll((h) => list.forEach((n) => { const r = n.getBoundingClientRect(); if (r.bottom > -200 && r.top < h + 200) n.style.setProperty("--k", clamp((h - r.top) / (h * (n.classList.contains("sign") ? 0.14 : 0.7))).toFixed(3)); }));
}
function small() {
  $$("details").filter((d) => $(".fold", d)).forEach(fold);
  const m = $("#menu"); $("#menu-open").onclick = () => m.showModal(); m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) m.close(); });
  $("#copy-mail").onclick = (e) => copy(brand.contact.email, e.currentTarget, "Copied"); $("#year").textContent = new Date().getFullYear();
  // Main buttons lean toward a mouse; the click area itself does not move.
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !calm.matches) for (const b of $$(".hero .btn,.contact .btn,.end .btn")) { const s = $(".roll", b); b.onpointermove = (e) => { const r = b.getBoundingClientRect(); s.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${(e.clientY - r.top - r.height / 2) * 0.2}px`; }; b.onpointerleave = () => (s.style.translate = ""); }
}
