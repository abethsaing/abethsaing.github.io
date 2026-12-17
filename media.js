// Every video on the site is listed here. To replace one, change its entry and rebuild: no other file needs editing.
// source: "file" plays dist/media/<id>.mp4. A Google Drive link plays through Drive's own player.
const facts = {
  drrila: { seconds: 125, cuts: [0.1, 6.7, 8.1, 14.5, 17.3, 17.7, 18.6, 21.8, 23.5, 25.9, 28.2, 28.6, 35.3, 39, 54.3, 55.6, 58.1, 67.9, 68.8, 73, 76.1, 78.2, 82, 90.8, 94.2, 98.6, 100.4, 103.5, 104, 107, 108.7, 109, 113.1, 124.9] },
  "newborn": { seconds: 36, cuts: [0.8, 2, 6, 7.6, 8.5, 9.7, 11.3, 13.1, 15.1, 16.3, 17.5, 19.5, 21.5, 23.9, 26.4, 27.6, 28.5, 29.5] },
  "newborn-night": { seconds: 38, cuts: [2.7, 3.9, 7.9, 9.5, 10.4, 11.6, 13.2, 15, 17, 18.2, 19.4, 21.4, 23.4, 25.8, 28.3, 29.5, 30.4, 31.4] },
  "babysitter": { seconds: 29, cuts: [2, 3.1, 4.6, 5.8, 7, 7.3, 7.9, 8.7, 10.5, 11.7, 13, 14, 15.1, 19.8, 22.4, 23.7] },
  "caregiver": { seconds: 23, cuts: [1.7, 2.3, 3.6, 4.4, 6.1, 7.3, 9, 10.4, 12.1, 13.4, 15.4, 16.4] },
  "webesty": { seconds: 47, cuts: [0.1, 4.7, 7.1, 8.7, 10, 16.7, 18.2, 19.7, 21.2, 22.9, 24.4, 25.3, 27.7, 29.4, 31, 32.5, 34.8, 36.8, 38.4, 40.2, 41.8, 43.5, 45.2] },
  jirly: { seconds: 132, cuts: [6.5, 11.8, 23.7, 27.3, 30.4, 34.6, 37.4, 40.5, 44.9, 47.4, 55.1, 57.4, 63.4, 66.6, 68.6, 73.3, 76.3, 80.2, 83, 86.5, 90, 93.5, 97, 100.7, 106.5, 110, 113.5, 117, 121, 125.2] },
  valove: { seconds: 90, cuts: [1.5, 3.1, 3.8, 4.2, 4.8, 6.1, 6.9, 7.9, 9.2, 10, 13, 19.1, 24.8, 26.2, 30.6, 33, 34.6, 36, 37.4, 42.7, 45.2, 47.3, 50.5, 52.7, 54, 55.4, 57.1, 59.3, 62.3, 66.1] },
  assessor: { seconds: 65, cuts: [2.1, 3.7, 6.9, 8.7, 10.1, 12.3, 21.1, 22.9, 27.6, 37.2, 39.4, 40.7, 47.3, 48.6, 55.4, 58.8] },
  padel: { seconds: 25, cuts: [4.5, 8.1, 11.4, 14.6, 17.7, 21.1] },
  "padel-day": { seconds: 28, cuts: [1.2, 3.3, 5.8, 7.9, 12.6, 14.2, 21.2] },
  specialist: { seconds: 60, cuts: [4, 4.9, 14.2, 16.6, 22.2, 24.8, 25.8, 43.6, 45.4, 46.9, 48.3, 49.8, 50.9, 52.1, 53.8, 56.6, 58.5] },
  bali: { seconds: 39, cuts: [2.9, 7.4, 10.1, 14.9, 16.9, 21.2, 24.2, 26.8] },
  sera: { seconds: 67, cuts: [1.8, 4.1, 7.3, 9.1, 10, 11.9, 13.8, 16.7, 18.4, 21.2, 24.6, 25.9, 26.9, 29.8, 31.8, 33.4, 34.3, 35.3, 40.6, 44.6, 47, 49.6, 52.7, 55.2, 61.5, 63.9] },
  "time-back": { seconds: 45, cuts: [2.7, 12.6] },
};
const film = (id, o) => ({ id, year: 2026, ratio: "9/16", source: "file", visible: true, featured: false, ownership: "original", ...facts[id], ...o });

