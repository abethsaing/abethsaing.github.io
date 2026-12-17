// Packages, benefits and styles. Prices, quantities and every promise on the page come from here.
// To hide a promise you cannot keep, set its "on" to false and rebuild: cards, drawer, comparison and order message all follow.
import { rupiah, FULL_EDIT } from "./pricing.js";
export const SINGLE = FULL_EDIT.perMinute; // a full edit of one minute, ordered on its own: every saving is measured against this
export const plans = [
  { id: "single", no: "01", name: "Single Project", short: "Single", qty: 1, price: 200000, priority: "Standard", line: "Try the experience.", about: "For individual projects and first-time collaborations.", cta: "Start a project" },
  { id: "starter", no: "02", name: "Starter Pack", short: "Starter", qty: 5, price: 920000, priority: "Standard batch", line: "Start building your content identity.", about: "Perfect for creators getting started.", cta: "Choose Starter" },
  { id: "growth", no: "03", name: "Growth Pack", short: "Growth", qty: 10, price: 1800000, priority: "Priority", line: "Build consistency and grow your content presence.", about: "Designed for consistent content creation.", cta: "Choose Growth" },
  { id: "pro", no: "04", name: "Pro Pack", short: "Pro", qty: 15, price: 2550000, priority: "High priority", line: "Turn your content into a recognizable brand.", about: "Ideal for growing personal brands and active creators.", cta: "Choose Pro" },
  { id: "business", no: "05", name: "Business Pack", short: "Business", qty: 20, price: 3350000, priority: "Premium priority", line: "Scale your content production professionally.", about: "Built for businesses and high-volume content production.", cta: "Choose Business" },
  { id: "ultimate", no: "06", name: "Ultimate Pack", short: "Ultimate", qty: 30, price: 5000000, priority: "Maximum priority", line: "Your dedicated content editing partner.", about: "Maximum content output for ambitious creators and brands.", cta: "Choose Ultimate" },
].map((p, tier) => { const alone = p.qty * SINGLE, save = alone - p.price; return { ...p, tier, alone, save, percent: (save / alone) * 100, each: p.price / p.qty }; });
export const best = plans.reduce((a, b) => (b.each < a.each ? b : a)).id;
export const plan = (id) => plans.find((p) => p.id === id);
export const percent = (n) => `${+n.toFixed(2)}%`;
export const each = (p) => `${Number.isInteger(p.each) ? "" : "about "}${rupiah(p.each)} per video`;

// In every package, the single project included.
export const standard = ["Professional subtitle editing", "Precise cut and trim", "Sound effects and background music", "B-roll, stock footage and basic animation", "Audio balancing", "Full HD vertical video, 1080 × 1920", "Ready for TikTok, Instagram Reels and YouTube Shorts", "Two free minor revisions per video", "Up to 60 seconds per video"];

// tier: the first package that has it (0 Single to 5 Ultimate). key: shown on the card face.
const b = (tier, group, name, o = {}) => ({ tier, group, name, on: true, ...o });
export const benefits = [
  b(0, "Editing", "Complete standard editing", { key: true }), b(0, "Editing", "Subtitle styling made for you", { key: true }), b(0, "Production", "Ready-to-upload video", { key: true }),
  b(1, "Editing", "Consistent editing style", { key: true }), b(1, "Editing", "Your own subtitle template", { key: true }), b(1, "Editing", "Consistent color grading", { key: true }), b(1, "Production", "Batch editing workflow"), b(1, "Creative support", "Personal editing DNA: your style choices, saved and reused"),
  b(2, "Production", "Priority editing queue", { key: true }), b(2, "Editing", "Hook enhancement", { key: true }), b(2, "Editing", "Enhanced motion graphics", { key: true }), b(2, "Editing", "Retention-focused editing techniques"), b(2, "Production", "Flexible batch delivery"),
  b(3, "Editing", "Advanced motion graphics", { key: true }), b(3, "Editing", "Custom brand editing identity", { key: true }), b(3, "Creative support", "Creative editing consultation", { key: true }), b(3, "Editing", "Animation presets made for you"), b(3, "Production", "Higher production priority"),
  b(4, "Production", "Reserved production slots", { key: true }), b(4, "Production", "Monthly editing schedule", { key: true }), b(4, "Editing", "Dedicated brand visual system", { key: true }), b(4, "Creative support", "Priority communication and revision handling"),
  b(5, "Production", "Weekly scheduled delivery", { key: true }), b(5, "Creative support", "Monthly creative evaluation", { key: true }), b(5, "Production", "Dedicated monthly editing workflow", { key: true }), b(5, "Production", "Maximum production priority"),
].filter((x) => x.on);
export const groups = ["Editing", "Production", "Creative support"];
// Bonuses unlock as the package grows. "by" replaces an earlier bonus of the same kind.
export const bonuses = [
  { tier: 1, name: "Personal subtitle template", on: true }, { tier: 2, name: "Clean export without subtitles", on: true }, { tier: 2, name: "Hook optimization", on: true },
  { tier: 3, name: "Content repurposing", on: true }, { tier: 3, kind: "covers", name: "3 custom video covers", on: true }, { tier: 4, kind: "covers", name: "5 custom video covers", on: true }, { tier: 4, name: "Private asset library", on: true },
  { tier: 5, kind: "covers", name: "10 custom video covers", on: true }, { tier: 5, name: "3 alternative hooks on selected videos", on: true }, { tier: 5, name: "Content performance review", on: true }, { tier: 5, name: "Renewal priority", on: true },
].filter((x) => x.on);
export const bonusesFor = (p) => bonuses.filter((x) => x.tier <= p.tier && !(x.kind && bonuses.some((y) => y.kind === x.kind && y.tier > x.tier && y.tier <= p.tier)));
export const newIn = (p) => benefits.filter((x) => x.tier === p.tier);

