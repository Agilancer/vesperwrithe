// Screen filters over the world (not the HUD, the book or the title: those stay crisp). The world is still painted in
// whole pixels on its small canvas; each frame that canvas goes up to the GPU as a texture and one of these shaders
// draws it onto a canvas laid exactly over it, at twice the world's resolution, which CSS then smooths up to the screen.
// Off by default. ?fx=glow|oil|ink picks one (and remembers it); P steps through them in play.
const KEY = 'vesperwrithe.fx';
export const FX_NAMES = ['off', 'glow', 'oil', 'ink'];

const VERT = `attribute vec2 a; varying vec2 v; void main() { v = a * 0.5 + 0.5; v.y = 1.0 - v.y; gl_Position = vec4(a, 0.0, 1.0); }`;
// p: where this fragment falls in world pixels (texel units); S: the world canvas's size; C: the camera, so grain and
// wobble stay painted on the world instead of sliding over it as he runs; t: seconds.
const HEAD = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D T; uniform vec2 S; uniform vec2 C; uniform float t; varying vec2 v;
vec3 at(vec2 q) { return texture2D(T, q / S).rgb; }   // linear sampling, q in texels
// soft pixels: each texel keeps a flat middle and melts into its neighbours over a band w wide (0 sharp, 0.5 bilinear)
vec3 soft(vec2 q, float w) { vec2 i = floor(q - 0.5), f = q - 0.5 - i; f = smoothstep(0.5 - w, 0.5 + w, f); return at(i + 0.5 + f); }
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
float hash(vec2 q) { q = fract(q * vec2(127.1, 311.7)); q += dot(q, q + 19.19); return fract(q.x * q.y); }
float noise(vec2 q) { vec2 i = floor(q), f = q - i; f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float vignette(float k) { vec2 d = v - 0.5; d.x *= S.x / S.y; return 1.0 - k * smoothstep(0.35, 1.05, length(d)); }
`;

const FRAG = {
  // Candleglow: soft-edged pixels, and every bright thing (flame, spell, eye, moon) blooms into a warm haze.
  glow: HEAD + `
void main() {
  vec2 p = v * S; vec3 c = soft(p, 0.4);
  vec3 b = vec3(0.0), m = vec3(0.0);
  for (int r = 1; r <= 3; r++) {
    float rad = float(r * r) * 1.5 + 0.5, wt = 1.0 / float(r);
    for (int k = 0; k < 8; k++) {
      float a = float(k) * 0.7854 + float(r) * 0.39;
      vec3 s = at(p + vec2(cos(a), sin(a)) * rad);
      m += s * wt;
      b += s * smoothstep(0.5, 0.85, lum(s)) * wt;   // only what is truly bright: flame, spell, moon
    }
  }
  m /= 8.0 * 1.8333; b *= 0.2 * vec3(1.0, 0.8, 0.6);   // the haze runs warm, like light through smoke
  c = clamp(c, 0.0, 1.0);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.35);        // a little more weight in the darks, before the light goes on
  c = 1.0 - (1.0 - c) * (1.0 - m * 0.35);           // mist: everything gives off a little of its own colour
  c = 1.0 - (1.0 - c) * (1.0 - b);                  // and the flames a great deal: screened on, never burnt to white
  gl_FragColor = vec4(c * vignette(0.5), 1.0);
}`,
  // Oil: a Kuwahara filter, so pixel clusters become flat strokes of paint with soft seams, on a canvas weave.
  oil: HEAD + `
void main() {
  vec2 p = v * S;
  vec3 m0 = vec3(0), m1 = vec3(0), m2 = vec3(0), m3 = vec3(0), q0 = vec3(0), q1 = vec3(0), q2 = vec3(0), q3 = vec3(0);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) {
    vec2 o = vec2(float(i), float(j)) * 1.25;
    vec3 a = at(p + vec2(-o.x, -o.y)), b = at(p + vec2(o.x, -o.y)), c = at(p + vec2(-o.x, o.y)), d = at(p + o);
    m0 += a; q0 += a * a; m1 += b; q1 += b * b; m2 += c; q2 += c * c; m3 += d; q3 += d * d;
  }
  m0 /= 9.0; m1 /= 9.0; m2 /= 9.0; m3 /= 9.0;
  float s0 = dot(q0 / 9.0 - m0 * m0, vec3(1)), s1 = dot(q1 / 9.0 - m1 * m1, vec3(1)), s2 = dot(q2 / 9.0 - m2 * m2, vec3(1)), s3 = dot(q3 / 9.0 - m3 * m3, vec3(1));
  vec3 c = m0; float s = s0;
  if (s1 < s) { s = s1; c = m1; } if (s2 < s) { s = s2; c = m2; } if (s3 < s) { c = m3; }
  vec2 w = (p + C) * 2.0;                            // the weave of the canvas, fixed to the world
  float weave = 0.5 + 0.5 * sin(w.x * 1.9 + noise(w * 0.3) * 2.0) * sin(w.y * 1.9 + noise(w.yx * 0.3) * 2.0);
  c *= 0.94 + 0.1 * weave;
  c = mix(vec3(lum(c)), c, 1.12);                    // oils sit a touch richer than the plate
  gl_FragColor = vec4(c * vignette(0.35), 1.0);
}`,
  // Ink: hand-drawn and redrawn. The outlines wobble and boil a few times a second, like a line traced anew on every
  // frame of a cartoon; ink pools dark at every edge, on grainy paper.
  ink: HEAD + `
