/* The live 3D layer. One set of blocks is drawn on a fixed canvas behind the
   page and rebuilds itself into whatever the section on screen asks for with
   data-scene="...". Block models come from /blocks/*.json (tools/blocks). */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SCENES, sceneAt } from "./scenes";

const LOOSE = 44; // blocks that always drift around the model
const V = THREE.MathUtils;

/* ---------- models ---------- */
function decode(json, count) {
  const raw = Uint8Array.from(atob(json.data), (c) => c.charCodeAt(0));
  const pal = json.palette.map((h) => new THREE.Color(h));
  const out = {};
  for (const [name, s] of Object.entries(json.shapes)) {
    const pos = new Float32Array(count * 4);
    const col = new Uint8Array(count * 4);
    const n = Math.min(s.n, count);
    const at = (k, i) => (raw[s.off + k * s.n + i] << 24) >> 24;
    for (let i = 0; i < n; i++) {
      pos[i * 4] = at(0, i) * s.step;
      pos[i * 4 + 1] = at(1, i) * s.step;
      pos[i * 4 + 2] = at(2, i) * s.step;
      pos[i * 4 + 3] = s.step;
      paint(col, i, pal[raw[s.off + 3 * s.n + i]], raw[s.off + 4 * s.n + i], i);
    }
    hide(pos, col, n, count);
    out[name] = { pos, col, floor: s.floor - s.step / 2, pal };
  }
  return out;
}
const tmp = new THREE.Color();
function paint(col, i, c, ao, seed) {
  const v = 0.965 + ((seed * 7919) % 100) / 1400;
  tmp.copy(c);
  col[i * 4] = Math.min(255, tmp.r * 255 * v);
  col[i * 4 + 1] = Math.min(255, tmp.g * 255 * v);
  col[i * 4 + 2] = Math.min(255, tmp.b * 255 * v);
  col[i * 4 + 3] = ao;
}
/* Blocks a model does not need wait, at size zero, inside another block. */
function hide(pos, col, n, count) {
  for (let i = n; i < count; i++) {
    const j = n ? (i * 31) % n : 0;
    for (let k = 0; k < 3; k++) pos[i * 4 + k] = pos[j * 4 + k] || 0;
    for (let k = 0; k < 4; k++) col[i * 4 + k] = col[j * 4 + k];
    pos[i * 4 + 3] = 0;
  }
}
/* Any words, as a block sign. */
export function textModel(words, count, colors) {
  const lines = words.length > 9 && words.includes(" ") ? wrap(words) : [words];
  const cv = document.createElement("canvas");
  const c = cv.getContext("2d", { willReadFrequently: true });
  const font = "900 100px 'Anybody Variable', Arial Black, sans-serif";
  c.font = font;
  const w = Math.max(...lines.map((l) => c.measureText(l).width), 60) + 20;
  const h = lines.length * 92 + 16;
  let best = null;
  for (let cell = 2.4; cell < 14; cell += 0.5) {
    const gw = Math.ceil(w / cell);
    const gh = Math.ceil(h / cell);
    cv.width = gw;
    cv.height = gh;
    c.setTransform(1 / cell, 0, 0, 1 / cell, 0, 0);
    c.font = font;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    lines.forEach((l, i) => c.fillText(l, w / 2, 84 + i * 92));
    const px = c.getImageData(0, 0, gw, gh).data;
    const on = (x, y) => x >= 0 && y >= 0 && x < gw && y < gh && px[(y * gw + x) * 4 + 3] > 120;
    const depth = Math.max(3, Math.round(20 / cell));
    const pts = [];
    for (let y = 0; y < gh; y++)
      for (let x = 0; x < gw; x++) {
        if (!on(x, y)) continue;
        const edge = !on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1);
        for (let z = 0; z < depth; z++)
          if (edge || z === 0 || z === depth - 1) pts.push([x, y, z, edge]);
      }
    if (pts.length <= count) {
      best = { pts, gw, gh, depth, cell };
      break;
    }
  }
  const pos = new Float32Array(count * 4);
  const col = new Uint8Array(count * 4);
  if (!best || !best.pts.length) {
    hide(pos, col, 0, count);
    return { pos, col, floor: -1 };
  }
  const { pts, gw, gh, depth } = best;
  const s = Math.min(4.7 / gw, 1.5 / gh);
  const pal = colors.map((x) => new THREE.Color(x));
  // spread consecutive ids over the word, so it does not build left to right
  const step = 7919 % pts.length || 1;
  pts.forEach((_, i) => {
    const [x, y, z, edge] = pts[(i * step) % pts.length] || pts[i];
    pos[i * 4] = (x - gw / 2) * s;
    pos[i * 4 + 1] = (gh / 2 - y) * s;
    pos[i * 4 + 2] = (z - depth / 2) * s;
    pos[i * 4 + 3] = s;
    const front = z === depth - 1;
    const line = Math.min(lines.length - 1, Math.floor((y * best.cell) / 92));
    paint(col, i, pal[front ? line % 2 : 2], edge && !front ? 215 : 250, i);
  });
  hide(pos, col, pts.length, count);
  return { pos, col, floor: (-gh / 2) * s };
}
function wrap(t) {
  const words = t.split(/\s+/);
  const lines = [""];
  const max = Math.max(8, Math.ceil(t.length / 3));
  words.forEach((w) => {
    const l = lines[lines.length - 1];
    if (l && (l + " " + w).length > max && lines.length < 3) lines.push(w);
    else lines[lines.length - 1] = l ? `${l} ${w}` : w;
  });
  return lines;
}
function cloud(count, pal) {
  const pos = new Float32Array(count * 4);
  const col = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    const keep = i % 60 === 0;
    const a = Math.PI + ((i * 2.399) % Math.PI);
    const r = 9 + ((i * 131) % 100) / 14;
    pos[i * 4] = Math.cos(a) * r;
    pos[i * 4 + 1] = (((i * 97) % 1000) / 1000 - 0.5) * 11;
    pos[i * 4 + 2] = Math.sin(a) * r;
    pos[i * 4 + 3] = keep ? 0.035 + ((i * 17) % 10) / 160 : 0;
    paint(col, i, pal[[0, 2, 3, 4, 5, 7][(i / 60) % 6 | 0]], 255, i);
  }
  return { pos, col, floor: -30 };
}

