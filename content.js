export const sections = [["intro", "Opening"], ["work", "Work"], ["lab", "Editing lab"], ["services", "Services"], ["about", "About"], ["wall", "Experience wall"], ["packages", "Packages"], ["pricing", "Pricing"], ["contact", "Let's talk"]];

// slot: which example film sits beside the service (see slots.services in media.mjs). need: what the estimator preselects.
export const services = [
  { name: "Commercial and brand videos", wa: "Commercial & Brand Videos", slot: "brand", need: "brand", line: "Say one thing well, and make it look like you.",
    who: "Brands, agencies and companies", get: ["An edit built around your message and audience", "Titles and graphics that match your brand", "Color that fits your reference"] },
  { name: "Social media content", wa: "Social Media Content", slot: "social", need: "social", line: "Vertical videos that earn the next second.",
    who: "Creators, personal brands and social teams", get: ["A strong opening and tight pacing", "Captions and headlines", "Music and sound effects"] },
  { name: "Long-form editing", wa: "Long-Form Editing", slot: null, need: "long", line: "Hours of footage, one clear story.",
    who: "YouTube channels, podcasts and educators", get: ["Choosing the best parts and their order", "Clean, balanced audio", "Titles and subtitles"] },
  { name: "Cinematic and event videos", wa: "Cinematic & Event Videos", slot: "event", need: "event", line: "What happened, and how it felt to be there.",
    who: "Event organizers and institutions", get: ["The best moments from a large set of clips", "Pacing led by the music", "Matching color from start to finish"] },
  { name: "Motion graphics and finishing", wa: "Motion Graphics & Post-Production", slot: "post", need: "motion", line: "The last layer that makes it feel finished.",
    who: "Anyone with a cut that needs polish", get: ["Animated text and simple visual effects", "Color correction and grading", "Audio clean-up and subtitles"] },
];

export const process = [
  ["We talk", "Goal, audience, references. Scope, price and schedule are agreed first."],
  ["You send", "Your footage and a 50% down payment."],
  ["I edit", "A simple short takes 1–2 working days, a complex one 2–4."],
  ["You review", "Two rounds of small changes are included."],
  ["You receive", "You settle the balance and get the final file without watermark."],
];

export const faq = [
  ["How is the price calculated?", "By the final length of the video. Short-form has two levels. A simple cut is Rp2.000 per second, with a Rp50.000 minimum per video. A full edit with subtitles, sound effects, B-roll and motion graphics is Rp200.000 per minute, and costs less per video in a package. Long-form is estimated at Rp1.500 per second, and the final quote depends on the amount of footage, the complexity and the scope."],
  ["How many revisions do I get?", "Two free minor revisions per video in a package, and up to two rounds per project for everything else. One round is one set of notes, so collect everything before you send it. A new concept or replaced main footage is not a revision and is quoted separately."],
  ["How long does it take?", "A simple short takes 1–2 working days and a complex one 2–4. Long-form depends on length and complexity. The clock starts once I have all the material and the brief."],
  ["Can you work faster than that?", "Often. Express work adds 25–50%, depending on urgency and my capacity that week."],
  ["How does payment work?", "50% before I start and 50% after you approve the result, before the final file without watermark is handed over. Long-term work can follow its own written agreement."],
  ["What do you need from me?", "Your footage, any audio or voice-over, a brief with references, brand assets if you have them, and the output specs: resolution, aspect ratio and platform. Please make sure you have the right to use everything you send."],
  ["Do I get the project file?", "The standard price covers the final video. Project files can be handed over by agreement for a separate fee. I keep a backup for 30 days after the project is finished."],
  ["Will my video appear in your portfolio?", "I may show finished work here unless we agree otherwise. If your project is confidential, tell me and it stays private."],
];
