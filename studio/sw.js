// Keeps the app available offline. Only controls its own folder.
const VERSION = "kinetik-6d65c79d8034";
const FILES = [
 "./",
 "./app.webmanifest",
 "./assets/AbrilFatface-utNZUC9m.woff2",
 "./assets/AlfaSlab-CbTZiZTW.woff2",
 "./assets/AmaticSC-Dm5yrGS-.woff2",
 "./assets/Anton-2U-qNdn7.woff2",
 "./assets/Archivo-BVFKbvNN.woff2",
 "./assets/Audiowide-6GFCX7ni.woff2",
 "./assets/Bangers-kFblGZxo.woff2",
 "./assets/BebasNeue-CD913o1n.woff2",
 "./assets/BigShoulders-CW8trzgu.woff2",
 "./assets/BlackOps-CYRH0z_U.woff2",
 "./assets/BodoniModa-sr-eVeda.woff2",
 "./assets/BowlbyOne-BlBlciR_.woff2",
 "./assets/Bungee-Bi2AwsUH.woff2",
 "./assets/BungeeInline-o2cXPa_i.woff2",
 "./assets/BungeeShade-CY8ybpt1.woff2",
 "./assets/Caveat-DfIURxa4.woff2",
 "./assets/Chewy-BFhrjfYU.woff2",
 "./assets/Cinzel-CwkMVn6z.woff2",
 "./assets/ClimateCrisis-CAXJ3jrU.woff2",
 "./assets/Cormorant-DvVrRkjA.woff2",
 "./assets/Creepster-DnKpM-ys.woff2",
 "./assets/DMSerif-CZjsGbkC.woff2",
 "./assets/DelaGothic-AgyGD05y.woff2",
 "./assets/FasterOne-Cua3HFQt.woff2",
 "./assets/Fraunces-XeVEw2nd.woff2",
 "./assets/Fredoka-BOIZVyIN.woff2",
 "./assets/Fugaz-5IrmUd-K.woff2",
 "./assets/Grandstander-7UKN3TwN.woff2",
 "./assets/GravitasOne-D51TxoAs.woff2",
 "./assets/GreatVibes-q5-78SH_.woff2",
 "./assets/InstrumentSerif-Bx0_n0cQ.woff2",
 "./assets/InstrumentSerifItalic-BjTrbnn_.woff2",
 "./assets/Inter-D_ORtA-W.woff2",
 "./assets/JetBrainsMono-BmvnV3Oc.woff2",
 "./assets/Kalam-gDy8mLuA.woff2",
 "./assets/Kaushan-DtTcRpVb.woff2",
 "./assets/Knewave-GR9NjQDk.woff2",
 "./assets/LeagueSpartan-BOBViYSS.woff2",
 "./assets/Limelight-CvlMCR9p.woff2",
 "./assets/Lobster-VmWungf4.woff2",
 "./assets/LuckiestGuy-DZrrdAws.woff2",
 "./assets/MajorMono-CMD3f48X.woff2",
 "./assets/Modak-D9548oWQ.woff2",
 "./assets/Monoton--Xn4BnFH.woff2",
 "./assets/Montserrat-D-Avmf2v.woff2",
 "./assets/Orbitron-CQafOXEd.woff2",
 "./assets/Oswald-Ci7cr8qB.woff2",
 "./assets/Pacifico-CAs6ITNV.woff2",
 "./assets/PassionOne--pGjuPs3.woff2",
 "./assets/Paytone-CUTjhAbn.woff2",
 "./assets/PermanentMarker-x0Re0AZk.woff2",
 "./assets/Playfair-NfwklNuG.woff2",
 "./assets/PlayfairItalic-D9mqtz5F.woff2",
 "./assets/PlusJakartaSans-BjYLybPJ.woff2",
 "./assets/Poppins-D5motW4c.woff2",
 "./assets/PressStart-_wFEWmAB.woff2",
 "./assets/Rammetto-CykdZk98.woff2",
 "./assets/Righteous-eEKAaoOZ.woff2",
 "./assets/RubikBubbles-qecFTwof.woff2",
 "./assets/RubikBurned-DVmtiDKi.woff2",
 "./assets/RubikGlitch-CgfFPstv.woff2",
 "./assets/RubikMono-BxnAyoUj.woff2",
 "./assets/RubikWet-CDw6iNc4.woff2",
 "./assets/Rye-CnIDrDaJ.woff2",
 "./assets/Sacramento-mRAQrhvZ.woff2",
 "./assets/Satisfy-CIU_tGU7.woff2",
 "./assets/Shrikhand-PjOFgsiX.woff2",
 "./assets/Silkscreen-CSE2nhgM.woff2",
 "./assets/Sora-Ddua5mlx.woff2",
 "./assets/SpaceGrotesk-jp0Nb3IH.woff2",
 "./assets/SpaceMono-Cv3XXt9U.woff2",
 "./assets/SpecialElite-YjDd9tmf.woff2",
 "./assets/Sriracha-BbJfUElK.woff2",
 "./assets/Staatliches-CssKf2bH.woff2",
 "./assets/Syne-DQY6iO5Z.woff2",
 "./assets/Teko-D19WDQ7P.woff2",
 "./assets/TitanOne-DwVbh4mi.woff2",
 "./assets/Ultra-DV69c3Il.woff2",
 "./assets/Unbounded-C-d1iGzK.woff2",
 "./assets/VT323-wDgJuOC9.woff2",
 "./assets/Yellowtail-BfFX3xIh.woff2",
 "./assets/akurat-hear.onnx-2iuTnXzY.gz",
 "./assets/akurat-hear.onnx-C0YOQ3j8.gz",
 "./assets/akurat-write.onnx-Bdg6Wr28.gz",
 "./assets/akurat-write.onnx-CNaOEVYC.gz",
 "./assets/cepat-hear.onnx-B22FEWip.gz",
 "./assets/cepat-hear.onnx-mlTTDRT-.gz",
 "./assets/cepat-write.onnx-DGOlPDJh.gz",
 "./assets/cepat-write.onnx-DJ0C3UOj.gz",
 "./assets/english-hear.onnx-DuUDsK0N.gz",
 "./assets/english-write.onnx-B-x-88KQ.gz",
 "./assets/face-CA6XEJn3.onnx",
 "./assets/index-DV7-G90F.css",
 "./assets/index-lBuYgUSq.js",
 "./assets/mediabunny-aac-encoder-BVHeehP_.js",
 "./assets/ort-wasm-simd-threaded.mjs-ywJb5vdp.gz",
 "./assets/ort-wasm-simd-threaded.wasm-CK5kpvAj.gz",
 "./assets/person-CEsJsIfv.onnx",
 "./assets/speech.json-COHxEgmr.gz",
 "./assets/timing.onnx-Bgjo6cRX.gz",
 "./assets/turbo-hear.onnx-B0hmU1WV.gz",
 "./assets/turbo-write.onnx-CPm7Z5Hh.gz",
 "./assets/vocab.json-D3QFYJPw.gz",
 "./assets/words.txt-Djovf8kJ.gz",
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
      // The version before stays, for a page that is still open with it.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("kinetik-") && k !== VERSION).slice(0, -1).map((k) => caches.delete(k))))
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
  const stored = async () => {
    const wanted = request.mode === "navigate" ? "./index.html" : request;
    return (await (await caches.open(VERSION)).match(wanted, { ignoreSearch: true })) ?? caches.match(wanted, { ignoreSearch: true });
  };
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
