// Keeps the app available offline. Only controls its own folder.
const VERSION = "kinetik-0032ad4413b6";
const FILES = [
 "./",
 "./app.webmanifest",
 "./assets/Anton-2U-qNdn7.woff2",
 "./assets/Archivo-BVFKbvNN.woff2",
 "./assets/Bangers-kFblGZxo.woff2",
 "./assets/BebasNeue-CD913o1n.woff2",
 "./assets/Bungee-Bi2AwsUH.woff2",
 "./assets/Caveat-DfIURxa4.woff2",
 "./assets/Cormorant-DvVrRkjA.woff2",
 "./assets/DMSerif-CZjsGbkC.woff2",
 "./assets/Fraunces-XeVEw2nd.woff2",
 "./assets/InstrumentSerif-Bx0_n0cQ.woff2",
 "./assets/InstrumentSerifItalic-BjTrbnn_.woff2",
 "./assets/Inter-D_ORtA-W.woff2",
 "./assets/JetBrainsMono-BmvnV3Oc.woff2",
 "./assets/Kalam-gDy8mLuA.woff2",
 "./assets/LeagueSpartan-BOBViYSS.woff2",
 "./assets/LuckiestGuy-DZrrdAws.woff2",
 "./assets/Montserrat-D-Avmf2v.woff2",
 "./assets/Oswald-Ci7cr8qB.woff2",
 "./assets/Pacifico-CAs6ITNV.woff2",
 "./assets/PermanentMarker-x0Re0AZk.woff2",
 "./assets/Playfair-NfwklNuG.woff2",
 "./assets/PlayfairItalic-D9mqtz5F.woff2",
 "./assets/PlusJakartaSans-BjYLybPJ.woff2",
 "./assets/Poppins-D5motW4c.woff2",
 "./assets/Righteous-eEKAaoOZ.woff2",
 "./assets/RubikMono-BxnAyoUj.woff2",
 "./assets/Sora-Ddua5mlx.woff2",
 "./assets/SpaceGrotesk-jp0Nb3IH.woff2",
 "./assets/SpaceMono-Cv3XXt9U.woff2",
 "./assets/Syne-DQY6iO5Z.woff2",
 "./assets/Unbounded-C-d1iGzK.woff2",
 "./assets/face-CA6XEJn3.onnx",
 "./assets/index-BVOfTool.css",
 "./assets/index-CeZIh5KO.js",
 "./assets/mediabunny-aac-encoder-f2iT8rON.js",
 "./assets/ort-wasm-simd-threaded.asyncify.mjs-CuuOPqGV.gz",
 "./assets/ort-wasm-simd-threaded.asyncify.wasm-DF1anjvR.gz",
 "./assets/person-CEsJsIfv.onnx",
 "./icon-128.png",
 "./icon-512.png",
 "./index.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("kinetik-") && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// These headers let the speech recognizer use several processor cores.
function isolated(response) {
  if (!response || response.status === 0) return response;
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const stored = () => caches.match(request.mode === "navigate" ? "./index.html" : request, { ignoreSearch: true });
  event.respondWith(
    (async () => {
      // The page itself: newest first, so updates arrive. The rest has a
      // unique name per version and can come from storage.
      if (request.mode === "navigate") {
        try {
          const fresh = await fetch(request);
          if (fresh.ok) return isolated(fresh);
        } catch {
          // Offline.
        }
        return isolated((await stored()) ?? Response.error());
      }
      return isolated((await stored()) ?? (await fetch(request)));
    })(),
  );
});
