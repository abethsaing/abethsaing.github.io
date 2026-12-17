// Find your editing DNA, then build a project brief. The questions, the summary and the price all come from here.
// Prices are never written in this file: they come from pricing.mjs and bundles.mjs.
import { estimate, range, rupiah } from "./pricing.js";
import { styles, recommend } from "./bundles.js";
const q = (id, label, options, o = {}) => ({ id, label, options, ...o });
export const dna = [
  q("content", "What do you make?", [["talking", "Talking head", "Talking head"], ["promo", "Promo or ad", "Promo atau iklan"], ["event", "Event recap", "Rekap acara"], ["story", "Profile or story", "Profil atau cerita"], ["explain", "Explainer or education", "Penjelasan atau edukasi"]]),
  q("ref", "Which of these feels closest to you?", [["valove", "Valove Management", "Valove Management"], ["newborn", "The first 40 days", "The first 40 days"], ["jirly", "Jirly", "Jirly"], ["assessor", "Child Assessor", "Child Assessor"], ["bali", "Bali by car", "Bali by car"], ["padel", "Nobel Padel", "Nobel Padel"]], { films: true }),
  q("mood", "Mood", [["warm", "Warm", "Hangat"], ["bold", "Bold", "Berani"], ["calm", "Calm and premium", "Tenang dan premium"], ["fun", "Playful", "Ceria"]]),
  q("pace", "Pace", [["slow", "Takes its time", "Santai"], ["even", "Balanced", "Seimbang"], ["fast", "Fast cuts", "Potongan cepat"]]),
  q("subs", "Subtitles", [["none", "None", "Tanpa subtitle"], ["clean", "Small and clean", "Kecil dan rapi"], ["big", "Big moving words", "Kata besar bergerak"]]),
  q("type", "Typography", [["sans", "Modern sans", "Sans modern"], ["serif", "Elegant serif", "Serif elegan"], ["mix", "A mix of both", "Gabungan keduanya"]]),
  q("color", "Color", [["natural", "Natural", "Natural"], ["film", "Cinematic", "Sinematik"], ["bright", "Bright and clean", "Terang dan bersih"], ["brand", "My brand colors", "Warna brand saya"]]),
  q("motion", "Motion graphics", [["none", "None", "Tidak perlu"], ["some", "A few accents", "Beberapa aksen"], ["lots", "They carry the story", "Jadi bagian utama"]]),
  q("sound", "Sound", [["music", "Music only", "Musik saja"], ["full", "Music and effects", "Musik dan efek suara"], ["quiet", "Mostly the voice", "Suara pembicara saja"]]),
];
export const project = [
  q("length", "Length of each video", [["15", "15 sec", "15 detik"], ["30", "30 sec", "30 detik"], ["60", "60 sec", "60 detik"], ["120", "2 min", "2 menit"], ["L5", "5 min", "5 menit"], ["L10", "10 min", "10 menit"], ["L30", "30 min", "30 menit"]]),
  q("ratio", "Aspect ratio", [["9:16", "9:16", "9:16"], ["1:1", "1:1", "1:1"], ["4:5", "4:5", "4:5"], ["16:9", "16:9", "16:9"]]),
  q("where", "Where will it run?", [["tiktok", "TikTok", "TikTok"], ["reels", "Instagram Reels", "Instagram Reels"], ["shorts", "YouTube Shorts", "YouTube Shorts"], ["yt", "YouTube", "YouTube"], ["ads", "Paid ads", "Iklan berbayar"], ["event", "Screen at an event", "Layar acara"]], { many: true }),
  q("have", "What do you already have?", [["raw", "Raw footage", "Footage mentah"], ["script", "Script", "Naskah"], ["logo", "Logo and brand guide", "Logo dan panduan brand"], ["music", "Music", "Musik"], ["none", "Nothing yet", "Belum ada"]], { many: true }),
  q("speed", "Deadline", [["normal", "Normal schedule", "Jadwal normal"], ["fast", "Faster than normal", "Lebih cepat dari normal"]]),
  q("rev", "Revisions", [["std", "The included two rounds", "Dua kali, sudah termasuk"], ["more", "Probably more", "Mungkin lebih dari dua kali"]]),
];
export const defaults = { content: "talking", ref: "valove", mood: "calm", pace: "even", subs: "clean", type: "sans", color: "film", motion: "some", sound: "full", length: "60", ratio: "9:16", where: ["reels"], have: ["raw"], speed: "normal", rev: "std", qty: 1, notes: "" };
const all = [...dna, ...project], find = (id) => all.find((x) => x.id === id);
const word = (s, id, lang) => { const o = find(id), v = [].concat(s[id]), k = lang === "id" ? 2 : 1; return v.map((x) => o.options.find((y) => y[0] === x)?.[k]).filter(Boolean).join(", "); };
export { word };