export const films = [
  film("jirly", { featured: true, scene: "wings", title: "Jirly, Craft with Passion", big: ["Chef", "Jirly"], client: "Valove Home Chef", kind: "Chef profile", category: "brand", bg: "#17110C", ink: "#EDECE6", hot: "#D9B27A", stills: ["jirly-a", "jirly-b"],
    text: "A home chef's story, told like an episode.", look: ["Letterbox bars and chapter titles give a short profile the pace of a documentary.", "Dishes appear before the interview explains them.", "A warm, low-key grade ties the interview and the food together."] }),
  film("newborn", { featured: true, scene: "left", title: "The first 40 days", big: ["First", "40 days"], client: "Val The Consultant", kind: "Meta ad", category: "ads", bg: "#EDECE6", ink: "#0C0C0C", hot: "#0C0C0C",
    text: "An ad that has to win the first three seconds.", look: ["The opening number sits above the speaker, so nothing covers her face.", "Key words land as she says them.", "Softer footage gives the fast opening somewhere to rest."] }),
  film("valove", { featured: true, scene: "right", title: "Valove Management launch", big: ["Valove", "Management"], client: "Valove Management", kind: "Launch film", category: "brand", bg: "#3A281D", ink: "#EDECE6", hot: "#E3C083",
    text: "One host, one walk, a whole company explained.", look: ["The corridor walk carries the brand title.", "Service footage arrives while the host names each service.", "Compare the untouched camera footage in the Editing Lab."] }),
  film("bali", { featured: true, scene: "wings", title: "Bali without driving stress", big: ["Bali", "by car"], client: "Valiving Bali", kind: "Travel promo", category: "ads", bg: "#24412C", ink: "#EDECE6", hot: "#C5D29A", stills: ["bali-a", "bali-b"],
    text: "Sell the trip, not the car.", look: ["The title opens on the passenger, relaxed in the back seat.", "English and Indonesian subtitles run together for both audiences.", "Each stop of the journey gets its own short scene."] }),
  film("assessor", { featured: true, scene: "left", title: "Child Assessor", big: ["Child", "Assessor"], client: "Premium Nanny", kind: "Explainer", category: "explainer", bg: "#1C1606", ink: "#F3CF4A", hot: "#F3CF4A",
    text: "An abstract service, made easy to picture.", look: ["The speaker and full-screen graphics take turns.", "Charts and labels are drawn in the client's black and gold.", "The film ends on a phone, which is where the viewer acts."] }),
  film("caregiver", { featured: true, scene: "right", title: "Mother is calling", big: ["Mother", "calling"], client: "Val The Consultant", kind: "Meta ad", category: "ads", bg: "#A83A20", ink: "#FFFFFF", hot: "#FFFFFF",
    text: "An unanswered call says more than a sales line.", look: ["The ad opens on an incoming call from Mum, before any product is named.", "Type reacts to its own meaning: the word for medicine turns into a pill.", "The closing cut-out on brand red leaves one thing to do: tap the link."] }),
  film("padel", { featured: true, scene: "wings", title: "Valove at Nobel Padel", big: ["Nobel", "Padel"], client: "Valove Home Chef", kind: "Event recap", category: "event", bg: "#C46F33", ink: "#0C0C0C", hot: "#0C0C0C", stills: ["padel-a", "padel-b"],
    text: "A whole event in 25 seconds.", look: ["Split frames show several moments at once.", "The warm wooden ceiling sets the color of the whole recap."] }),
  film("babysitter", { title: "More than watching over", client: "Val The Consultant", kind: "Meta ad", category: "ads", text: "Only looked after? The first line questions what a babysitter does.", look: ["Building blocks spell out the word for stimulation.", "Every key word gets its own small movement."] }),
  film("newborn-night", { title: "3 a.m., still awake", client: "Val The Consultant", kind: "Meta ad, second hook", category: "ads", text: "The same newborn ad with a different first three seconds, made for testing.", look: ["Only the opening changes, so the two versions can be compared fairly."] }),
  film("drrila", { title: "Ask the doctor", client: "dr. Rila Zulma", kind: "Medical explainer", category: "explainer", year: null, text: "A clinic question answered in two minutes, with pictures for every term.", look: ["Pictures appear above and behind the doctor, so her face stays clear."] }),
  film("webesty", { title: "A doctor's workshop day", client: "dr. Rila Zulma", kind: "Event vlog", category: "event", year: null, text: "From the hotel room to the conference hall, in 47 seconds.", look: [] }),
  film("sera", { title: "A nanny you can trust", client: "VTC Group", kind: "Social ad", category: "ads", text: "A worry every parent knows, answered with scenes from home.", look: ["The speaker names the worry, and the next scene shows it.", "Yellow type marks only the line that matters."] }),
  film("padel-day", { title: "Nobel Padel, the team", client: "Valove Home Chef", kind: "Event recap", category: "event", text: "The same event, told through the people behind the counter.", look: [] }),
  film("specialist", { title: "Home Specialist", client: "Valove", kind: "Story-led promo", category: "ads", text: "Two men at a table. The conversation does the selling.", look: [] }),
  film("time-back", { title: "More time at home", client: "Valove", kind: "App-style promo", category: "explainer", text: "Phone screens and floating cards explain a household service.", look: [] }),
];
export const categories = [["all", "Everything"], ["brand", "Brand films"], ["ads", "Social ads"], ["event", "Events"], ["explainer", "Explainers"]];

