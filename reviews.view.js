// How one card looks: as a hanging bubble, and inside a frame that suits its kind.
export const platforms = { whatsapp: "Use case", email: "Sample brief", instagram: "Format", "instagram-comment": "Finishing touch", threads: "Story idea", direct: "Workflow" };
export const filters = [["all", "All scenarios"], ["whatsapp", "Use cases"], ["email", "Sample briefs"], ["instagram", "Formats"], ["threads", "Story ideas"], ["direct", "Workflow"]];
export const services = { ads: "Ads and promos", talking: "Talking head", social: "Social media", story: "Story films", event: "Events", motion: "Motion and finishing" };
export const inFilter = (r, f) => f === "all" || r.platform.startsWith(f);
export const HANG = 18;
export const parts = (r) => (r.messages?.length ? r.messages : [r.text]);
export const inWords = (r, q) => !q || [r.text, ...parts(r), r.name, services[r.service], r.project, r.country].join(" ").toLowerCase().includes(q);
export const sorts = { featured: (a, b) => (b.featured === true) - (a.featured === true), recent: (a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")), service: (a, b) => String(services[a.service] ?? "~").localeCompare(String(services[b.service] ?? "~")) };
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const size = (n) => (n < 45 ? "s" : n < 92 ? "m" : "l");
const stars = (r) => (r.rating ? `<span class="rt">${r.rating} of 5 stars</span>` : "");
const face = (r) => (r.avatar ? `<img class="av" src="${esc(r.avatar)}" width="44" height="44" alt="" loading="lazy">` : `<span class="av" aria-hidden="true">${r.example ? r.no : esc(r.name.trim()[0]?.toUpperCase())}</span>`);
export const bubble = (r) => { const p = parts(r), group = p.length > 1 && r.platform !== "email";
  return `<button type="button" class="msg ${r.platform} ${size(Math.max(...p.map((x) => x.length)))}${group ? " grp" : ""}${r.example ? " ph" : ""}" data-r="${esc(r.id)}">${r.platform === "email" ? `<b>${esc(r.subject || "Email")}</b>` : ""}${group ? p.map((x) => `<span class="mb">${esc(x)}</span>`).join("") : `<span class="tx">${esc(p.join(" "))}</span>`}<span class="by">${esc(r.name)}${r.country && r.verified ? `, ${esc(r.country)}` : ""}</span>${stars(r)}${face(r)}${r.reactions?.length ? `<span class="re" aria-hidden="true">${r.reactions.map(esc).join("")}</span>` : ""}<span class="rd" aria-hidden="true">Read</span></button>`; };
// A real screenshot fills the screen untouched. Without one, the authorized transcript is shown, and says so.
export const frame = (r, label = true) => { const kind = r.platform.startsWith("instagram") ? "instagram" : r.platform, p = parts(r);
  return `<span class="dev ${kind}${r.image ? " real" : ""}"><span class="scr">${r.image ? `<img class="shot" src="${esc(r.image)}" width="${r.w || 1080}" height="${r.h || 1920}" alt="Original ${platforms[r.platform]} screenshot from ${esc(r.name)}: ${esc(p.join(" "))}" loading="lazy" decoding="async" draggable="false">` : `<span class="hd">${face(r)}<b>${esc(r.name)}</b><small>${r.platform === "email" ? esc(r.subject || "Email") : platforms[r.platform]}</small></span><span class="bd${p.join("").length < 70 ? " big" : ""}">${p.map((x) => `<span class="tx">${esc(x)}</span>`).join("")}${r.reactions?.length ? `<span class="rx">${r.reactions.map(esc).join("")}</span>` : ""}</span>${r.example && !label ? "" : `<span class="nt">${r.example ? "Example scenario, not a client review" : "Transcript of the original message"}</span>`}`}</span></span>`; };