// Each answer leans toward one or two styles. The style with the most weight wins; the film they picked breaks a tie.
const lean = { ref: { valove: "clean", newborn: "retention", jirly: "cinematic", assessor: "motion", bali: "cinematic", padel: "retention" }, mood: { warm: "cinematic", bold: "retention", calm: "clean", fun: "retention" }, pace: { slow: "cinematic", even: "clean", fast: "retention" }, subs: { none: "cinematic", clean: "clean", big: "retention" }, type: { sans: "clean", serif: "cinematic", mix: "motion" }, color: { natural: "clean", film: "cinematic", bright: "retention", brand: "motion" }, motion: { none: "clean", some: "clean", lots: "motion" }, content: { explain: "motion", story: "cinematic", promo: "retention" } };
const weight = { ref: 2.5, motion: 1.6, pace: 1.4 };
export function result(s) {
  const pts = Object.fromEntries(styles.map((x) => [x.id, 0])); for (const [k, m] of Object.entries(lean)) if (m[s[k]]) pts[m[s[k]]] += weight[k] ?? 1;
  const total = Object.values(pts).reduce((a, b) => a + b, 0), rank = styles.map((x) => ({ ...x, share: Math.round((pts[x.id] / total) * 100) })).sort((a, b) => b.share - a.share);
  return { main: rank[0], second: rank[1].share >= 20 ? rank[1] : null, rank };
}
export const needsFull = (s) => s.subs !== "none" || s.motion !== "none" || s.sound === "full";
export function price(s) {
  const long = String(s.length).startsWith("L"), n = Number(String(s.length).replace("L", "")), qty = Math.min(50, Math.max(1, Math.round(Number(s.qty)) || 1)), full = needsFull(s), express = s.speed === "fast";
  const e = estimate({ format: long ? "long" : "short", length: n, qty, express, complexity: full ? "complex" : "simple" });
  // A package is only suggested when it truly fits: full edits of up to a minute, on a normal schedule, and cheaper than ordering alone.
  const fit = !long && n <= 60 && full && !express && qty >= 2 ? recommend(qty).fit : null;
  return { e, long, full, express, qty, pack: fit && fit.qty > 1 && fit.price < e.base ? fit : null };
}
export const level = (s) => { const p = price(s); return p.long ? "Long-form edit" : p.full ? "Full edit" : "Simple cut"; };
export function briefMessage(s) {
  const r = result(s), p = price(s);
  return ["Halo Abeth! Ini project brief saya dari website.", "", "*Editing DNA*", `Gaya: ${r.main.name}${r.second ? `, dengan sentuhan ${r.second.name}` : ""}`, ...[["Jenis konten", "content"], ["Referensi", "ref"], ["Mood", "mood"], ["Tempo", "pace"], ["Subtitle", "subs"], ["Tipografi", "type"], ["Warna", "color"], ["Motion graphics", "motion"], ["Suara", "sound"]].map(([l, k]) => `${l}: ${word(s, k, "id")}`), "",
    "*Proyek*", `Jumlah: ${p.qty} video`, ...[["Durasi", "length"], ["Rasio", "ratio"], ["Platform", "where"], ["Bahan yang ada", "have"], ["Jadwal", "speed"], ["Revisi", "rev"]].map(([l, k]) => `${l}: ${word(s, k, "id") || "-"}`), `Catatan: ${s.notes?.trim() || "-"}`, "",
    `Estimasi: ${range(p.e.low, p.e.high)} (bukan harga final)`, p.pack ? `Paket yang cocok: ${p.pack.name}, ${rupiah(p.pack.price)}` : null, "", "Mohon informasi langkah selanjutnya. Terima kasih."].filter((x) => x !== null).join("\n");
}
