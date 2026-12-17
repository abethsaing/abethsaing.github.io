// Counts what people use, never who they are or what they write. Nothing is sent until "analytics" is filled in brand.config.mjs.
import { brand } from "./brand.config.js";
const did = new Set(), code = brand.analytics?.goatcounter;
export const track = (name, once = true) => { if (!code || navigator.doNotTrack === "1" || (once && did.has(name))) return; did.add(name); const q = new URLSearchParams({ p: name, t: name, e: "true", rnd: Math.random().toString(36).slice(2, 8) }); navigator.sendBeacon?.(`https://${code}.goatcounter.com/count?${q}`); };
const clicks = [["[data-open]", "film-opened"], ["[data-reel]", "showreel"], ["[data-layer],[data-sim],#sim-play", "simulator"], ["#lab-range,[data-lab]", "editing-lab"], [".msg", "scenario-opened"], ["[data-order]", "package-chosen"], ["[data-brief]", "brief-started"], ["#br-send", "brief-sent"], ["#or-send", "order-sent"], ["#send", "estimate-sent"], ['a[href*="wa.me"]', "whatsapp"]];
export function tracking() { if (!code) return; document.addEventListener("click", (e) => { for (const [q, n] of clicks) if (e.target.closest(q)) track(n, n !== "whatsapp"); }, { capture: true }); }