// film: which portfolio video previews the style.
export const styles = [
  { id: "clean", name: "Clean & Minimal", film: "valove", text: "Elegant type, clean captions, calm pacing." },
  { id: "retention", name: "High Retention", film: "newborn", text: "Dynamic captions, punch-ins, sound design." },
  { id: "cinematic", name: "Cinematic Premium", film: "jirly", text: "Refined color, smooth transitions, a story." },
  { id: "motion", name: "Motion & Explainer", film: "assessor", text: "Animated graphics that make ideas visible." },
];
export const contentTypes = ["Talking head", "Short-form content", "Promo or ad", "Not decided yet"];
export const deliveries = [["all", "All at once", "Sekaligus"], ["batch", "In batches", "Bertahap per batch"], ["weekly", "Weekly batch", "Per minggu"], ["talk", "Let's discuss", "Didiskusikan dulu"]];

// Smallest package that covers the need, plus a cheaper exact route when one exists.
export function recommend(n) {
  const fit = plans.find((p) => p.qty >= n); if (!fit) return { fit: null, alt: null };
  const alt = plans.filter((p) => p.qty < n).map((p) => ({ base: p, extra: n - p.qty, cost: p.price + (n - p.qty) * SINGLE })).sort((a, c) => a.cost - c.cost)[0];
  return { fit, alt: alt && alt.cost < fit.price ? alt : null };
}
export const supplyDays = (videos, perWeek) => Math.floor((videos / perWeek) * 7);

export function orderMessage({ id, custom, style, type, delivery, notes }) {
  const p = plan(id), st = styles.find((s) => s.id === style), how = deliveries.find((d) => d[0] === delivery), gifts = p && !custom ? bonusesFor(p) : [];
  return [
    custom ? "Halo Abeth! Saya tertarik dengan paket custom." : `Halo Abeth! Saya tertarik dengan ${p.name}.`, "",
    `Paket: ${custom ? `Custom, ${custom} video` : `${p.qty} video`} (maks. 1 menit per video)`,
    custom ? "Harga: mohon penawaran" : `Harga: ${rupiah(p.price)}${p.qty > 1 ? ` (${Number.isInteger(p.each) ? "" : "sekitar "}${rupiah(p.each)} per video)` : " per menit"}`,
    !custom && p.save ? `Hemat: ${rupiah(p.save)} (${percent(p.percent)}) dibanding pesan satuan` : null,
    `Gaya Editing: ${st ? st.name : "Belum ditentukan"}`, `Jenis Konten: ${type}`, `Pengiriman: ${how ? how[2] : "-"}`,
    gifts.length ? `Bonus: ${gifts.map((x) => x.name).join(", ")}` : null, `Catatan: ${notes || "-"}`, "",
    "Mohon informasi langkah selanjutnya. Terima kasih.",
  ].filter((x) => x !== null).join("\n");
}