void main() {
  vec2 p = v * S, w = p + C;
  float f = floor(t * 8.0);                          // the line is redrawn eight times a second
  vec2 j = vec2(noise(w * 0.35 + f * 7.1), noise(w * 0.35 + f * 3.7 + 40.0)) - 0.5;
  vec2 q = p + j * 1.3;
  vec3 c = soft(q, 0.42);
  float e = 0.0, l0 = lum(at(q));
  e += abs(l0 - lum(at(q + vec2(1, 0)))); e += abs(l0 - lum(at(q - vec2(1, 0))));
  e += abs(l0 - lum(at(q + vec2(0, 1)))); e += abs(l0 - lum(at(q - vec2(0, 1))));
  e = smoothstep(0.08, 0.5, e);
  c = mix(c, c * c * 0.6, e * 0.7);                  // pigment gathers at the edge of every shape
  float paper = noise(w * 0.5) * 0.6 + noise(w * 1.7) * 0.4;
  c *= 0.9 + 0.16 * paper;
  c = mix(c, vec3(lum(c)) * vec3(1.04, 0.98, 0.9), 0.18);   // a little of the colour bleeds out, toward sepia
  gl_FragColor = vec4(c * vignette(0.4), 1.0);
}`,
};

export function makePostFx(src) {
  const cv = document.createElement('canvas'); cv.id = 'fx'; cv.setAttribute('aria-hidden', 'true');
  src.after(cv);
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
  const Q = new URLSearchParams(location.search);
  let name = 'off';
  try { name = Q.get('fx') || localStorage.getItem(KEY) || 'off'; } catch { name = Q.get('fx') || 'off'; }
  if (!FX_NAMES.includes(name)) name = 'off';
  if (!gl) { name = 'off'; cv.remove(); return { fit() {}, draw() {}, get name() { return 'off'; } }; }

  const progs = {};
  const shader = (type, s) => { const h = gl.createShader(type); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error('fx shader: ' + gl.getShaderInfoLog(h)); return h; };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  function prog(n) {
    if (progs[n]) return progs[n];
    const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, FRAG[n])); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('fx link: ' + gl.getProgramInfoLog(p));
    return (progs[n] = { p, S: gl.getUniformLocation(p, 'S'), C: gl.getUniformLocation(p, 'C'), t: gl.getUniformLocation(p, 't') });
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, val);

  let k = 2; const size = () => { const on = name !== 'off', w = on ? src.width * k : 1, h = on ? src.height * k : 1; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };   // (off, as it is unless asked for, it holds nothing: docs/MEMORY.md)
  const apply = () => { const on = name !== 'off'; size(); cv.style.display = on ? 'block' : 'none'; src.style.opacity = on ? '0' : ''; };
  const set = (n) => { name = n; try { localStorage.setItem(KEY, n); } catch {} apply(); };
  if (Q.get('fx')) set(name); else apply();
  addEventListener('keydown', (e) => { if (e.code === 'KeyP' && !e.repeat && document.body.classList.contains('playing')) set(FX_NAMES[(FX_NAMES.indexOf(name) + 1) % FX_NAMES.length]); });

  return {
    get name() { return name; },
    // the world canvas has just been sized and placed (main.js fitWorld): lie exactly over it, at up to twice its pixels
    fit(scale) {
      k = Math.max(1, Math.min(2, scale));
      size();
      for (const s of ['left', 'top', 'width', 'height']) cv.style[s] = src.style[s];
    },
    draw(cx, cy) {
      if (name === 'off') return;
      const P = prog(name);
      gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P.p);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      gl.uniform2f(P.S, src.width, src.height); gl.uniform2f(P.C, cx, cy); gl.uniform1f(P.t, performance.now() / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
