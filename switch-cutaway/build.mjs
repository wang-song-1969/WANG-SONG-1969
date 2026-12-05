import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = "C:/Users/57668/.workbuddy/skills/anatomy";
const k = await import(pathToFileURL(ROOT + "/kit/iso-kit.mjs").href);
const { kitScript } = await import(pathToFileURL(ROOT + "/scripts/inline-kit.mjs").href);

const theme = process.argv.includes("--light") ? "light" : "dark";
const WIDTH = 660;
const HEIGHT = 430;

// --- world model (units ~ mm on the bench) -----------------------------------
const BASE = { x: -150, y: -74, w: 300, d: 148, r: 9 };
const BASE_H = 14, FOOT_H = 6;
const HOUSE = { x: -46, y: -38, w: 92, d: 76, r: 4 };
const H_FLOOR = 8, H_TOP = 52;
const SPRING_BOTTOM = 10, SPRING_TOP = 34;
const TRAVEL = 4.2, CLOSE_AT = 3.2, GAP = 2;

const P = k.fitProjection(
  [...k.boxCorners(BASE, -BASE_H - FOOT_H, 0), [0, 0, 66], [-150, 74, 0], [150, -74, 0]],
  WIDTH, HEIGHT, { pad: 26, azimuth: 42, elevation: 30 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

function bench() {
  const out = [`<path class="iso-halo" d="${k.haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(BASE, 20))) {
    out.push(S(k.cylinder(x, y, 7, -BASE_H - FOOT_H, 1.5, P, 24), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.2, -BASE_H - FOOT_H + 1.5, FOOT_H - 1.5, P, 24), { tone: "mid" }));
  }
  out.push(S(k.slabOf(BASE, -BASE_H, BASE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(BASE, 5), 0, P), { tone: "lo" }));

  const screws = k.corners(BASE, 11);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5, tone: "lo" }));

  const ruler = { x: -66, y: BASE.y + BASE.d - 16, w: 206, d: 7, r: 1 };
  out.push(S(k.slabOf(ruler, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(ruler.x + 4, ruler.x + ruler.w - 4, 5, 5, ruler.y + 0.8, 0.6, [2, 3.6], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(D([at([ruler.x + 2, ruler.y + 3.5, 0.6]), at([ruler.x + ruler.w - 2, ruler.y + 3.5, 0.6])], { size: 0.45 }));

  const label = { x: -140, y: BASE.y + BASE.d - 19, w: 46, d: 13, r: 1.5 };
  out.push(S(k.slabOf(label, 0, 1.2, P, 3, 0.4), { tone: "hi" }));
  out.push(k.faceTextSvg(k.topMatrix([label.x + 6, label.y + 8], 1.2, P, "x"), "SW-01", { size: 3.2, tone: "lo" }));
  return out.join("");
}

function housing() {
  const out = [];
  out.push(S(k.slabOf(HOUSE, 0, H_FLOOR, P, 6, 0.8), { tone: "mid" }));
  out.push(S(k.slabOf(k.insetPlan(HOUSE, 4), H_FLOOR, 1, P, 6, 0.4), { tone: "lo" }));

  // back and left walls stay full height; near walls are cut down for the section view
  out.push(S(k.slabOf({ x: -46, y: -38, w: 92, d: 6, r: 1.5 }, H_FLOOR, H_TOP - H_FLOOR, P, 4, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf({ x: -46, y: -32, w: 6, d: 64, r: 1.5 }, H_FLOOR, H_TOP - H_FLOOR, P, 4, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf({ x: 40, y: -32, w: 6, d: 64, r: 1.5 }, H_FLOOR, 32 - H_FLOOR, P, 4, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf({ x: -40, y: 32, w: 80, d: 6, r: 1.5 }, H_FLOOR, 15 - H_FLOOR, P, 4, 0.5), { tone: "mid" }));

  // cut edges: a bright hairline makes the section read as a section, not a broken box
  out.push(L(k.rise([40, -32, 32], 32, 33, P), { tone: "hi", free: true }));
  out.push(L(k.lineOnTop([-40, 32], [40, 32], 15, P), { tone: "hi", free: true }));

  out.push(S(k.slabOf({ x: -46, y: -38, w: 92, d: 5, r: 1 }, 48, 4, P, 3, 0.4), { tone: "hi" }));
  out.push(S(k.slabOf({ x: -46, y: -33, w: 5, d: 64, r: 1 }, 48, 4, P, 3, 0.4), { tone: "hi" }));
  out.push(S(k.slabOf({ x: 40, y: -33, w: 5, d: 13, r: 1 }, 48, 4, P, 3, 0.4), { tone: "hi" }));
  return out.join("");
}

function guides() {
  const out = [];
  for (const x of [-26, 20]) {
    out.push(S(k.slabOf({ x, y: -30, w: 5, d: 5, r: 1 }, H_FLOOR + 1, 36, P, 3, 0.4), { tone: "mid" }));
    out.push(D([at([x + 2.5, -27.5, 44]), at([x + 2.5, -27.5, 12])], { size: 0.45, tone: "lo" }));
  }
  for (const x of [-24, 18]) {
    out.push(S(k.slabOf({ x, y: 26, w: 6, d: 5, r: 1 }, 40, 4, P, 3, 0.4), { tone: "lo" }));
  }
  out.push(S(k.cylinder(0, 0, 9, H_FLOOR + 1, 2, P, 32, 0.5), { tone: "lo" }));
  out.push(L(k.ring(0, 0, 6.5, H_FLOOR + 3, P, 32), { tone: "lo" }));
  return out.join("");
}

function spring() {
  const c = k.coil(SPRING_BOTTOM + 1, SPRING_TOP, [0, 0], 6.5, 6, "z", P, 18);
  const ends = D([at([6.5, 0, SPRING_BOTTOM + 1]), at([6.5, 0, SPRING_TOP])], { size: 0.7, tone: "mid" });
  return `<g data-part="spring">${L(c.back, { tone: "lo", free: true })}${L(c.front, { tone: "mid", free: true })}${ends}</g>`;
}

function stem() {
  const out = [];
  out.push(S(k.slabOf({ x: -17, y: -15, w: 34, d: 30, r: 2 }, 34, 9, P, 5, 0.7), { tone: "hi", crease: "lo" }));
  out.push(L(k.planOutline(k.insetPlan({ x: -17, y: -15, w: 34, d: 30, r: 2 }, 2.5), 43, P), { tone: "faint" }));
  out.push(S(k.cylinder(0, 0, 5, 43, 6, P, 28, 0.4), { tone: "hi" }));
  out.push(L(k.knurl(0, 0, 5, 45, 49, 28, P), { tone: "lo" }));
  out.push(S(k.slabOf({ x: 21, y: -6, w: 5, d: 12, r: 1 }, 20, 19, P, 3, 0.4), { tone: "hi" }));
  out.push(D([at([23.5, 0, 39]), at([23.5, 0, 21])], { size: 0.45, tone: "lo" }));

  // keycap, with its near walls removed for the cutaway
  out.push(S(k.slabOf({ x: -34, y: -30, w: 68, d: 30, r: 5 }, 58, 6, P, 6, 1.2), { tone: "hi", crease: "lo" }));
  out.push(L(k.lineOnTop([-33, 0], [33, 0], 64, P), { tone: "hi", free: true }));
  out.push(D([at([-33, 0, 64]), at([33, 0, 64])], { size: 0.5, tone: "hi" }));
  out.push(S(k.slabOf({ x: -34, y: -30, w: 68, d: 5, r: 1.5 }, 50, 8, P, 3, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf({ x: -34, y: -25, w: 5, d: 53, r: 1.5 }, 50, 8, P, 3, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf({ x: 29, y: -25, w: 5, d: 27, r: 1.5 }, 50, 8, P, 3, 0.5), { tone: "mid" }));
  out.push(L(k.rise([29, 0, 58], 50, 58, P), { tone: "hi", free: true }));
  return out.join("");
}

function contacts() {
  const out = [];
  out.push(S(k.slabOf({ x: 30, y: -8, w: 4, d: 16, r: 1 }, H_FLOOR + 1, 22, P, 3, 0.4), { tone: "hi" }));
  out.push(S(k.slabOf({ x: 16, y: -8, w: 4, d: 16, r: 1 }, H_FLOOR + 1, 18, P, 3, 0.4), { tone: "lo" }));
  out.push(D([at([32, 0, 30]), at([18, 0, 26])], { size: 0.6, tone: "lo" }));
  out.push(`<g data-part="contact">${S(k.slabOf({ x: 24, y: -6, w: 4, d: 12, r: 1 }, H_FLOOR + 1, 20, P, 3, 0.4), { tone: "hi" })}${D([at([28, 0, 28])], { size: 0.9, tone: "lit" })}</g>`);
  out.push(k.faceTextSvg(k.topMatrix([16, 12], H_FLOOR + 1, P, "x"), "C1", { size: 2.4, tone: "lo" }));
  return out.join("");
}

function details() {
  const out = [];
  out.push(S(k.cylinder(-31, -23, 3.2, H_FLOOR + 1, 4, P, 24, 0.3), { tone: "hi" }));
  out.push(L(k.ring(-31, -23, 2, H_FLOOR + 5, P, 20), { tone: "lo" }));
  out.push(D([at([-31, -23, H_FLOOR + 5])], { size: 0.5, tone: "hi" }));
  out.push(S(k.cylinder(43, 20, 3, 32, 7, P, 24, 0.3), { tone: "mid" }));
  out.push(L(k.knurl(43, 20, 3, 35, 39, 22, P), { tone: "lo" }));
  out.push(S(k.slabOf({ x: 38, y: 17, w: 10, d: 6, r: 1 }, 30, 2, P, 3), { tone: "lo" }));
  return out.join("");
}

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "A mechanical key switch with its near housing walls cut away: a keycap on a sliding stem, a coil spring, two guide rails and a pair of metal contacts. Pressing the stem compresses the spring; after 3.2 mm of travel the moving contact reaches the fixed one and the circuit closes.",
  body: [
    bench(),
    housing(),
    guides(),
    contacts(),
    spring(),
    `<g data-part="stem">${stem()}</g>`,
    details(),
  ],
});

const anchor = k.iso([0, 0, SPRING_BOTTOM + 1], P);
const live = `
const P = ${JSON.stringify(P)};
const TRAVEL = ${TRAVEL}, CLOSE_AT = ${CLOSE_AT}, GAP = ${GAP};
const SPRING_BOTTOM = ${SPRING_BOTTOM + 1}, SPRING_TOP = ${SPRING_TOP};
const anchor = ${JSON.stringify(anchor)};
const svg = document.querySelector(".iso-stage svg");
const stage = document.querySelector(".iso-stage");
const stem = svg.querySelector('[data-part="stem"]');
const spring = svg.querySelector('[data-part="spring"]');
const contact = svg.querySelector('[data-part="contact"]');
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
let travel = 0, target = 0, frame = 0, last = 0, clock = 0, touring = true, visible = false, idle = 0;
function draw() {
  stem.setAttribute("transform", translateAlong(P, [0, 0, -travel]));
  const sy = (SPRING_TOP - travel - SPRING_BOTTOM) / (SPRING_TOP - SPRING_BOTTOM);
  spring.setAttribute("transform", "translate(" + anchor[0] + " " + anchor[1] + ") scale(1 " + sy.toFixed(4) + ") translate(" + (-anchor[0]) + " " + (-anchor[1]) + ")");
  const closed = travel >= CLOSE_AT;
  contact.setAttribute("transform", translateAlong(P, [GAP * clamp((travel - CLOSE_AT + 0.4) / 0.4, 0, 1), 0, 0]));
  const text = travel.toFixed(1) + " mm · contacts " + (closed ? "closed" : "open");
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute("aria-valuenow", String(Math.round(travel * 10)));
  stage.setAttribute("aria-valuetext", text);
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  if (touring) { clock += dt; target = (Math.floor(clock / 1.7) % 2) ? TRAVEL : 0; }
  travel = still.matches ? target : travel + (target - travel) * (1 - Math.exp(-dt / 0.12));
  if (Math.abs(target - travel) < 0.005) travel = target;
  draw();
  const settled = !touring && travel === target;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const steer = (next) => { touring = false; target = clamp(next, 0, TRAVEL); clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; clock = 0; run(); }, 3600); run(); };
new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
if (still.matches) touring = false;
stage.addEventListener("pointermove", (event) => {
  const box = svg.getBoundingClientRect();
  steer(clamp(((event.clientX - box.left) / box.width - 0.2) / 0.6, 0, 1) * TRAVEL);
});
stage.addEventListener("pointerleave", () => steer(target));
stage.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === " " || event.key === "Enter") steer(TRAVEL);
  else if (event.key === "ArrowUp" || event.key === "Escape") steer(0);
  else return;
  event.preventDefault();
});
draw();
`;

const body = k.plateHtml({
  fig: "Fig 1",
  title: "Key switch · cutaway",
  hint: "Press to close the contacts",
  readout: `0.0 mm · contacts open`,
  keys: [
    { mark: "lit", label: "Moving contact — closes after 3.2 mm of travel" },
    { mark: "raised", label: "Near housing walls removed to expose the mechanism" },
  ],
  caption:
    "A mechanical key switch, sectioned through the near sides. The stem rides on two guides and compresses the spring; at 3.2 mm the moving contact touches the fixed one and the circuit closes. Release lets the spring lift the stem back to rest.",
  body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="Key switch: arrow keys press and release the stem" aria-valuemin="0" aria-valuemax="42" aria-valuenow="0">${svg}</div>`,
});

const name = theme === "light" ? "switch-cutaway-light.html" : "switch-cutaway.html";
writeFileSync(join(HERE, name), k.pageHtml({ title: "Key switch cutaway", theme, body, script: kitScript() + live }));
console.log("wrote", name);
