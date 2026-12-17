// Single source of truth for identity, contact details and CTA messages.
export const brand = {
  name: "Abeth Saing",
  role: "Independent Video Editor & Creative Visual Storyteller",
  tagline: "Raw Footage. Refined Stories.",
  // Free visitor counts without cookies: make an account at goatcounter.com and put its code here. Empty means nothing is measured.
  analytics: { goatcounter: "" },
  siteUrl: "https://abethsaing.github.io", // e.g. "https://yourdomain.com". When set, the build adds canonical, sitemap and robots.
  contact: {
    whatsappDisplay: "0895320239032",
    whatsappUrl: "https://wa.me/62895320239032",
    email: "abethnicosaing@hdata.my.id",
    instagram: "abeth.saing",
  },
  seo: {
    title: "Abeth Saing — Independent Video Editor & Creative Visual Storyteller",
    description: "Independent video editing and creative post-production for brands, businesses, creators, and meaningful visual stories.",
  },
};

export const messages = {
  main: "Halo Abeth, saya tertarik menggunakan jasa video editing. Saya ingin berdiskusi mengenai proyek yang akan saya kerjakan.",
  pricing: "Halo Abeth, saya ingin meminta penawaran harga untuk kebutuhan video editing.",
  portfolio: "Halo Abeth, saya sudah melihat portfolio Anda dan tertarik untuk bekerja sama.",
  custom: "Halo Abeth, saya memiliki kebutuhan video editing dengan spesifikasi khusus. Saya ingin mendiskusikan detail proyek dan penawaran harganya.",
  contact: "Halo Abeth, saya ingin berkonsultasi mengenai kebutuhan video editing untuk proyek saya.",
  service: (name) => `Halo Abeth, saya tertarik dengan layanan ${name}. Saya ingin mengetahui lebih lanjut mengenai proses dan estimasi biayanya.`,
};

export const emailSubject = "Video Editing Project Inquiry — Abeth Saing";

export const getWhatsAppLink = (message = "") =>
  message ? `${brand.contact.whatsappUrl}?text=${encodeURIComponent(message)}` : brand.contact.whatsappUrl;

// encodeURIComponent, not URLSearchParams: mail apps show the "+" that URLSearchParams writes for spaces.
export const getEmailLink = (subject = "", body = "") => {
  const q = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join("&");
  return `mailto:${brand.contact.email}${q ? `?${q}` : ""}`;
};
