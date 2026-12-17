// Cinema, archive and their links. #film-<id> and #archive can be shared, and the back button closes them.
import { $, $$, calm, morph } from "./motion.js";
import { shown, clock, driveId, anatomy } from "./media.js";
export function cinema() {
  const d = $("#cinema"), ar = $("#archive-view"), screen = $("#ci-screen"), sound = $("#ci-sound"), map = $("#ci-map"); let now = null, from = null, pushed = 0, loud = false;
  const get = (id) => shown.find((f) => f.id === id), vid = () => $("video", screen);
  const mute = (m) => { loud = !m; const v = vid(); if (v) v.muted = m; sound.textContent = m ? "Turn sound on" : "Turn sound off"; sound.setAttribute("aria-pressed", String(!m)); };
  const fill = (f) => {
    now = f; const id = f.source === "file" ? null : driveId(f.source);
    $("#ci-t").replaceChildren(...f.title.split(" ").map((w, i) => { const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i); s.textContent = w; const o = document.createElement("span"); o.className = "wo"; o.append(s); return o; }).flatMap((n) => [n, " "]));
    $("#ci-text").textContent = f.text; $("#ci-who").textContent = `${f.kind} for ${f.client}, ${f.year ? f.year + ", " : ""}${clock(f.seconds)}`;
    screen.style.aspectRatio = f.ratio; screen.replaceChildren();
    if (id) { const i = document.createElement("iframe"); i.src = `https://drive.google.com/file/d/${id}/preview`; i.allow = "fullscreen"; i.title = f.title; screen.append(i); }
    else {
      const v = Object.assign(document.createElement("video"), { controls: true, playsInline: true, muted: !loud, poster: `media/${f.id}.webp`, src: `media/${f.id}.mp4` });
      v.onerror = () => { const p = document.createElement("p"); p.className = "fail"; p.textContent = "This film didn't load. Check your connection, then open it again."; screen.append(p); };
      v.onvolumechange = () => { if (v.muted === loud) mute(v.muted); };
      v.ontimeupdate = () => { const t = v.currentTime, k = [0, ...f.cuts].findLastIndex((c) => t >= c); [...map.children].forEach((b, i) => b.classList.toggle("on", i === k)); };
      screen.append(v);
    }
    sound.hidden = $("#ci-full").hidden = $("#ci-map-wrap").hidden = !!id;
    const t = [0, ...f.cuts, f.seconds];
    map.replaceChildren(...t.slice(0, -1).map((a, i) => { const b = document.createElement("button"); b.type = "button"; b.style.flexGrow = (t[i + 1] - a).toFixed(1); b.setAttribute("aria-label", `Shot ${i + 1}, ${clock(a)}`); b.onclick = () => { const v = vid(); v.currentTime = a + 0.05; v.play().catch(() => {}); }; return b; }));
    const z = anatomy(f); $("#ci-ana").replaceChildren(...[["Shots", z.shots], ["Average shot", `${z.average.toFixed(1)} sec`], ["First cut at", `${z.opening.toFixed(1)} sec`]].map(([k, v]) => { const r = document.createElement("div"); r.append(Object.assign(document.createElement("dt"), { textContent: k }), Object.assign(document.createElement("dd"), { textContent: v })); return r; }));
    // Goal, challenge and process appear only when they are filled in for a film in media.mjs.
    $("#ci-case").replaceChildren(...[["The goal", f.goal], ["The challenge", f.challenge], ["The process", f.process]].filter((x) => x[1]).map(([k, v]) => { const p = document.createElement("p"); p.append(Object.assign(document.createElement("b"), { textContent: `${k}. ` }), v); return p; }));
    const look = $("#ci-look"); look.hidden = !f.look.length; look.open = false;
    $("#ci-notes").replaceChildren(...f.look.map((x) => Object.assign(document.createElement("li"), { textContent: x }))); $("#ci-strip").style.backgroundImage = `url(media/${f.id}-scrub.webp)`;
  };
  const tag = (el) => el && (el.style.viewTransitionName = "film"), untag = (el) => el && (el.style.viewTransitionName = "");
  const visible = (el) => { if (!el?.isConnected) return null; const r = el.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight ? el : null; };
  const open = (f, src) => {
    if (d.open && now === f) return; from = src ?? (d.open ? from : $(`.scene [data-open="${f.id}"]`)); const a = d.open ? screen : visible(from);
    document.documentElement.dataset.vt = "film";
    return morph(() => { untag(a); fill(f); if (!d.open) d.showModal(); tag(screen); vid()?.play().catch(() => {}); }, () => tag(a), () => { untag(a); untag(screen); delete document.documentElement.dataset.vt; });
  };
  const shut = () => {
    if (!d.open) return; vid()?.pause(); const back = visible(from); document.documentElement.dataset.vt = "film";
    return morph(() => { untag(screen); d.close(); screen.replaceChildren(); now = null; tag(back); }, () => tag(screen), () => { untag(back); untag(screen); delete document.documentElement.dataset.vt; from?.focus?.({ preventScroll: true }); });
  };
  const route = () => {
    const h = location.hash.slice(1), f = h.startsWith("film-") && get(h.slice(5));
    if (f) return open(f, route.src); if (d.open) shut();
    if (h === "archive") { if (!ar.open) { ar.showModal(); ar.classList.add("enter"); } } else if (ar.open) { ar.close(); ar.classList.remove("enter"); }
  };
  const go = (hash, src) => { route.src = src; pushed++; history.pushState({ site: 1 }, "", hash); route(); route.src = null; };
  const leave = () => { if (pushed > 0) { pushed--; history.back(); } else { history.replaceState(null, "", ar.open && d.open ? "#archive" : "#work"); route(); } };
  addEventListener("popstate", route); addEventListener("hashchange", route);
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); return go(`#film-${o.dataset.open}`, o); }
    if (e.target.closest('a[href="#archive"]')) { e.preventDefault(); return go("#archive"); }
    if (e.target.closest("[data-close]") && e.target.closest("#cinema,#archive-view")) return leave(); if (e.target === d) leave();
  });
  for (const x of [d, ar]) x.addEventListener("cancel", (e) => { if (e.target === x) { e.preventDefault(); leave(); } });
  const step = (n) => { const i = shown.indexOf(now), f = shown[(i + n + shown.length) % shown.length]; history.replaceState({ site: 1 }, "", `#film-${f.id}`); open(f); };
  $("#ci-prev").onclick = () => step(-1); $("#ci-nx").onclick = () => step(1);
  sound.onclick = () => mute(loud); $("#ci-full").onclick = () => { const v = vid(); (v.requestFullscreen?.() ?? Promise.resolve(v.webkitEnterFullscreen?.())).catch(() => {}); };
  d.addEventListener("keydown", (e) => { if (e.target.closest("video,summary") || !now) return; if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "m") mute(loud); });
  $$("[data-filter]").forEach((b) => (b.onclick = () => morph(() => {
    const k = b.dataset.filter; $$("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); const li = $$("#sheet li"); li.forEach((l) => (l.hidden = k !== "all" && l.dataset.cat !== k));
    $("#ar-status").textContent = `${li.filter((l) => !l.hidden).length} films shown`;
  })));
  route();
}