/* ---------- one rounded block, 44 triangles ---------- */
function blockGeometry(bevel = 0.13) {
  const p = [], n = [], idx = [], ids = {};
  const h = 0.5, i = h - bevel;
  const S = [-1, 1];
  for (let a = 0; a < 3; a++)
    for (const s of S)
      for (const u of S)
        for (const v of S) {
          const q = [0, 0, 0], m = [0, 0, 0];
          q[a] = s * h; q[(a + 1) % 3] = u * i; q[(a + 2) % 3] = v * i;
          m[a] = s;
          const key = [0, 0, 0];
          key[a] = s; key[(a + 1) % 3] = u; key[(a + 2) % 3] = v;
          ids[a + ":" + key.join()] = p.length / 3;
          p.push(...q); n.push(...m);
        }
  const id = (a, k) => ids[a + ":" + k.join()];
  const tri = (a, b, c) => {
    const g = (k) => new THREE.Vector3(p[k * 3], p[k * 3 + 1], p[k * 3 + 2]);
    const A = g(a), B = g(b), C = g(c);
    const f = B.clone().sub(A).cross(C.clone().sub(A));
    idx.push(...(f.dot(A.add(B).add(C)) > 0 ? [a, b, c] : [a, c, b]));
  };
  const quad = (a, b, c, d) => (tri(a, b, c), tri(b, d, c));
  for (let a = 0; a < 3; a++)
    for (const s of S) {
      const k = (u, v) => { const r = [0, 0, 0]; r[a] = s; r[(a + 1) % 3] = u; r[(a + 2) % 3] = v; return id(a, r); };
      quad(k(-1, -1), k(1, -1), k(-1, 1), k(1, 1));
    }
  for (let a = 0; a < 3; a++)
    for (const u of S)
      for (const v of S) {
        const b = (a + 1) % 3, c = (a + 2) % 3;
        const k = (w) => { const r = [0, 0, 0]; r[a] = w; r[b] = u; r[c] = v; return r; };
        quad(id(b, k(-1)), id(b, k(1)), id(c, k(-1)), id(c, k(1)));
      }
  for (const x of S) for (const y of S) for (const z of S) tri(id(0, [x, y, z]), id(1, [x, y, z]), id(2, [x, y, z]));
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
  g.setIndex(idx);
  return g;
}
const MOVE = /* glsl */ `
attribute vec4 aA; attribute vec4 aB; attribute vec4 cA; attribute vec4 cB; attribute vec4 aR;
uniform float uT, uTime, uBuild, uFloor, uTall, uPush; uniform vec3 uRo, uRd;
varying vec4 vC;
mat3 rot(vec3 a, float t){ float s=sin(t),c=cos(t),o=1.-c; return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.x*a.z-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.x*a.z+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c); }
void place(out vec3 P, out float S, out mat3 R){
  float t = clamp(uT*1.75 - aR.w*.75, 0., 1.); float e = t*t*t*(t*(t*6.-15.)+10.); float m = sin(3.14159*e);
  P = mix(aA.xyz, aB.xyz, e); S = mix(aA.w, aB.w, e); vC = mix(cA, cB, e);
  vec3 d = aR.xyz; P += (d*vec3(1.5,1.1,1.5) + vec3(-P.z, .35, P.x)*.55) * m; S = mix(S, max(S,.045), m*.8);
  vec3 ax = normalize(d + vec3(.001,.002,.003)); float an = m*3.; 
  float L = step(aR.w, -.5); // loose blocks
  if (L > .5) { float q = uTime*.35 + d.x*20.; P += vec3(sin(q), cos(q*.8), sin(q*1.3))*.16; an += uTime*.4 + d.y*9.; }
  else {
    float y = clamp((P.y - uFloor)/uTall, 0., 1.); float k = smoothstep(0., .16, uBuild*1.2 - y - aR.x*.04); float up = 1.-k;
    P.y += up*up*3.2; P.xz *= 1. + up*.5; S *= smoothstep(0., .25, k); an += up*4.;
  }
  vec3 w = P - uRo; vec3 near = uRo + uRd*dot(w, uRd); vec3 off = P - near; float ds = length(off);
  float push = uPush*(1.-smoothstep(0., .62, ds)); push *= push; P += (normalize(off+.0001) + d*.6)*push*.62; an += push*2.6;
  R = rot(ax, an);
}`;