// Other media slots on the page.
export const slots = {
  hero: { video: "hero-cut", still: "hero-still", shots: [[0, "Premium Nanny Pro"], [2.92, "Premium Nanny Pro"]] },
  services: { brand: "valove", social: "newborn", event: "padel", post: "assessor" },
  lab: [
    { id: "lab-color", name: "Color and titles", before: "Straight from the camera", after: "Graded and titled", did: ["Color grade", "Brand title", "Subtitles"], film: "valove" },
    { id: "lab-type", name: "Moving type", before: "Clean cut, no graphics", after: "With motion type", did: ["Kinetic type", "Pacing", "Brand color"], film: "newborn" },
  ],
};

export const driveId = (s) => (/^https:\/\/(?:drive|docs)\.google\.com\//.test(s) ? (s.match(/\/d\/([\w-]{20,})/) ?? s.match(/[?&]id=([\w-]{20,})/))?.[1] ?? null : null);
export const shown = films.filter((f) => f.visible);
export const featured = shown.filter((f) => f.featured);
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// Showreel: passages from the finished films, in seconds. Change film, from and to, then rebuild.
export const reel = [{ film: "jirly", from: 5.2, to: 9.4 }, { film: "newborn", from: 0, to: 3.6 }, { film: "valove", from: 14.4, to: 18.4 }, { film: "caregiver", from: 0, to: 3.6 }, { film: "padel", from: 0.4, to: 4.2 }, { film: "assessor", from: 14.2, to: 18 }, { film: "bali", from: 3.4, to: 7.4 }, { film: "babysitter", from: 8.2, to: 12.4 }, { film: "jirly", from: 26, to: 30.5 }];
// What can be counted in an edit, from its real cuts.
export const anatomy = (f) => { const shots = f.cuts.length + 1; return { shots, average: f.seconds / shots, opening: f.cuts[0] ?? f.seconds }; };
