// One video holds both versions side by side, so before and after can never drift apart.
import { $, $$, calm } from "./motion.js";
import { slots } from "./media.js";
export function lab() {
  const box = $("#bench"), img = $("img", box), v = $("#lab-video"), c = $("#lab-canvas"), x = c.getContext("2d"), r = $("#lab-range"), btn = $("#lab-play"), text = $(".split"); let wanted = !calm.matches, seen = false, raf = 0, cur = 0, touched = false, t0 = 0;
  const place = () => { box.style.setProperty("--x", `${r.value}%`); text.style.setProperty("--x", `${r.value}%`); };
  const draw = () => { if (v.readyState >= 2) { const w = v.videoWidth / 2, h = v.videoHeight, k = r.value / 100; x.drawImage(v, w, 0, w, h, 0, 0, 540, 960); if (k > 0) x.drawImage(v, 0, 0, w * k, h, 0, 0, 540 * k, 960); c.hidden = false; img.hidden = true; } };
  const loop = (t) => { if (!touched && !calm.matches) { t0 ||= t; const s = (t - t0) / 1000; if (s < 4.2) { r.value = 50 + Math.sin((s / 4.2) * Math.PI * 2) * 34; place(); } } draw(); raf = requestAnimationFrame(loop); };
  const sync = () => { cancelAnimationFrame(raf); btn.textContent = wanted ? "Pause" : "Play"; if (!seen) return v.pause(); if (!v.src) v.src = `media/${slots.lab[cur].id}.mp4`; if (wanted) v.play().then(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }).catch((e) => { if (e.name !== "AbortError") { wanted = false; btn.textContent = "Play"; } }); else { v.pause(); v.preload = "auto"; draw(); } };
  v.addEventListener("loadeddata", draw); r.addEventListener("input", () => { touched = true; place(); draw(); }); r.addEventListener("pointerdown", () => (touched = true)); btn.onclick = () => { wanted = !wanted; sync(); };
  $$("[data-lab]").forEach((b) => (b.onclick = () => { cur = +b.dataset.lab; const l = slots.lab[cur]; $$("[data-lab]").forEach((o) => o.setAttribute("aria-pressed", String(o === b))); $("#lab-before").textContent = l.before; $("#lab-after").textContent = l.after; $("#lab-did").replaceChildren(...l.did.map((d) => Object.assign(document.createElement("li"), { textContent: d })));
    const flash = calm.matches ? null : box.animate({ clipPath: ["inset(0 0 100% 0)", "inset(0)"] }, { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" }); v.src = `media/${l.id}.mp4`; img.src = `media/${l.id}.webp`; sync(); return flash; }));
  $("#lab-open").onclick = (e) => { const b = document.createElement("button"); b.dataset.open = slots.lab[cur].film; e.currentTarget.append(b); b.click(); b.remove(); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: 0.3 }).observe(box); place();
}
