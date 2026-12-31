/* What the blocks build for each data-scene, and the colour behind it.
   wide / tall = [x, y, size] on landscape and portrait screens. */
const BLUE = "#1b45ff", YELLOW = "#ffc52e", ORANGE = "#ff5a26", LILAC = "#b7a2ff", PINK = "#ff9ec4", SKY = "#8bdcf8", INK = "#121318", WHITE = "#ffffff";
const hero = (model, x = {}) => ({ model, ground: BLUE, text: "light", wide: [1.95, 0.05, 1.12], tall: [0, 0.98, 0.74], turn: -0.5, ...x });
export const SCENES = {
  "hero-scooter": hero("scooter"),
  "hero-camera": hero("camera", { turn: 0.5 }),
  "hero-watch": hero("watch", { turn: 0.35, wide: [1.95, 0.05, 1.02], tall: [0, 1.0, 0.68] }),
  "hero-crystal": hero("crystal", { turn: 0.2, wide: [1.95, 0, 1.12] }),
  "hero-house": hero("house", { turn: 0.5, wide: [1.95, 0, 1.12] }),
  name: { model: "words", ground: ORANGE, text: "dark", wide: [0, 0.42, 1.55], tall: [0, 1.15, 0.66], turn: -0.22, sway: 0.16, ink: ["#ffffff", "#ffe27a", "#17181c"] },
  laptop: { model: "laptop", ground: YELLOW, text: "dark", wide: [1.85, 0.05, 1.1], tall: [0, 0.95, 0.76], turn: -0.42, sway: 0.12 },
  bag: { model: "bag", ground: PINK, text: "dark", wide: [-2.15, 0.05, 1.0], tall: [0, 0.98, 0.76], turn: 0.42 },
  phone: { model: "phone", ground: LILAC, text: "dark", wide: [1.9, 0.05, 1.06], tall: [0, 0.98, 0.74], turn: -0.42, sway: 0.14 },
  robot: { model: "robot", ground: SKY, text: "dark", wide: [-2.05, 0.1, 1.0], tall: [0, 1.0, 0.7], turn: 0.4 },
  megaphone: { model: "megaphone", ground: WHITE, text: "dark", wide: [1.75, 0.05, 1.1], tall: [0, 0.98, 0.7], turn: -0.5 },
  work: { model: "cloud", tower: true, ground: INK, text: "light", wide: [0, 0, 1], tall: [0, 0, 0.8], turn: 0, sway: 0 },
  shop: { model: "shop", build: true, ground: YELLOW, text: "dark", wide: [1.85, 0.05, 1.14], tall: [0, 1.0, 0.74], turn: -0.5, sway: 0.12 },
  mark: { model: "mark", ground: BLUE, text: "light", wide: [1.95, 0.05, 1.05], tall: [0, 1.0, 0.68], turn: -0.5, sway: 0.4 },
  bubble: { model: "bubble", ground: BLUE, text: "light", wide: [-1.3, -1.3, 0.44], tall: [0.1, 1.62, 0.42], turn: 0.4 },
  "laptop-page": { model: "laptop", ground: YELLOW, text: "dark", wide: [1.95, 0.05, 1.05], tall: [0, 0.95, 0.74], turn: -0.42, sway: 0.12 },
  "robot-page": { model: "robot", ground: SKY, text: "dark", wide: [1.95, 0.05, 1.0], tall: [0, 1.0, 0.7], turn: -0.4 },
  none: { ground: WHITE, text: "dark" },
  "pic-row": { ground: "#1341fd", text: "light" },
  "pic-studio": { ground: "#1844fc", text: "light" },
  "pic-launch": { ground: "#133dfe", text: "light" },
  "pic-spiral": { ground: "#0c0f18", text: "light" },
  "pic-app": { ground: "#b59dfd", text: "dark" },
  "pic-software": { ground: "#7cdafb", text: "dark" },
  "none-ink": { ground: INK, text: "light" },
};
/* The section in the middle of the screen sets the page colour. Works with or without WebGL. */
export function sceneAt() {
  const mid = innerHeight * 0.55;
  let el = null;
  for (const e of document.querySelectorAll("[data-scene]")) {
    const r = e.getBoundingClientRect();
    if (r.top <= mid && r.bottom > mid) el = e;
  }
  return el;
}
export function watchGround() {
  let was = "";
  const set = () => {
    const name = sceneAt()?.dataset.scene;
    if (!name || name === was) return;
    was = name;
    const s = SCENES[name] || SCENES.none, h = document.documentElement;
    h.style.setProperty("--ground", s.ground);
    h.dataset.ink = s.text;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", s.ground);
  };
  set();
  addEventListener("scroll", set, { passive: true });
  addEventListener("resize", set);
  return () => { removeEventListener("scroll", set); removeEventListener("resize", set); };
}
