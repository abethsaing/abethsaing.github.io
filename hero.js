// The hero plays one video that holds picture (left) and mask (right). A small shader joins them, so the person can stand in front of the headline.
import { $, calm, clamp, onScroll } from "./motion.js";
import { slots } from "./media.js";
const VS = "attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}";
const FS = "precision mediump float;varying vec2 u;uniform sampler2D t;uniform float r;void main(){vec2 c=vec2(u.x*.5,1.-u.y);vec3 k=texture2D(t,vec2(clamp(c.x,.001,.499),c.y)).rgb;float a=smoothstep(.08,.92,texture2D(t,vec2(clamp(c.x+.5,.501,.999),c.y)).r);a=max(a,step(u.y,r*.8)*step(.04,u.x)*step(u.x,.96));a*=step(.04,u.x)*step(u.x,.96);gl_FragColor=vec4(k*a,a);}";
export function hero() {
  const root = $("#intro"), cv = $("#cut"), still = $("#who img"), btn = $("#hero-play"), name = $("#shot-name"), shots = slots.hero.shots;
  const v = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "auto" });
  let gl, loc, wanted = !calm.matches, seen = true, raf = 0, shot = 0, wipe = 0, ready = false;
  const setShot = (i) => { if (i !== shot) { shot = i; root.dataset.shot = i; name.textContent = shots[i][1]; } };
  const setup = () => {
    gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true }); if (!gl) return false;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    loc = gl.getUniformLocation(pr, "r"); return true;
  };
  const draw = () => {
    if (v.readyState < 2) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.uniform1f(loc, wipe); gl.drawArrays(gl.TRIANGLES, 0, 3);
    setShot(Math.max(0, shots.findLastIndex(([t]) => v.currentTime >= t - 0.02)));
    if (!ready) { ready = true; cv.hidden = false; still.hidden = true; }
  };
  const loop = () => { try { draw(); } catch { return fail(); } raf = requestAnimationFrame(loop); };
  const fail = () => { cancelAnimationFrame(raf); v.pause(); cv.hidden = true; still.hidden = false; setShot(0); btn.hidden = true; };
  const sync = () => {
    btn.textContent = wanted ? "Pause" : "Play"; cancelAnimationFrame(raf);
    if (!(wanted && seen && !document.hidden)) { v.pause(); return; }
    if (!gl && !setup()) return fail();
    if (!v.src) { v.src = `media/${slots.hero.video}.mp4`; v.onerror = fail; }
    v.play().then(() => { cancelAnimationFrame(raf); loop(); }).catch((e) => { if (e.name !== "AbortError") { wanted = false; btn.textContent = "Play"; } });
  };
  btn.onclick = () => { wanted = !wanted; sync(); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(root);
  document.addEventListener("visibilitychange", sync);
  onScroll((h) => { if (calm.matches) return; const r = root.getBoundingClientRect(); if (r.bottom < -50) return; const p = clamp(-r.top / Math.max(1, r.height - h)); root.style.setProperty("--p", p.toFixed(4)); wipe = clamp((p - 0.05) / 0.75) * 1.01; if (gl && v.paused && ready) draw(); });
  sync();
}
