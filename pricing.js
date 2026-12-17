// Rates and rules from "Rate Card & Service Proposal". Change prices here only.
export const formats = {
  short: { label: "Short-form", id: "Shortform", perSecond: 2000, minimum: 50000, unit: "seconds", unitSeconds: 1, presets: [15, 30, 45, 60, 90, 120], lo: 5, hi: 180 },
  long: { label: "Long-form", id: "Longform", perSecond: 1500, minimum: 0, unit: "minutes", unitSeconds: 60, presets: [5, 10, 15, 20, 30, 45, 60], lo: 2, hi: 180 },
};
// Short-form has two levels: a simple cut by the second, and the full edit (subtitles, sound, B-roll, motion) by the minute.
export const FULL_EDIT = { perMinute: 200000 };
export const EXPRESS = [0.25, 0.5];
export const DEPOSIT = 0.5;
export const MAX_QTY = 50;

// Quoted separately: these never change the number, only the inquiry.
export const extras = [
  ["motion", "Complex motion graphics", "Motion graphics kompleks"],
  ["sound", "Advanced sound design", "Advanced sound design"],
  ["color", "Advanced color grading", "Advanced color grading"],
  ["subs", "Manual subtitles or transcription", "Subtitle manual / transkripsi"],
  ["file", "Project file handover", "Penyediaan project file"],
];
// The first question. Each answer only preselects options the rate card already has.
export const needs = [
  { id: "social", label: "Content for social media", hint: "Reels, TikTok, Shorts", wa: "Konten media sosial", set: { format: "short", length: 60 } },
  { id: "brand", label: "A commercial or brand video", hint: "Ads, launches, company profiles", wa: "Video komersial / brand", set: { format: "short", length: 90 } },
  { id: "event", label: "A cinematic or event film", hint: "Recaps, documentation", wa: "Video sinematik / event", set: { format: "short", length: 120 } },
  { id: "long", label: "A long-form video", hint: "YouTube, podcast, interview", wa: "Video longform", set: { format: "long", length: 10 } },
  { id: "motion", label: "Motion graphics", hint: "Animated text and visuals", wa: "Motion graphics", set: { format: "short", length: 60, extras: ["motion"] } },
  { id: "unsure", label: "I'm not sure yet", hint: "Start here, change it later", wa: "Belum yakin, ingin konsultasi", set: { format: "short", length: 60 } },
];
export const ratios = ["9:16", "16:9", "1:1", "4:5"];

export const rupiah = (n) => "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const clampInt = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : null; };

export function estimate({ format, length, qty, express, complexity }) {
  const f = formats[format];
  const len = clampInt(length, f.lo, f.hi), q = clampInt(qty, 1, MAX_QTY);
  if (len === null || q === null) return null;
  const full = format === "short" && complexity === "complex", raw = full ? (len / 60) * FULL_EDIT.perMinute : len * f.unitSeconds * f.perSecond;
  const perVideo = Math.max(raw, f.minimum);
  const base = perVideo * q;
  const low = express ? base * (1 + EXPRESS[0]) : base;
  const high = express ? base * (1 + EXPRESS[1]) : base;
  return { len, qty: q, perVideo, base, low, high, minimumApplied: raw < f.minimum, depositLow: low * DEPOSIT, depositHigh: high * DEPOSIT };
}
export const range = (a, b) => (a === b ? rupiah(a) : `${rupiah(a)} – ${rupiah(b)}`);

export function turnaround({ format, complexity, qty }) {
  if (format === "long") return ["Set by length and complexity", "Menyesuaikan durasi dan kompleksitas"];
  if (qty > 1) return ["Agreed per batch before we start", "Disepakati di awal proyek"];
  return complexity === "complex" ? ["2–4 working days", "2–4 hari kerja"] : ["1–2 working days", "1–2 hari kerja"];
}

export function inquiryMessage(s, e) {
  const f = formats[s.format];
  const picked = extras.filter(([k]) => s.extras.includes(k)).map((x) => x[2]);
  const lines = [
    "Halo Abeth, saya sudah menggunakan pricing calculator dan ingin mendiskusikan proyek video editing.", "",
    "Project Details:",
    s.name ? `Nama: ${s.name}` : null,
    `Kebutuhan: ${needs.find((n) => n.id === s.need)?.wa ?? "-"}`,
    `Jenis Video: ${f.id}`,
    `Durasi Video: ${e.len} ${f.unitSeconds === 1 ? "detik" : "menit"}`,
    `Jumlah Video: ${e.qty}`,
    `Aspect Ratio: ${s.ratio}`,
    `Editing Complexity: ${s.complexity === "complex" ? (s.format === "short" ? "Full edit (Rp200.000/menit)" : "Kompleks") : "Sederhana"}`,
    `Additional Services: ${picked.length ? `${picked.join(", ")} (penawaran terpisah)` : "-"}`,
    `Pengerjaan: ${s.express ? "Express (+25–50%)" : "Standar"}, ${turnaround({ ...s, qty: e.qty })[1]}`,
    s.notes ? `Catatan: ${s.notes}` : null, "",
    `Estimasi Biaya: ${range(e.low, e.high)}`, "",
    "Mohon informasi lebih lanjut mengenai proyek ini. Terima kasih.",
  ];
  return lines.filter((l) => l !== null).join("\n");
}