// each project holds still for a moment before the next one turns in
const dwell = (p) => Math.floor(p) + V.smootherstep(p % 1, 0.2, 0.8);
const ease = (t) => 1 - Math.pow(1 - t, 3);

export async function createWorld(canvas, { onReady, onCard, onFront, projects }) {
  const small = Math.min(innerWidth, innerHeight) < 560 || (navigator.hardwareConcurrency || 8) < 4;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const base = import.meta.env.BASE_URL;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return null; // no WebGL: the page reads fine without it
  }
  const json = await (await fetch(`${base}blocks/${small ? "blocks-s" : "blocks"}.json`)).json();
  const N = Math.max(...Object.values(json.shapes).map((s) => s.n));
  const TOTAL = N + LOOSE;
  const models = decode(json, N);
  const pal = json.palette.map((h) => new THREE.Color(h));
  models.cloud = cloud(N, pal);

  let dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 1.6);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.62;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 80);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7f78, 0.75));
  const key = new THREE.DirectionalLight(0xfff4e6, 2.5);
  key.position.set(3.4, 6.4, 5.2);
  key.castShadow = true;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 18 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  const stage = new THREE.Group(); // where the model stands on screen
  stage.add(key, key.target);
  scene.add(stage);
  const turn = new THREE.Group();
  stage.add(turn);

  /* blocks */
  const geo = blockGeometry();
  geo.instanceCount = TOTAL;
  const f = (n, T = Float32Array) => new T(TOTAL * n);
  const buf = { aA: f(4), aB: f(4), cA: f(4, Uint8Array), cB: f(4, Uint8Array), aR: f(4) };
  const attr = {};
  for (const k in buf) {
    attr[k] = new THREE.InstancedBufferAttribute(buf[k], 4, k[0] === "c");
    if (k !== "aR") attr[k].setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute(k, attr[k]);
  }
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < TOTAL; i++) {
    for (let k = 0; k < 3; k++) buf.aR[i * 4 + k] = rnd() * 2 - 1;
    buf.aR[i * 4 + 3] = i < N ? rnd() : -1;
  }
  const looseCol = [0, 2, 3, 4, 5, 8];
  for (let i = N; i < TOTAL; i++) {
    const a = Math.PI + rnd() * 3.1416, r = 1.7 + rnd() * 1.5;
    const p = [Math.cos(a) * r, rnd() * 4.2 - 1.4, Math.sin(a) * r - 0.3, 0.04 + rnd() * rnd() * 0.13];
    for (const k of ["aA", "aB"]) buf[k].set(p, i * 4);
    for (const k of ["cA", "cB"]) paint(buf[k], i, pal[looseCol[i % 6]], 255, i);
  }
  const u = {
    uT: { value: 0 }, uTime: { value: 0 }, uBuild: { value: 1 }, uFloor: { value: -1.5 }, uTall: { value: 3.2 },
    uPush: { value: 0 }, uRo: { value: new THREE.Vector3() }, uRd: { value: new THREE.Vector3(0, 0, -1) },
  };
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.34, metalness: 0 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>\n${MOVE}`)
      .replace("#include <beginnormal_vertex>", "vec3 bP; float bS; mat3 bR; place(bP,bS,bR); vec3 objectNormal = bR*normal;")
      .replace("#include <begin_vertex>", "vec3 transformed = bP + bR*(position*bS);");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec4 vC;")
      .replace("#include <color_fragment>", "diffuseColor.rgb *= vC.rgb*mix(.42,1.,vC.a);")
      .replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse *= vC.a; reflectedLight.indirectSpecular *= vC.a*vC.a;");
  };
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>\n${MOVE}`)
      .replace("#include <begin_vertex>", "vec3 bP; float bS; mat3 bR; place(bP,bS,bR); vec3 transformed = bP + bR*(position*bS);");
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.customDepthMaterial = depth;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  turn.add(mesh);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.26 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  stage.add(ground);

  /* device screens and the work tower */
  const loader = new THREE.TextureLoader();
  const cache = {};
  const tex = (url) =>
    (cache[url] ||= new Promise((ok) =>
      loader.load(base + url.replace(/^\//, ""), (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        ok(t);
      }, undefined, () => ok(null)),
    ));
  const roundMat = (ratio, r) =>
    new THREE.ShaderMaterial({
      transparent: true,
      uniforms: { a: { value: null }, b: { value: null }, m: { value: 1 }, o: { value: 0 }, dim: { value: 1 }, ra: { value: new THREE.Vector2(ratio, r) } },
      vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `uniform sampler2D a,b; uniform float m,o,dim; uniform vec2 ra; varying vec2 v;
        void main(){ vec2 q=abs(v-.5)*vec2(ra.x,1.)-(vec2(ra.x,1.)*.5-ra.y); float d=length(max(q,0.))-ra.y; float al=1.-smoothstep(-.004,.002,d);
        float e=smoothstep(0.,1.,clamp(m*1.4-v.x*.4,0.,1.)); vec4 c=mix(texture2D(a,v-vec2(0.,(e)*.06)),texture2D(b,v+vec2(0.,(1.-e)*.06)),e);
        gl_FragColor=vec4(c.rgb*dim,al*o);
#include <colorspace_fragment>
}`,
    });
  const screens = {};
  const addScreen = (name, w, h, r, place, list) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), roundMat(w / h, r));
    place(m);
    m.visible = false;
    turn.add(m);
    screens[name] = { mesh: m, list, i: 0, at: 0, ready: false };
  };
  addScreen("laptop", 3.56, 2.225, 0.02, (m) => {
    m.rotation.x = -0.2;
    m.position.set(0, 0.37, -1.05).add(new THREE.Vector3(0, 0, 0.09 + json.shapes.laptop.step).applyEuler(m.rotation));
  }, ["saffra", "pcstudio", "kala", "interior", "spc"].map((n) => `/shots/${n}.webp`));
  addScreen("phone", 1.56, 3.22, 0.045, (m) => m.position.set(0, 0, 0.19 + json.shapes.phone.step), ["interior", "vspace", "pcstudio", "srilakshmi"].map((n) => `/shots/m-${n}.webp`));

  const tower = new THREE.Group();
  scene.add(tower);
  const cards = [];
  const CW = 3.3, CH = CW * 0.625, STEP = 0.92, RISE = 0.78, RAD = 3.5;
  function buildTower() {
    const back = new THREE.MeshStandardMaterial({ color: 0x23252d, roughness: 0.5 });
    const shape = new THREE.Shape();
    const w = CW / 2 + 0.05, h = CH / 2 + 0.05, r = 0.12;
    shape.moveTo(-w + r, -h).lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r).lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h)
      .lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r).lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h);
    const slab = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: false, curveSegments: 6 });
    slab.translate(0, 0, -0.08);
    const plane = new THREE.PlaneGeometry(CW, CH);
    projects.forEach((p, i) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(plane, roundMat(CW / CH, 0.045));
      m.userData.i = i;
      m.material.uniforms.m.value = 1;
      g.add(new THREE.Mesh(slab, back), m);
      const a = i * STEP;
      g.position.set(Math.sin(a) * RAD, -i * RISE, Math.cos(a) * RAD);
      g.rotation.y = a;
      tower.add(g);
      cards.push({ g, m, asked: false });
    });
    renderer.compile(scene, camera);
  }
  async function loadCard(i) {
    const c = cards[i];
    if (!c || c.asked) return;
    c.asked = true;
    const t = await tex(`/shots/${projects[i].id}${small ? "-s" : ""}.webp`);
    if (t) {
      c.m.material.uniforms.a.value = c.m.material.uniforms.b.value = t;
      c.on = true;
    }
  }

  /* ---------- moving between scenes ---------- */
  let sc = null, scEl = null, tT = 1, dur = 1.7, model = "", spin = 0, spinV = 0, drag = null, last = 0, dead = false, words = "YOUR NAME";
  const cur = { x: 0, y: 0, s: 1, ry: 0, rx: 0, floor: -1.5, show: 0, tower: 0, prog: 0 };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, power: 0, on: false };
  function setModel(m, name) {
    if (model === name) return;
    // freeze where each block is right now, then aim it at the new model
    const { aA, aB, cA, cB, aR } = buf;
    for (let i = 0; i < N; i++) {
      const t = V.clamp(tT * 1.75 - aR[i * 4 + 3] * 0.75, 0, 1), e = t * t * t * (t * (t * 6 - 15) + 10);
      for (let k = 0; k < 4; k++) {
        const j = i * 4 + k;
        aA[j] += (aB[j] - aA[j]) * e;
        cA[j] += (cB[j] - cA[j]) * e;
      }
    }
    aB.set(m.pos);
    cB.set(m.col);
    for (const k of ["aA", "aB", "cA", "cB"]) attr[k].needsUpdate = true;
    model = name;
    cur.floorTo = m.floor;
    tT = still ? 1 : 0;
  }
  const sign = () => textModel(words.toUpperCase(), N, SCENES.name.ink);
  function pick() {
    const el = sceneAt();
    if (!el) return;
    const name = el.dataset.scene;
    if (el !== scEl || name !== scEl.sceneName) {
      scEl = el;
      el.sceneName = name;
      sc = SCENES[name] || SCENES.none;
      if (sc.model) setModel(sc.model === "words" ? sign() : models[sc.model], sc.model === "words" ? "words:" + words : sc.model);
    }
    const r = el.getBoundingClientRect();
    cur.prog = V.clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
  }
  function size() {
    const w = innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ray = new THREE.Raycaster(), inv = new THREE.Matrix4(), v2 = new THREE.Vector2();
  let front = -1, slow = 0, tier = 0, frames = 0, revealed = false;
  function frame(now) {
    if (dead) return;
    const dt = Math.min(0.4, (now - last) / 1000 || 0.016);
    last = now;
    pick();
    if (!sc) return;
    const wide = camera.aspect > 0.95;
    const lay = (wide ? sc.wide : sc.tall) || (wide ? [1.5, 0, 1] : [0, 0.85, 0.62]);
    const show = sc.model || sc.tower ? 1 : 0;
    const k = still ? 1 : 1 - Math.exp(-dt * 4.2);
    cur.show += (show - cur.show) * (still ? 1 : 1 - Math.exp(-dt * 6));
    canvas.style.opacity = cur.show < 0.01 ? 0 : cur.show.toFixed(3);
    if (cur.show < 0.01 && !show) return;
    const dist = wide ? 11.5 : 12.5;
    const vh = 2 * dist * Math.tan(V.degToRad(13)), vw = vh * camera.aspect;
    const ux = wide ? Math.min(1, vw / 9.2) : Math.min(1.15, vw / 3.6);
    cur.x += (lay[0] * ux - cur.x) * k;
    cur.y += (lay[1] - cur.y) * k;
    cur.s += (lay[2] * ux - cur.s) * k;
    cur.floor += ((cur.floorTo ?? -1.5) - cur.floor) * k;
    cur.tower += ((sc.tower ? 1 : 0) - cur.tower) * (still ? 1 : 1 - Math.exp(-dt * 3.4));
    tT = Math.min(1, tT + dt / dur);
    u.uT.value = tT;
    u.uTime.value = still ? 0 : now / 1000;
    u.uFloor.value = cur.floorTo ?? -1.5;
    const build = sc.build ? 0.12 + 0.88 * V.clamp(cur.prog * 1.12, 0, 1) : 1;
    u.uBuild.value += (build - u.uBuild.value) * k;
    ptr.x += (ptr.tx - ptr.x) * k; ptr.y += (ptr.ty - ptr.y) * k;
    if (!drag) { spin += spinV * dt; spinV *= Math.exp(-dt * 2.4); spin += (Math.round(spin / 6.283) * 6.283 - spin) * (1 - Math.exp(-dt * 0.7)); }
    const sway = still ? 0 : Math.sin(now / 2600) * (sc.sway ?? 0.22);
    cur.ry += ((sc.turn ?? -0.45) - cur.ry) * k;
    turn.rotation.set(0.05 - ptr.y * 0.1, cur.ry + sway + spin + ptr.x * 0.28, 0);
    stage.position.set(cur.x, cur.y + (still ? 0 : Math.sin(now / 1900) * 0.02), 0);
    stage.scale.setScalar(cur.s);
    ground.position.y = cur.floor - 0.01;
    ground.visible = !sc.tower;
    camera.position.set(ptr.x * 0.35, 1.15 + ptr.y * 0.2, dist);
    camera.lookAt(0, 0.05, 0);
    stage.updateMatrixWorld(true);
    camera.updateMatrixWorld();

    // blocks step aside for the pointer
    ptr.power += ((ptr.on && !drag && !sc.tower ? 1 : 0) - ptr.power) * k;
    u.uPush.value = still ? 0 : ptr.power;
    ray.setFromCamera(v2.set(ptr.tx, ptr.ty), camera);
    inv.copy(mesh.matrixWorld).invert();
    u.uRo.value.copy(ray.ray.origin).applyMatrix4(inv);
    u.uRd.value.copy(ray.ray.direction).transformDirection(inv);

    // device screens
    for (const [name, s] of Object.entries(screens)) {
      const on = model === name && tT > 0.86;
      const um = s.mesh.material.uniforms;
      if (model === name && !s.asked) {
        s.asked = true;
        Promise.all([tex(s.list[0]), tex(s.list[1])]).then(([a]) => { um.a.value = um.b.value = a; s.ready = !!a; });
      }
      um.o.value += ((on && s.ready ? 1 : 0) - um.o.value) * (on ? Math.min(1, k * 1.4) : Math.min(1, dt * 14));
      s.mesh.visible = um.o.value > 0.01;
      if (on && s.ready) {
        s.at += dt;
        if (um.m.value < 1) um.m.value = Math.min(1, um.m.value + dt / 0.8);
        else if (s.at > 3.1 && !still) {
          s.at = 0;
          s.i = (s.i + 1) % s.list.length;
          tex(s.list[s.i]).then((t) => { if (!t) return; um.a.value = um.b.value; um.b.value = t; um.m.value = 0; });
          tex(s.list[(s.i + 1) % s.list.length]);
        }
      }
    }

    // work tower
    tower.visible = cur.tower > 0.01;
    if (sc.tower && !cards.length) buildTower();
    if (tower.visible && cards.length) {
      if (sc.tower) cur.tp = (cur.tp ?? 0) + (dwell(cur.prog * (projects.length - 1)) - (cur.tp ?? 0)) * (still ? 1 : 1 - Math.exp(-dt * 7));
      const p = cur.tp, s = (wide ? 1 : 0.6) * Math.min(1, wide ? vw / 7.6 : vw / 2.72);
      tower.scale.setScalar(s * (0.75 + 0.25 * ease(cur.tower)));
      tower.rotation.set(0, -p * STEP + ptr.x * 0.08, 0);
      tower.position.set((wide ? 1.35 : 0) * s, p * RISE * tower.scale.x + (wide ? 0.12 : 0.75) + (1 - ease(cur.tower)) * -3, -RAD * s + (wide ? 0.7 : 1.4));
      const f0 = Math.round(p);
      cards.forEach((c, i) => {
        const d = Math.abs(i - p);
        c.g.visible = d < 6.5;
        if (d < 5) loadCard(i);
        const um = c.m.material.uniforms;
        um.o.value += ((c.on ? 1 : 0) - um.o.value) * k;
        um.dim.value = V.lerp(1, 0.34, V.smoothstep(d, 0.35, 2.4));
        c.g.scale.setScalar(1 + 0.1 * (1 - V.smoothstep(d, 0, 0.9)));
      });
      if (f0 !== front) onFront?.((front = f0));
    }
    renderer.render(scene, camera);
    if (!revealed) { revealed = true; onReady?.(); }
    // on slow machines first lower the resolution, then drop the shadows
    if (++frames > 20 && tier < 2) {
      slow = Math.max(0, slow + (dt > 0.03 ? 1 : -0.5));
      if (slow > 60) {
        slow = 0;
        if (tier++ === 0 && dpr > 1) { dpr = 1; renderer.setPixelRatio(dpr); size(); }
        else { tier = 2; key.castShadow = false; }
      }
    }
  }
  size();
  scEl = null;
  renderer.setAnimationLoop(frame);

  /* ---------- input ---------- */
  const free = (e) => !e.target.closest?.("a,button,input,textarea,select,label,dialog,.solid");
  const hit = (e) => {
    v2.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
    ray.setFromCamera(v2, camera);
    const h = ray.intersectObjects(cards.filter((c) => c.g.visible).map((c) => c.m))[0];
    return h ? h.object.userData.i : -1;
  };
  const on = [
    [window, "resize", size],
    [window, "pointermove", (e) => {
      ptr.tx = (e.clientX / innerWidth) * 2 - 1;
      ptr.ty = 1 - (e.clientY / innerHeight) * 2;
      ptr.on = e.pointerType !== "touch" && free(e);
      if (drag) { const dx = e.clientX - drag.x; drag.moved += Math.abs(dx); spin += dx * 0.008; spinV = dx * 0.25; drag.x = e.clientX; }
      else if (sc?.tower) document.body.style.cursor = free(e) && hit(e) >= 0 ? "pointer" : "";
      else if (document.body.style.cursor) document.body.style.cursor = "";
    }],
    [window, "pointerdown", (e) => { if (e.button === 0 && e.pointerType !== "touch" && free(e) && sc && (sc.model || sc.tower)) drag = { x: e.clientX, moved: 0 }; }],
    [window, "pointerup", (e) => {
      if (drag && drag.moved < 5 && sc?.tower) { const i = hit(e); if (i >= 0) onCard?.(i, i === front); }
      drag = null;
    }],
    [window, "pointercancel", () => (drag = null)],
    [document.documentElement, "pointerleave", () => (ptr.on = false)],
  ];
  on.forEach(([t, k, h]) => t.addEventListener(k, h, { passive: true }));
  return {
    words(t) {
      words = (t || "").trim() || "YOUR NAME";
      if (sc?.model === "words") setModel(sign(), "words:" + words);
    },
    destroy() {
      dead = true;
      renderer.setAnimationLoop(null);
      on.forEach(([t, k, h]) => t.removeEventListener(k, h));
      document.body.style.cursor = "";
      renderer.dispose();
    },
  };
}
