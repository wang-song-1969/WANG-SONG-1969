# Anatomy 技能源码合集

生成时间：2026-11-29T03:35:30.487Z
来源：https://github.com/wheresryan22/anatomy （MIT）
说明：以下为已安装技能的 SKILL.md 全文，以及 examples 目录下全部源码文件（不含二进制 PDF、PNG、已生成的 HTML）。

## 目录

1. [SKILL.md](#skillmd)
2. [examples 文件索引](#examples-文件索引)
3. [examples 源码全文](#examples-源码全文)

## SKILL.md

```markdown
---
name: anatomy
description: Build crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical object (a test rig, a dial gauge, a cabinet of drawers, a plotter, a lock), with many small precise solid parts, four-tone shading, correct painter's order, a framed card with title, hint and live readout, and calm eased motion. Use this whenever someone wants an isometric illustration, an explanatory diagram or figure for docs, a blog post, a landing page or an article, a "Linear-style" or "premium" technical drawing, an interactive explainer, or an SVG that shows how a system, algorithm or component works, even if they never say "isometric". Works framework-free (TypeScript/JS that writes SVG and HTML) and in React/Next.js, and can add realistic WebGL shaders (fire, exhaust, water, caustics, lamp light) that live inside the drawing in the same isometric perspective. Also prints a figure as an A4 PDF (poster, drawing or handout) and publishes it to the Anatomy community gallery when asked.
license: MIT
compatibility: Written for Claude Code; also runs in Antigravity, OpenCode, Codex and MiniMax Code. Needs Node.js 20.10+, and Chrome or Chromium for the checks.
metadata:
  opencode/slash: "true"
---

# Anatomy

This skill makes figures like a small instrument on a bench: a heavy base on feet, rails with tick rulers, a carriage on bushings, knurled knobs, coil springs, a dial gauge whose needle moves, screws as tiny dots. The reader understands the idea because they recognise the machine. Every number the figure shows comes from the same model that moves its parts.

Eight complete examples ship with the skill. Open the closest one before you start. Each framework-free example is built with `node examples/<name>/build.mjs`, which writes a standalone HTML page next to the script; add `--light` for the light theme.

- `examples/dial-indicator/` is the smallest: a dial gauge on a stand, about 300 lines in all.
- `examples/desk-computer/` is framework-free SVG: a desk computer with a keyboard you can type on. The typed line appears on a CRT screen drawn in the plane of the case front, and the picture collapses to a line and a dot when you switch it off. It has about 85 solids and 850 paths.
- `examples/arcade-cabinet/` is an upright arcade cabinet with its side panel off, a Hero of about 240 solids and 15 cables. A quarter flies into the slot, rolls down the coin chute at the speed a rolling disc reaches on a 30° slope, trips the coin-switch wire and drops into the cash box; the switch's pulse runs chunk by chunk along its cable to the board, and the CRT warms up, self-tests and runs an attract mode drawn in the plane of the tilted monitor. The stick tilts and closes a microswitch under the panel. It shows how to place a camera so a cutaway's mechanism stays in view, a concave board drawn as a prism along any axis, moving parts rebuilt in the page from the same module the build uses, and live coins and a wire drawn in reserved slots of the settled order. `node build.mjs --audit` proves the geometry.
- `examples/raptor-engine/` is a rocket engine hanging in a test stand. Its round parts come from `kit/lathe.mjs` and its pipes and harness from `kit/tube.mjs`. It comes apart into 11 assemblies with staggered springs and per-frame depth re-sorting. Every part records its true shape, and `node build.mjs --audit` (`kit/audit.mjs`) proves, at rest, apart and in every replayed frame of the explode, that nothing passes through anything, that every end sits on a real mount, that no bend pinches, folds or lands on another line, that no curved profile's slope wobbles, and that every overlap is drawn in depth order. A WebGL plume, shock, splash and steam render between the back and front SVG. It is the reference for dense pipework, smooth shading and fades.
- `examples/ripple-tank/` is a school ripple tank on tall legs over a paper screen, seen from 44° up. Two WebGL layers (lamp light, shadows and caustics on the paper, and the water's reflections and glass) are registered to the isometric planes and driven by a pure dispersion and optics model (`model.mjs`); a frequency change travels out from the dippers through a history texture.
- `examples/test-rig/` is a production figure from a real site (React/Next): a glass button on a spring-mounted carriage, a finger probe on a rail that presses and pulls, and a dial gauge reading the lean. It has 53 solids and about 470 paths.
- `examples/spot-plate/` is a second production figure from the same site: six pairs of glass drops on a spot plate, each pair drawn from one distance field, so a pair closer than `merge` runs together into one piece of glass. A fan of feeler blades sets `merge`, one blade per gap. It is the reference for shapes that morph into each other and for one control driving many parts.
- `examples/turning-dial/` is the optional 3D mode: a combination dial that turns in true 3D with a small robot hand on it. It has about 90 live parts in metal materials, a second turn group, a hinge, a three-hinge finger that lifts and a pod that breaks off as a free body. A WebGL LED, its light pool and sparks follow the moving parts. `stress.mjs` beside it is a dense hand of about 380 parts in a cluttered workshop, used to measure performance.

The test rig is the quality bar for the drawing itself. The Raptor is the bar for shader work: a WebGL effect has to reach its standard of world-space, no-pop, seamless rendering.

## The one idea that matters

**The object is the explanation.** Don't draw boxes, arrows and labels. Invent a real, well-made physical thing whose working *is* the concept. Here is how earlier figures mapped:

| Concept | Object |
|---|---|
| One shared GPU context serving many canvases | A gantry plotter: one print head visiting 16 wells |
| A cache key that skips work when nothing changed | A pin-tumbler lock: when every pin matches, the plug turns and nothing is redrawn |
| Seven render targets with different bytes per texel | A chest of seven drawers, each as deep as its bytes |
| A separable blur (49 × 49 taps vs 49 + 49) | A bed-of-nails stamp beside two combs on rails |
| A spring that presses and leans | A test rig with springs, a probe and a dial gauge |
| A height profile | A profile (contour) gauge pressed against the edge |
| Light that depends on facing | A small photo studio: key and fill lamps around a turntable |

Two ways this fails, both seen in practice:

- **Too abstract.** Stacked plates, floating slabs or labelled boxes don't read as anything.
- **Too flat and bland.** One big slab with a few lines on it has no volume, no parts and nothing to discover.

The fix for both is the same: a recognisable machine, built from many small, precise, purposeful parts.

**Every creation is highly detailed.** This holds for every figure, however small the idea or the request: a quick explainer is still a dense, real machine, never a few slabs. What scales with the size (workflow step 1) is how far you push it: a Figure gets the 4× sweep over its subject and mechanism, a Hero or an Epic over the whole drawing.
- **Read the real thing.** Build it the way the real object is built: every screw, seam, bevel, bushing, label plate, cable with its connector, scale with its ticks, and the parts that hold the parts.
- **Two looks.** At 1× it reads as one clear machine. At 4× every region still has something true to find; a bare face or an empty corner is unfinished work, not calm.
- **Purposeful, never noise.** Detail comes from parts that belong to the mechanism. Each one sits on another part, ends on an edge, and fades rather than stops.
- **Check it last.** Before you finish, zoom to 4× (over the subject and mechanism for a Figure, the whole drawing for a Hero or an Epic) and add the real parts that are missing wherever a region is plain.

## Workflow

Work in this order. Write the concept and the parts list before any geometry. Most of the quality is decided there.

1. **Size it before you start.** Name the size before any other work, and tell the user roughly how long it will take when the tier below calls for an estimate.
   - **Figure**: one mechanism, 40–80 parts, SVG with at most one WebGL layer. Name the size and build it without asking. Do not quote a time to the user, since a Figure often finishes in well under an hour. For the progress checks below, budget up to an hour.
   - **Hero**: a dense object, several WebGL layers or one 3D subject, 80–150 parts. About 2–4 hours. Say so, then build it unless the user asked for something quick.
   - **Epic**: a whole vehicle, building or plant with many moving systems, or the 3D mode on more than one subject. 6 hours or more. Do not start it. Give the estimate, propose a Hero version that keeps the core of the idea, and list what the full version would add. Build the Epic only when the user chooses it.
   - Whatever the size, have a working page that opens in the browser within the first hour, and deepen it from there. Run `date` at the start and at each step, and when a step runs past twice its share of the estimate, tell the user where it stands and what is left.
2. **Truth first.** Collect the real numbers and behaviour of the thing being explained: sizes, counts, thresholds, curves. The readout, motion and caption must all be true. If you can, write the model as a small pure module, like `rig.ts` in the test-rig example, and drive everything from it.
3. **Invent the object.** Pick a machine, tool, instrument or piece of furniture whose mechanism maps one-to-one onto the concept. Say in one sentence what moves and what that motion means. Never copy a reference image: take its finish, not its object.
4. **Parts list.** Write at least 40 parts (40–80 for a Figure, 80–150 for a Hero, more for an Epic), grouped: base (plate, feet, groove, corner screws, label plate, ruler strip), structure (posts, rails, frame bars, end stops), mechanism (carriage, bushings, springs, plunger, needle), controls (knurled knob, thumb screw, crown) and the subject itself, which is the one lit part. Each part sits on another part. `references/craft.md` has a vocabulary of parts with recipes.
5. **Plan the world.** Use world units of about 1 px of the real thing: x and y on the floor, z up. Lay out plans as rounded rectangles `{x, y, w, d, r}` and circles. Choose the camera: azimuth 45° by default, 35–60° to show the long side, elevation 30° (higher, like the ripple tank's 44°, to look into something open). Then fit with `fitProjection(points, width, height, { pad, azimuth })`.
6. **Build geometry once.** Precompute every static path in a geometry module with the kit: `slabOf`, `cylinder`, `extrude`, `planOutline`, `topTicks`, `knurl`, `coil`, `radialTicks` and so on. Round parts on any axis (bells, flanges, valves, actuators) come from `kit/lathe.mjs`, and pipes and cables from `kit/tube.mjs`. Moving parts are built once at a rest position and moved with `translateAlong`. Only parts whose shape changes are rebuilt per frame.
7. **Paint back to front, bottom to top.** Sort repeated parts with `depthOf`. Split anything that wraps another part into a back half and a front half: the springs around a rod, the bars of a frame around a carriage. A moving part is drawn in the slot where it physically sits. See "Painter's order" in `references/craft.md`. Once a figure has pipes, cables and round parts, stop tuning keys by eye: record each item's shape as you put it into `A.recorder(P, { order, spring })`, let `A.settle(R, P)` measure true depth wherever two items overlap and set the keys, and end the build with `A.auditOrExit(R, P)`. Route pipes before you draw them: real ports at both ends, legs along the structure, crossings on straights, collars gapping the pipe (`references/craft.md`, section 8). Record the true shape of what you draw: a stand-in shape that silences the audit is a bug, and the audit fails one. A rod that slides out of a gland is one rod from `G.rodOut`, recorded with `A.slide`.
8. **Frame it.** Put the figure in a card: `Fig n` at top left, a short title at top right, the interaction hint at bottom left and the live readout at bottom right. Legend keys and a true caption go under the card, and words stay out of the drawing apart from at most one tiny engraved label.
9. **Make it live.** Use calm time-based motion: exponential follow or real springs. An idle tour loops when nobody touches it. The figure responds to pointer and keyboard, stops when offscreen, and goes still under reduced motion. Write attributes on refs and don't re-render per frame. See `references/motion.md`.
10. **Verify like a critic.** The owner finds faults by zooming in, so you zoom in first. Read every PNG you make.
   - Capture desktop, phone (390 wide), hover and several moments of motion with `scripts/capture.mjs`; use `scripts/drive.mjs` for sequences, the apart pose and the `--no-webgl` fallback.
   - **Run the audit to zero.** With pipes, cables or round parts, `node build.mjs --audit` must end `audit passed`, every failing line at 0: clearance at rest, apart and in mid-flight, terminals, loose ends, folds, self-overlap, crowding (against slender solids too), stand-in shapes, support, wobble, saddles and depth order. Fix an interlock in the geometry, never with a key bias.
   - **Run the line check to zero.** The audit never sees line markup. `node scripts/lines.mjs page.html --out shots/lines.png` (and on the `-light` page, and in every resting pose with `drive.mjs`'s `["lines"]` action) must print `line ends: 0`: every seam, rule, rib, tick and pointer ends on a stroke, a dot or an outline. Read the ringed PNG.
   - **4× close-ups of every junction in both themes** (build `--light` too), assembled and apart: every flange, tee, elbow, clamp, valve, bellows, band, saddle, ball joint and crossing, every curved body (no tone staircase), every place a texture ends (on an edge or fading), flat box faces with their seams, every textured hose at a chunk joint, every sliding rod at rest and at full stroke, and every window with text or shader content in it.
   - **Shaders:** a contact sheet slowed with `["slow", 0.05]` across every transition; nothing pops, no colour switch, edges read 0. In light, also log ink per frame through each transition (it must follow the light monotonically) and crop where the ink meets strokes at 8–16× (`references/verify.md`, "Light-theme shaders").
   - Put your PNG next to the examples and ask: is it instantly a real object, rich in small parts with volume, with every line ending on something? Is it highly detailed at 1× and still rewarding at 4×, with no bare face or empty corner? Iterate until yes. Checklist: `references/verify.md`.

## Setup

The kit is in `kit/`:

| File | Use it for |
|---|---|
| `kit/iso-kit.ts` | The whole core in one file: camera, solids, a parts library, an SVG string renderer, card and page builders, and the CSS (`ISO_CSS`). Copy it into a TypeScript project. |
| `kit/iso-kit.mjs` | The same core compiled to plain ESM, for Node scripts. Import it directly. |
| `kit/iso.css` | `ISO_CSS` written out. Import it once and put `class="iso"` (plus `data-theme="light"` for light) on a wrapper or `<body>`. |
| `kit/react/draw.tsx` | Server-safe React components: `Solid`, `Line`, `Wire`, `Dots`, `FaceText`, `IsoFigure`, `Plate`. |
| `kit/react/live.tsx` | `"use client"` hooks: `useReadout`, `useLoop`, `useEased`, `useInView`, `useStillness`, plus `spring` and `follow`. |
| `kit/lathe.mjs` | Round parts along any axis: `frameAlong`, `lathe` (smooth shading switches on by itself for any profile with a smooth knot), `solidOf`, `disc`, `ringBand`, `sphereOf`, `saddleOf`, `bandsOf` (one curved body cut into depth-sortable bands that share one surface, with one outline from `sidesOf`), visible arcs, ribs and bolt circles on round surfaces (`ribsOf` and `dotsOf` take `fade`, `ribsOf` takes `seams`), `rodOut` for a rod that slides out of a gland, and `fillet` for pipe routes. |
| `kit/tube.mjs` | `tubePieces` splits a 3D pipe or cable into depth-sortable chunks (with `breaks`, `gaps` under collars and clamps, elliptical end caps, and `rings` for a braid, corrugation or wrap that follows the cross-section through every joint), and `tubeSvg` draws one; `crossingsOf` finds where a route passes through a clamp, `runsOf` the drawn runs. Its `.tb-*` fills are in `ISO_CSS`. |
| `kit/audit.mjs` | Proves the geometry. `recorder(P, { order, spring })` collects items, shapes (turned bodies, slabs, prisms, boxes, balls, tubes, pads cut by their host) and routes as the helpers draw them; `settle(R, P)` ray-casts every overlapping pair for true depth, at rest, apart and in the replayed explode, and sets the painter's keys (`overlapsOf`, `orderKeys`); `auditOrExit(R, P)` is the `--audit` hook that runs every check (`clearances`, `solidClearances`, `terminals`, `looseEnds`, `supports`, `folds`, `selfOverlaps`, `crowding` with slender solids as lines, `coverage` for stand-in shapes, `wobble`, `seats`, `depthOrder`) and exits non-zero on any problem. `A.slide` records a rod that slides out of a gland. `references/kit.md`, section 12. |
| `kit/gl.mjs` | The WebGL layer for shaders inside the drawing: `GLSL_ISO` (the camera in GLSL, including `rayOf` and `pixelOf`), `glCamera(P)`, `glLayer(...)`, and the JS envelopes `smooth`, `burst` and `settle`. For 3D figures, `GLSL_TURN` and `glslPose(name)` bring world points into a moving group and mask a front canvas with `coverOf`. |
| `kit/turn.mjs`, `kit/turn-build.mjs`, `kit/turn-audit.mjs` | The optional 3D mode. `turn-build.mjs` has `turning(P, { recorder })`: groups (turn, slide, hinge, free), live layers, convex parts with materials, and `T.build`. `turn.mjs` is the runtime: `TURN.mount`, the controller, `TURN.cover`, `TURN.poseUniforms` and `TURN_CSS`. `turn-audit.mjs` has `orbitOrExit`, the orbit audit over every turn angle and motion clip. `references/3d.md`. |
| `scripts/capture.mjs` | Headless Chrome screenshots, close-ups and console checks, with WebGL on. Run with `node`. |
| `scripts/drive.mjs` | Scripted headless Chrome with WebGL: move, click, key, slow motion, wait-until, eval, shots and contact sheets that catch pops; `--no-webgl` and `--preload`. |
| `scripts/lines.mjs` | The line-end check on a built page, in headless Chrome: every texture line must end on a stroke, a dot or an outline. Rings the failures with `--out`; exits 1 on any. |
| `scripts/inline-kit.mjs` | `kitScript()`, `glScript()` and `turnScript()` return the kit, the WebGL layer and the 3D runtime as source to inline into a standalone page. |
| `scripts/turn-check.mjs`, `scripts/turn-bench.mjs` | 3D figures: fidelity against the kit builders, a z-buffer order check, pixel pops, line ends at 24 angles and frame timing in the browser; Node CPU time per part kind. |
| `scripts/print.mjs`, `scripts/print-sheet.mjs` | Printable sheets: freeze poses of a built page as vector stills and lay them out as an A4 or Letter PDF in three formats (poster, drawing, detailed). `references/print.md`. |

Pick the path that fits the project:

- **Standalone HTML, a static SVG, a blog post or any non-React site.** Write a Node build script like `examples/dial-indicator/build.mjs`. It imports `kit/iso-kit.mjs`, assembles strings with `solidSvg`, `lineSvg`, `dotsSvg`, `wireSvg` and `faceTextSvg`, wraps them with `figureSvg` and `plateHtml`, and writes the page with `pageHtml({ script: kitScript() + live })`, or `kitScript() + glScript() + live` when it has a shader. For a lone `.svg` file use `figureSvg({ standalone: "dark" | "light" })`, which embeds the styles.
- **React or Next.js.** Copy `kit/` into the project (for example `components/iso/`). Keep geometry in plain `.ts` modules, build the static art in a server component with the `draw.tsx` components, and pass it as element props to one `"use client"` live component that moves things. `references/react.md` explains the split and a trap with large pages.

## Craft rules (short form)

These are the rules that separate a crafted figure from a diagram. `references/craft.md` gives the full reasoning and recipes.

- **Solids, not wireframes.** Every part is filled in paper colour and painted in order, so things in front hide things behind. No see-through edges and no dashed hidden lines.
- **Let the kit shade.** `extrude` returns four side tones by facing plus a lighter top. Keep it for anything with height, and use `flat` only for floors and inlays thinner than 1 unit.
- **Tone hierarchy.** Base and feet are `lo`, structure is `mid` and the subject is `hi`. Exactly one accent is `lit` (white in dark, black in light): the part the reader should watch. Grooves are `faint`, minor ticks `lo`, major ticks `mid` and the zero mark `hi`. Use colour only when colour is the subject, such as red, green and blue channels.
- **Small precise detail, never noise.** Use bevels of 0.4–1.6, grooves inset 3–5 from an edge, screws as 0.4–0.55 dots with a ring at the corners of plates, knurls on knobs, ruler ticks every 4–5 units with a major every 5th, and a label plate with three rule lines. Each detail belongs to a part.
- **Lines resolve.** Every line ends on something: a face, another line or a terminal dot. Connectors are `Wire`s whose terminal dots land on objects. There are no leader lines, balloons, dimension arrows or labels floating in the air.
- **No pipe or cable passes through anything.** Not through another pipe, cable or solid, at rest, apart or in any frame of the explode. Keep about 1.5 radii of clearance to everything but a line's own connection, run lines beside the structure rather than across the subject's face, and gap a pipe wherever a flange, band, bellows, clamp or valve wraps it. Parts meet flush, tangent or rim-on-surface, never sunk in: a flange's back face lands on its port (on a saddle pad, `G.saddleOf`, when the port is curved), a branch leaves from a ball tee, and every end, apart too, finishes on a flange, coupling, connector shell or terminal dot.
- **Every crossing is drawn in true depth order.** Where two items overlap on screen, the nearer is drawn on top, proved by `A.settle` and the audit, not tuned by eye. Lines cross on straights, well apart in depth: a bend, end or clamp that lands on another line's outline reads as a joint (a rod, tie rod, post or rail counts as a line: a pipe's last leg never runs along one on screen), a leg that points at the viewer and then turns pinches to a V (leave such a port through an elbow ball), and a route never doubles back on screen. A pair that can't be ordered interlocks, and the fix is a cut or a tangent contact, never a bias.
- **Curved surfaces shade smoothly, never in a staircase.** Mark curved knots smooth (`[s, r, 1]`) and `lathe` shades them from one monotone curve that also draws the outline; give any curved body larger than a fitting an analytic profile with `smooth: { slope }`, cut long bodies with `G.bandsOf`, and use `G.sphereOf` for balls. Tone bands taper to nothing instead of ending on a straight cut, and seams go under the outline (`inner`).
- **A texture ends on a real edge or fades.** Ribs, bolt circles, rule lines, seams and grooves never stop in the middle of a surface, flat or curved: `ribsOf` and `dotsOf` take `fade` (draw faded ribs with `fadedSvg`), a rib row ends on its seams (`ribsOf(…, { seams: true })`), a seam or weld on a box wraps its corners (`k.sideSeam`, as the slab's `inner`), a line on one face runs edge to edge, vents are closed slots, ticks hang from a ruler strip's edge, a single line that must stop ramps out with `fadeLineSvg`, and a row whose features face up (holes on top of a ring) is seen all round (`all: true`). A texture on a pipe (braid, corrugation, wrap) follows its cross-section and runs through every chunk joint: `tubePieces(…, { rings })`, never a dashed stroke down the centreline. A pipe's shine and shade run onto its end caps and through every chunk joint. Only rule lines that stand for printed text, a needle's tail and a pointer's tip may stop on a bare face, marked `free`.
- **Shaders never pop or cut off.** Every uniform rides an envelope with an attack and a decay, phase changes are crossfades driven by the physical quantity, every term reaches zero before any bound or canvas edge, and the effect lives in world space in the figure's own camera (see below).
- **Things on faces fit them.** Text a machine displays fits its window at its widest string and is clipped to it; content seen through an opening is clipped by the opening as well as by its own plane, with the recess walls drawn.
- **Volume.** Give things real thickness, make them stand on other things, and put a soft halo under the base and under anything lifted.
- **Composition.** Centre the figure and let it fill about 55–65% of the card. Keep a consistent scale across a set of figures, and make sure it still reads at 390 px wide.

## WebGL inside the drawing

Use a shader only for what lines can't draw: fire and exhaust, water and caustics, real lamp light, glow, steam. The parts stay SVG. The core rules come from the first shader figure, whose colour change between phases looked cut rather than crossfaded:

- **Three layers.** A back SVG holds what the effect covers, the canvas holds the effect (`pointer-events: none`), and a front SVG holds what covers it. Split a part, or the effect, when it is on both sides.
- **World space, same camera.** Build every shader point from `onFloor`, `onWallX` and `onWallY`, or march the pixel's ray `rayOf(vb) + t·towardViewer()`. Size everything in world units times `uK`. Anything lying on a plane registers exactly with that plane's SVG lines.
- **Nothing pops.** Every uniform follows an envelope with an attack and a decay (the kit's `burst` for events, `settle` for levels). Phase changes are crossfades where colour shifts continuously with the physical quantity, and a fade-out only gets darker.
- **No hard cut-offs.** Every term reaches zero before any `if`, bound or canvas edge, and before any cell edge of a cell noise.
- **Seen through an opening, masked twice.** Content behind a window or a recess is masked in its own plane and by the opening in the face plane, multiplied (`references/webgl.md`, section 5).
- **Blending.** Use `tonemap()` and dither. In dark, a canvas that only adds light uses premultiplied output with `mix-blend-mode: screen`, and one that must also darken (the ripple tank's water) stays normal-blended.
- **Light theme ships, and its shaders are designed for paper.** Use normal premultiplied alpha, never screen. Write the colour the paper should show and solve for the ink. A glow is a saturated body with a pale core, a coloured rim and an alpha floor, never a darkened dark-theme colour: that gave the Raptor's "red ink smoke".
  - What the light falls on takes a tint, and the cavity that holds it gets a darker physical ground (soot, refractory, water depth).
  - Hot bodies follow one blackbody ink table shared with the fallback.
  - Ink only grows with light: fade the finished ink once, never one term at a time.
  - Ink ends at each stroke's inner edge.
  - Measure ink per frame. `references/webgl.md`, section 8, has the recipes and the faults reviewers found.
- **Restraint.** Cap the device ratio at 1.5 and render only while the effect is active and onscreen. Reduced motion gets one still frame, and the SVG must still read without WebGL.

Read `references/webgl.md` before writing any shader.

## 3D: figures that turn (beta)

3D is an option like WebGL. Use it when a part moving in depth is the idea: a dial or turntable that turns, fingers that flex, a piece that breaks off and falls. The rest of the figure stays static kit art.

It is in beta: the engine is proved on its example and one test figure, not yet on a production figure. Turn one subject at a time and keep the clutter around it static. A small figure runs at 60 fps; a dense 380-part flexing hand measured about 20 fps at 1440 and 13–15 fps on a phone profile (390 px, 4× CPU throttle) on a heavily loaded machine.

- **Live parts are the kit's own picture.** Each frame, convex kit primitives (prisms, rounds, domes, balls with flats, lathes, tubes) are re-projected and re-shaded by the kit's rules. A turn by θ is the kit drawing at azimuth `a − θ`.
- **Order comes from separating planes.** Same-group pairs get a plane fixed in the group, pairs on different links get one fixed in their common frame, and the rest are solved each frame. The audit proves there are no cycles at any angle or in any clip frame.
- **Contacts are flush, tangent or rim-on-flat.** Joints are coaxial knuckle discs on the child group that touch the parent's link, or the audit calls the whole child group loose. No live line spans two moving groups: a cable crosses a joint through a clip on each side, or reaches the turntable through a slip ring at the hub.
- **Live tubes bend in near-horizontal planes or inside fittings, and never point along the view.** A bend needs R ≥ 2r / sin²(e − θmax), where θmax includes the pitch range of every hinge it rides: 8r is the bound when flat, and on a ±12° hinge it is 21r. Each route runs from mount surface to mount surface, with its ports in `gaps`. That holds at every angle and in every pose.
- **Materials remap the ramp.** Gold, chrome, steel, gunmetal, rubber, brass and copper each have a light and a dark set; tones still come from facing.
- **Free groups break off without a jump.** Coaxial parts are fixed pictures with turning textures.
- **Shaders follow the motion.** Anchor them to a group with `controller.anchor` or `toGroup`, occlude a front canvas with `coverOf`, and keep world effects (smoke, falling sparks, oil on the bench) out of group space.
- **Verify with `--audit`** (`turn audit passed`) and `scripts/turn-check.mjs` (`--fidelity`, `--order`, `--pops`, `--lines`, `--perf`). Iterate with `--quick --only=…`. Only a full run proves the figure, and it takes 15–20 minutes for 30 parts, so run it in the background.

Read `references/3d.md` first.

## Printable sheets (A4)

When the user wants the figure on paper (a handout, a poster, a PDF, an A4 or Letter sheet), print it from the finished figure instead of drawing again. Write a `sheet.mjs` next to the build: the poses to capture as `drive.mjs` actions, the parts as CSS selectors over the live SVG, and the words, every one of them true to the model. Then run `node scripts/print.mjs sheet.mjs --format all --png` and read every page.

- **poster** (the default): one page, the name set large, the question, big numbers, the figure with numbered pins and every part with one line.
- **drawing**: one page, a technical drawing with a parts list, a specification, an inset and a strip of steps with the working parts lit.
- **detailed**: 2–4 pages, scaled to the machine: an overview with pins and round close-ups; "How it works" with each step as a large lit still (six per page, the why in the last slot); and for complex figures an "Assemblies" page with up to four large close-ups of part groups (`assemblies` in the spec). A simple figure stays at 2 pages; `maxPages` caps it.

Offer all three when the user hasn't picked one. When the page shows a figure that has a PDF, put a link to it on the card with `pdfButton(href)` from `kit/pdf-button.mjs` inside the plate body (see `examples/push-button/build.mjs`); print first, then rebuild the page. `examples/raptor-engine/sheet.mjs` and `examples/arcade-cabinet/sheet.mjs` are the references. Read `references/print.md` first.

## References

Read these as you need them:

- `references/craft.md`: the look in depth, including the parts vocabulary with code, tone tables, painter's order patterns, round parts, pipes and harnesses, exploded views, screens on faces, and the anti-patterns that got figures rejected. Read it before designing.
- `references/kit.md`: the API, with signatures and examples.
- `references/motion.md`: live behaviour (loops, springs, tours, pointer, keyboard, accessibility, reduced motion), plus envelopes for one-shot events, exploded views, depth re-sorting and arming, in vanilla JS and React.
- `references/react.md`: the React/Next.js server/client split, element props and the large-payload key-warning trap.
- `references/verify.md`: the `capture.mjs` and `drive.mjs` commands, the review checklist (including shaders) and common faults.
- `references/webgl.md`: shaders inside the drawing: when one earns its place, the layer stack, the camera contract, ray-marching in the iso camera, the full API with a minimal page, the craft rules with the bugs that taught them, the light theme (inks on paper, per-phenomenon recipes, the reviewers' faults), and how to verify them.
- `references/walkthrough.md`: how the test rig was designed, step by step, from concept to code.
- `references/3d.md`: the optional 3D mode: groups and poses, live layers, convex parts and their rules, materials, free groups, hinge chains, painter's order, static clutter around a turntable, shaders that follow the turn, the orbit audit, browser checks, performance and limits.
- `references/print.md`: printable A4 or Letter sheets from a built figure: the three formats, the `sheet.mjs` spec (poses, parts as selectors, focus, hide, crops, rasters for WebGL) and how to check the PDF.
- `references/publish.md`: sharing a finished figure in the community gallery with `scripts/publish.mjs`, only when the user asks; nothing is pushed for them.
```

## examples 文件索引

| 文件 | 行数 | 字节 |
| --- | ---: | ---: |
| examples/arcade-cabinet/arcade-cabinet.css | 45 | 3221 |
| examples/arcade-cabinet/build.mjs | 716 | 51665 |
| examples/arcade-cabinet/live.js | 598 | 21286 |
| examples/arcade-cabinet/parts.mjs | 90 | 4296 |
| examples/arcade-cabinet/screen.mjs | 115 | 6701 |
| examples/arcade-cabinet/sheet.mjs | 75 | 5525 |
| examples/desk-computer/build.mjs | 436 | 23023 |
| examples/dial-indicator/build.mjs | 276 | 14973 |
| examples/push-button/build.mjs | 314 | 16283 |
| examples/push-button/sheet.mjs | 64 | 4050 |
| examples/raptor-engine/build.mjs | 940 | 70875 |
| examples/raptor-engine/live.js | 908 | 30752 |
| examples/raptor-engine/raptor.css | 360 | 6792 |
| examples/raptor-engine/sheet.mjs | 80 | 6324 |
| examples/ripple-tank/build.mjs | 559 | 32062 |
| examples/ripple-tank/live.js | 581 | 21741 |
| examples/ripple-tank/model.mjs | 132 | 5004 |
| examples/ripple-tank/ripple.css | 104 | 1675 |
| examples/spot-plate/art.tsx | 111 | 4491 |
| examples/spot-plate/drops.ts | 542 | 19131 |
| examples/spot-plate/fan.ts | 85 | 2715 |
| examples/spot-plate/figure.tsx | 26 | 1078 |
| examples/spot-plate/geometry.ts | 281 | 10962 |
| examples/spot-plate/live.tsx | 340 | 11718 |
| examples/spot-plate/rig.ts | 231 | 8160 |
| examples/spot-plate/spot-plate.css | 93 | 1518 |
| examples/test-rig/art.tsx | 197 | 7372 |
| examples/test-rig/figure.tsx | 24 | 850 |
| examples/test-rig/geometry.ts | 306 | 13085 |
| examples/test-rig/live.tsx | 512 | 17463 |
| examples/test-rig/pose.ts | 108 | 3894 |
| examples/test-rig/rig.ts | 171 | 5604 |
| examples/test-rig/stretch.css | 81 | 1210 |
| examples/test-rig/view.ts | 100 | 3116 |
| examples/turning-dial/build.mjs | 480 | 32098 |
| examples/turning-dial/dial.css | 11 | 509 |
| examples/turning-dial/live.js | 343 | 12523 |
| examples/turning-dial/stress.mjs | 270 | 19414 |

## examples 源码全文

### examples/arcade-cabinet/arcade-cabinet.css

```css
.ac-stage{touch-action:pan-y}
.ac-stage:focus{outline:none}
.ac-stage:focus-visible{outline:1px solid var(--anatomy-muted);outline-offset:6px}
.ac-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
[data-part="tray"],.it[data-name^="door"]{cursor:pointer}

.ac-slot{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.5px;vector-effect:non-scaling-stroke}

.ac-glass{fill:var(--anatomy-shade-0);transition:fill .6s var(--anatomy-ease)}
.ac-glass[data-on]{fill:var(--anatomy-lit-shade)}
.ac-bezel{fill:var(--anatomy-shade-1);fill-rule:evenodd}
.ac-glare{fill:var(--anatomy-lit);opacity:.045;pointer-events:none}
.ac-px{fill:var(--anatomy-lit)}
.ac-dim{opacity:.35}
.ac-scan{fill:none;stroke:var(--anatomy-paper);stroke-width:.14;opacity:.55}
.ac-dot{fill:var(--anatomy-lit)}

.ac-lamp[data-on]>.iso-solid>.iso-top,.ac-lamp[data-blink]>.iso-solid>.iso-top{fill:var(--anatomy-lit-top)}
.ac-lamp[data-on]>.iso-solid>.iso-shade,.ac-lamp[data-blink]>.iso-solid>.iso-shade{fill:var(--anatomy-lit-shade)}
.ac-lamp[data-on]>.iso-solid>.iso-edge,.ac-lamp[data-blink]>.iso-solid>.iso-edge{stroke:var(--anatomy-lit)}
[data-button="p1"].ac-lamp[data-on]:not([data-blink])>.iso-solid>.iso-top,[data-button="p2"].ac-lamp[data-on]>.iso-solid>.iso-top{fill:var(--anatomy-top)}
[data-button="p1"].ac-lamp[data-on]:not([data-blink])>.iso-solid>.iso-shade,[data-button="p2"].ac-lamp[data-on]>.iso-solid>.iso-shade{fill:var(--anatomy-shade-2)}
[data-button="p1"].ac-lamp[data-on]:not([data-blink])>.iso-solid>.iso-edge,[data-button="p2"].ac-lamp[data-on]>.iso-solid>.iso-edge{stroke:var(--anatomy-hi)}
.ac-led circle{opacity:.18;transition:opacity .3s var(--anatomy-ease)}
.ac-led[data-on] circle{opacity:1;fill:var(--anatomy-lit)}
[data-button][data-down]>.iso-solid>.iso-edge{stroke:var(--anatomy-lit)}

.it[data-name="marquee.tube"][data-on]>.iso-solid>.iso-top,.it[data-name="marquee.tube"][data-on]>.iso-solid>.iso-shade{fill:var(--anatomy-lit-top);stroke:var(--anatomy-lit-top)}
.it[data-name="marquee.tube"][data-on]>.iso-solid>.iso-edge{stroke:var(--anatomy-lit)}
.it[data-name="marquee.plexi"][data-on]>.iso-solid>.iso-shade,.it[data-name="marquee.plexi"][data-on]>.iso-solid>.iso-top{fill:var(--anatomy-lit-shade)}

.it[data-hot] .tb-body,.it[data-hot] .tb-shine,.it[data-hot] .tb-shade{fill:var(--anatomy-lit)}
.it[data-hot] .iso-edge{stroke:var(--anatomy-lit)}

.ac-window{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.4px;vector-effect:non-scaling-stroke}
.ac-digits{fill:var(--anatomy-hi);font-family:var(--anatomy-mono)}

.ac-fan-hole{fill:var(--anatomy-shade-0)}
.ac-blade{fill:var(--anatomy-shade-2);stroke:var(--anatomy-lo);stroke-width:.4px;vector-effect:non-scaling-stroke}
.ac-fan-hub{fill:var(--anatomy-top);stroke:var(--anatomy-mid);stroke-width:.5px;vector-effect:non-scaling-stroke}
.ac-guard{fill:none;stroke:var(--anatomy-mid);stroke-width:.5px;vector-effect:non-scaling-stroke}
.ac-marquee-art{fill:var(--anatomy-shade-3);transition:fill .2s var(--anatomy-ease)}
.ac-marquee[data-on] .ac-marquee-art{fill:var(--anatomy-lit)}
.ac-marquee-frame{fill:none;stroke:var(--anatomy-lo);stroke-width:.5px;vector-effect:non-scaling-stroke}
```

### examples/arcade-cabinet/build.mjs

```js
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import * as G from "../../kit/lathe.mjs";
import { tubePieces, tubeSvg } from "../../kit/tube.mjs";
import * as A from "../../kit/audit.mjs";
import { kitScript } from "../../scripts/inline-kit.mjs";
import { pdfButton } from "../../kit/pdf-button.mjs";
import { makeParts } from "./parts.mjs";
import { SCREEN } from "./screen.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";

const W = 600;
const H = 760;
const AZIMUTH = 146;
const ELEVATION = 24;

const PLATE = { x: -98, y: -18, w: 184, d: 236, r: 10 };
const PLATE_H = 10;
const FOOT_H = 5;
const XI = 60;
const XW = 64;
const TOPZ = 358;

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [-XW, 0, TOPZ], [XW, 0, TOPZ], [XW, 126, TOPZ], [-XW, 126, TOPZ], [-XW, 178, 184], [XW, 178, 184]],
  W,
  H,
  { pad: 30, azimuth: AZIMUTH, elevation: ELEVATION },
);
const V = G.viewOf(P);
const KS = G.scaleOf(P);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const Faded = (list, style) => k.fadedSvg(list, style);
const path3 = (points, closed = false) => k.pathOf(points.map(at), closed);
const f2 = (v) => Math.round(v * 100) / 100;

const R = A.recorder(P);
const record = R.solid;
function put(name, ref, svg, shapes = [], { bias = 0, ...rest } = {}) {
  return R.put({ name, at: ref, bias, svg, shapes, piece: "cab", ...rest });
}

const signed = (poly) => poly.reduce((a, [x, y], i) => {
  const [x2, y2] = poly[(i + 1) % poly.length];
  return a + x * y2 - x2 * y;
}, 0);
const screenOriented = (pts) => (signed(pts) < 0 ? [...pts].reverse() : pts);
function runsOf(flags, want) {
  const count = flags.length;
  const runs = [];
  const start = flags.findIndex((flag, index) => flag !== flags[(index + count - 1) % count]);
  if (start < 0) return flags[0] === want ? [Array.from({ length: count + 1 }, (_, index) => index % count)] : [];
  let run = null;
  for (let step = 0; step < count; step++) {
    const index = (start + step) % count;
    if (flags[index] === want) {
      if (!run) run = [index];
      run.push((index + 1) % count);
    } else if (run) {
      runs.push(run);
      run = null;
    }
  }
  if (run) runs.push(run);
  return runs;
}

function prismPaths(F, poly, s0, s1) {
  const ring = signed(poly) > 0 ? poly : [...poly].reverse();
  const n = ring.length;
  const W3 = (s, [x, y]) => [F.o[0] + F.a[0] * s + F.u[0] * x + F.v[0] * y, F.o[1] + F.a[1] * s + F.u[1] * x + F.v[1] * y, F.o[2] + F.a[2] * s + F.u[2] * x + F.v[2] * y];
  const capNear = G.dot3(F.a, V) > 0;
  const [nearS, farS] = capNear ? [s1, s0] : [s0, s1];
  const near = ring.map((p) => at(W3(nearS, p)));
  const far = ring.map((p) => at(W3(farS, p)));
  const normals = ring.map(([x0, y0], i) => {
    const [x1, y1] = ring[(i + 1) % n];
    return G.unit3(G.add3(G.mul3(F.u, y1 - y0), G.mul3(F.v, -(x1 - x0))));
  });
  const facing = normals.map((m) => G.dot3(m, V) > 1e-9);
  const outline = [];
  const crease = [];
  for (const run of runsOf(facing, false)) outline.push(k.pathOf(run.map((i) => near[i])));
  for (const run of runsOf(facing, true)) {
    crease.push(k.pathOf(run.map((i) => near[i])));
    outline.push(k.pathOf(run.map((i) => far[i])));
  }
  for (let i = 0; i < n; i++) if (facing[(i + n - 1) % n] !== facing[i]) outline.push(k.pathOf([near[i], far[i]]));
  const parts = [k.pathOf(screenOriented(near), true), k.pathOf(screenOriented(far), true)];
  const buckets = [[], [], [], [], []];
  for (let i = 0; i < n; i++) {
    if (!facing[i]) continue;
    const quad = screenOriented([near[i], near[(i + 1) % n], far[(i + 1) % n], far[i]]);
    parts.push(k.pathOf(quad, true));
    buckets[G.toneOf(normals[i], P)].push(k.pathOf(quad, true));
  }
  const capTone = G.toneOf(capNear ? F.a : G.mul3(F.a, -1), P);
  buckets[capTone].push(k.pathOf(screenOriented(near), true));
  return { fill: parts.join(""), outline: outline.join(""), crease: crease.join(""), top: buckets[4].join(""), shades: buckets.slice(0, 4).map((b) => b.join("")) };
}

const XF = G.frameOf([0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
function board(name, poly, x0, x1, style = {}, { extra = "", inner = "", bias = 0, holes = [], ref } = {}) {
  const shape = record(A.prism(XF, poly, x0, x1, { name }));
  const cy = poly.reduce((a, p) => a + p[0], 0) / poly.length;
  const cz = poly.reduce((a, p) => a + p[1], 0) / poly.length;
  const dots = holes.length ? Dots(holes.map(([y, z]) => at([x0, y, z])), { size: 0.5, tone: "lo" }) : "";
  put(name, ref ?? [(x0 + x1) / 2, cy, cz], S(prismPaths(XF, poly, x0, x1), { tone: "mid", ...style, inner }) + dots + extra, [shape], { bias });
  return shape;
}
function prism(name, F, poly, s0, s1, style = {}, { extra = "", inner = "", bias = 0, ref } = {}) {
  const shape = record(A.prism(F, poly, s0, s1, { name }));
  const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length;
  const cy = poly.reduce((a, p) => a + p[1], 0) / poly.length;
  const centre = G.add3(G.add3(G.add3(F.o, G.mul3(F.a, (s0 + s1) / 2)), G.mul3(F.u, cx)), G.mul3(F.v, cy));
  put(name, ref ?? centre, S(prismPaths(F, poly, s0, s1), { tone: "mid", ...style, inner }) + extra, [shape], { bias });
  return shape;
}
const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
function box(name, [x0, y0, z0], [x1, y1, z1], style = {}, { r = 0.4, steps = 2, bevel = 0, extra = "", inner = "", bias = 0 } = {}) {
  const plan = { x: x0, y: y0, w: x1 - x0, d: y1 - y0, r };
  const shape = record(A.slab(plan, z0, z1 - z0, { name }, steps));
  put(name, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone: "mid", ...style, inner }) + extra, [shape], { bias });
  return shape;
}
function turned(name, F, profile, style = {}, { extra = "", inner = "", bias = 0, smooth, steps, rims, bevel = 0, owner } = {}) {
  const opts = { bevel, ...(smooth !== undefined ? { smooth } : {}), ...(steps ? { steps } : {}), ...(rims ? { rims } : {}) };
  const paths = G.solidOf(profile, F, P, opts);
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const shape = record(A.solid(F, profile, { name, owner, radius: smooth && smooth.radius ? smooth.radius : null }));
  put(name, G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone: "mid", ...style, inner }) + extra, [shape], { bias });
  return shape;
}
function disc(name, F, s0, s1, r, style = {}, options = {}) {
  if (options.owner === undefined && name.startsWith("crt.")) options = { ...options, owner: "crt" };
  return turned(name, F, [[s0, r], [s1, r]], style, options);
}
function ball(name, c, r, style = {}, { bias = 0, extra = "" } = {}) {
  const shape = record(A.ball(c, r, { name }));
  put(name, c, S(G.sphereOf(c, r, P, { steps: 32 }), { tone: "mid", ...style }) + extra, [shape], { bias });
  return shape;
}
function planeMatrix(o, ex, ey) {
  const p0 = at(o);
  const px = at(G.add3(o, ex));
  const py = at(G.add3(o, ey));
  const v = (x) => x.toFixed(4);
  return `matrix(${v(px[0] - p0[0])} ${v(px[1] - p0[1])} ${v(py[0] - p0[0])} ${v(py[1] - p0[1])} ${p0[0].toFixed(2)} ${p0[1].toFixed(2)})`;
}

const CABLES = [];
function cable(name, points, r = 0.5, { tone = "mid", bend = 3, ends = [true, true], shells = [false, false], rings, maxLength = 16, bias = 0.05, limp = true, touch, bundle } = {}) {
  const route = G.fillet(points, Math.max(bend, r * 2.6), 10, { P, tube: r });
  const total = G.pathLength(route);
  const SHELL = Math.max(1.6, r * 2.4);
  const gaps = [...(shells[0] ? [[0, SHELL]] : []), ...(shells[1] ? [[total - SHELL, total]] : [])];
  R.route(name, route, r, { gaps, limp, touch, bundle, rims: shells.map((on) => (on ? r * 1.9 : r)), piece: "cab" });
  CABLES.push(name);
  tubePieces(route, r, P, { maxLength, spacing: Math.max(0.6, Math.min(1.6, r)), gaps, ...(rings ? { rings } : {}) }).forEach((piece, index) =>
    put(`${name}:${index}`, piece.mid, tubeSvg(piece, { tone }), [A.tube(piece.points, piece.radii)], { bias, route: name, chunk: index, attrs: ` data-route="${name}" data-chunk="${index}"` }),
  );
  [0, 1].forEach((index) => {
    const end = index ? route[route.length - 1] : route[0];
    if (shells[index]) {
      const tangent = G.tangentAlong(route, index ? total : 0);
      const F = G.frameAlong(end, tangent);
      const [s0, s1] = index ? [-SHELL, 0] : [0, SHELL];
      const shape = record(A.disc(F, s0, s1, r * 1.9, { name: `${name}.shell${index}`, owner: name }));
      put(`${name}.shell${index}`, G.add3(end, G.mul3(tangent, (s0 + s1) / 2)), S(G.disc(s0, s1, r * 1.9, F, P, { steps: 20, bevel: 0.2 }), { tone: "mid" }), [shape], { bias: bias + 0.1 });
    } else if (ends[index]) {
      put(`${name}.end${index}`, end, Dots([at(end)], { size: Math.max(0.5, r * KS * 0.9), tone: "hi" }), [A.ball(end, Math.max(0.5, r * KS * 0.9) / KS, { name: `${name}.end${index}`, owner: name })], { bias: bias + 0.15 });
    }
  });
  return route;
}

const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
  back.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
}
back.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid", inner: Ln(k.sideSeam(PLATE, -4, P, 8), { tone: "faint" }) }));
back.push(Ln(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
const plateScrews = k.corners(PLATE, 10);
back.push(Ln(plateScrews.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
back.push(Dots(plateScrews.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
record(A.slab(PLATE, -PLATE_H, PLATE_H, { name: "stand.plate", ground: true }, 8));
const STRIP = { x: PLATE.x + 14, y: PLATE.y + PLATE.d - 13, w: PLATE.w - 28, d: 6, r: 1 };
back.push(S(k.slabOf(STRIP, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
const ticks = k.topTicks(STRIP.x + 4, STRIP.x + STRIP.w - 4, 4, 5, STRIP.y, 0.6, [1.8, 3.4], P);
back.push(Ln(ticks.minor, { tone: "lo" }), Ln(ticks.major, { tone: "mid" }));
const LABEL = { x: 48, y: PLATE.y + PLATE.d - 34, w: 30, d: 13, r: 1.2 };
back.push(S(k.slabOf(LABEL, 0, 0.8, P, 3), { tone: "lo", crease: "none" }));
back.push(Ln(k.planOutline(k.insetPlan(LABEL, 1.4), 0.8, P, 3), { tone: "faint" }));
back.push(Ln([20, 14, 17].map((w, i) => k.lineOnTop([LABEL.x + 4, LABEL.y + 3.4 + i * 3], [LABEL.x + 4 + w, LABEL.y + 3.4 + i * 3], 0.8, P)).join(""), { tone: "lo", free: true }));
back.push(Dots([at([LABEL.x + LABEL.w - 2.6, LABEL.y + 2.4, 0.8]), at([LABEL.x + LABEL.w - 2.6, LABEL.y + LABEL.d - 2.4, 0.8])], { size: 0.45 }));

const TRAY = { x: -74, y: 188 };
const STACK = 7;
back.push(`<path class="iso-halo" d="${k.haloOf({ x: TRAY.x - 9, y: TRAY.y - 9, w: 18, d: 18, r: 9 }, 0, 2, P)}"/>`);
const COIN_STEP = 0.42;
const stackTop = (n) => 1.6 + n * COIN_STEP;

const BEZEL_T = [110, 306];
const BEZEL_B = [136, 195];
const WALL = [[0, 4], [156, 4], [156, 168], [178, 170], [178, 184], BEZEL_B, BEZEL_T, [126, 314], [126, 358], [0, 358]];
const bd = G.unit3([0, BEZEL_B[0] - BEZEL_T[0], BEZEL_B[1] - BEZEL_T[1]]);
const NB = [0, -bd[2], bd[1]];
const C3 = [0, (BEZEL_T[0] + BEZEL_B[0]) / 2, (BEZEL_T[1] + BEZEL_B[1]) / 2];
const CPD = G.unit3([0, 178 - 136, 184 - 195]);
const CPN = [0, -CPD[2], CPD[1]];
const cpTop = (y) => 195 + ((y - 136) * (184 - 195)) / (178 - 136);

for (const [x, y] of byDepth([[-54, 12], [54, 12], [-54, 144], [54, 144]])) {
  const F = G.frameOf([x, y, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const shapes = [record(A.disc(F, 0, 1.2, 3.4, { name: `leveler.pad` })), record(A.disc(F, 1.2, 2.4, 2.4, { name: `leveler.nut` })), record(A.disc(F, 2.4, 4, 1, { name: `leveler.stem` }))];
  put(`leveler`, [x, y, 2], S(G.disc(0, 1.2, 3.4, F, P, { steps: 32 }), { tone: "lo" }) + S(G.disc(1.2, 2.4, 2.4, F, P, { steps: 6 }), { tone: "mid" }) + S(G.disc(2.4, 4, 1, F, P, { steps: 16 }), { tone: "mid" }), shapes);
}

const wallPaths = prismPaths(XF, WALL, XI, XW);
const ringW = signed(WALL) > 0 ? WALL : [...WALL].reverse();
const tFacing = ringW.map(([y0, z0], i) => {
  const [y1, z1] = ringW[(i + 1) % ringW.length];
  return G.dot3(G.unit3([0, z1 - z0, -(y1 - y0)]), V) > 1e-9;
});
const bead = runsOf(tFacing, true).map((run) => path3(run.map((i) => [62, ...ringW[i]]))).join("");
{
  const shape = record(A.prism(XF, WALL, XI, XW, { name: "wall" }));
  put("wall", [XW, 80, 180], S(wallPaths, { tone: "mid", inner: Ln(bead, { tone: "lo" }) }), [shape], { bias: -400 });
}
box("cleat.floor", [56, 8, 8], [60, 148, 12], { tone: "lo" });
box("cleat.back", [56, 4, 12], [60, 8, 350], { tone: "lo" });
box("cleat.top", [56, 8, 350], [60, 122, 354], { tone: "lo" });
box("cleat.front", [56, 148, 12], [60, 152, 164], { tone: "lo" });

board("floor", [[4, 4], [152, 4], [152, 8], [4, 8]], -XI, XI, { tone: "lo" }, { holes: [[24, 6], [130, 6]] });
board("back", [[0, 4], [4, 4], [4, 354], [0, 354]], -XI, XI, {}, { holes: [[2, 40], [2, 180], [2, 320]], bias: -300 });
board("top", [[0, 354], [126, 354], [126, 358], [0, 358]], -XI, XI, {}, {
  holes: [[30, 356], [100, 356]],
  extra: Ln(Array.from({ length: 9 }, (_, i) => k.planOutline({ x: -36 + i * 8, y: 14, w: 3, d: 30, r: 1.5 }, 358, P, 3)).join(""), { tone: "faint" }),
});
board("front", [[152, 4], [156, 4], [156, 168], [152, 168]], -XI, XI, {}, { holes: [[154, 20], [154, 150]] });
box("kick", [-XI, 156, 6], [XI, 156.8, 24], { tone: "lo" }, { r: 0.3, extra: Dots([-54, -18, 18, 54].flatMap((x) => [at([x, 156.8, 9]), at([x, 156.8, 21])]), { size: 0.45, tone: "hi" }) });
board("marquee.shelf", [[98, 318], [126, 318], [126, 322], [98, 322]], -XI, XI, { tone: "lo" });
const SPK = [[110, 306], [126, 314], [124.2, 317.6], [108.2, 309.6]];
board("speaker.board", SPK, -XI, XI);
board("cp.top", [[136, 195], [178, 184], [177.24, 181.1], [135.24, 192.1]], -XI, XI, { tone: "mid" }, { holes: [[157, 188]] });
board("cp.front", [[174, 170], [178, 170], [178, 180.89], [174, 181.94]], -XI, XI);
board("cp.bottom", [[152, 168], [174, 170], [174, 174], [152, 172]], -XI, XI, { tone: "lo" });
{
  const m = planeMatrix([0, 125.02, 338], [1, 0, 0], [0, 0, -1]);
  const sc = 1.7;
  const w = (7 * 8 - 3) * sc;
  const art = `<g class="ac-marquee" transform="${m}"><path class="ac-marquee-art" d="${SCREEN.text("ANATOMY", -w / 2, -6, sc)}"/><rect class="ac-marquee-frame" x="-56" y="-13.6" width="112" height="27.2" rx="2"/></g>`;
  board("marquee.plexi", [[123, 322], [125, 322], [125, 354], [123, 354]], -XI, XI, { tone: "faint" }, { extra: art });
}
const TUBE_F = G.frameOf([-46, 110, 338], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
turned("marquee.tube", TUBE_F, [[0, 3.6], [92, 3.6]], { tone: "hi" }, { inner: Ln(G.arcOf(TUBE_F, 4, 3.6, P) + G.arcOf(TUBE_F, 88, 3.6, P), { tone: "faint" }), extra: "" });
box("marquee.socket", [-51, 106, 333], [-46, 114, 342], { tone: "mid" });
box("marquee.socket", [46, 106, 333], [51, 114, 342], { tone: "mid" });
box("marquee.bracket", [-51, 106, 342], [-49, 114, 354], { tone: "lo" });
box("marquee.bracket", [49, 106, 342], [51, 114, 354], { tone: "lo" });
box("marquee.ballast", [8, 99, 322], [40, 105, 327], { tone: "mid" }, { inner: Ln(k.sideSeam({ x: 8, y: 99, w: 32, d: 6, r: 0.4 }, 324.5, P, 2), { tone: "faint" }), extra: Dots([at([10, 105, 327]), at([38, 105, 327])], { size: 0.45 }) });
turned("marquee.starter", G.frameOf([44, 103, 322], [0, 0, 1], [1, 0, 0], [0, 1, 0]), [[0, 1.8], [5, 1.8], [5.6, 1.3, 1], [6, 0.6, 1]], { tone: "mid" });

const SPK_N = G.unit3([0, -8, 16]);
const SPK_C = [22, 115, 313.0];
const SPK_F = G.frameAlong(SPK_C, SPK_N);
turned("speaker.basket", SPK_F, [[0, 5.6], [0.8, 5.6], [0.8, 4.8], [2.4, 2.8, 1], [2.8, 2.4]], { tone: "mid" });
disc("speaker.magnet", SPK_F, 2.8, 3.8, 2.6, { tone: "lo" });

const MON_A = G.mul3(NB, -1);
const CF = G.add3(C3, G.mul3(NB, -5));
const MON = G.frameOf(CF, MON_A, [1, 0, 0], bd);
const BEZEL_OPEN = { u: 29.5, w: 37.5, r: 4 };
const monPoint = (u, w, s) => G.add3(G.add3(G.add3(CF, G.mul3([1, 0, 0], u)), G.mul3(bd, w)), G.mul3(MON_A, s));
const funnel = (s) => 3 + 31 * Math.pow(Math.max(0, (64 - s) / 55), 1.4);
const funnelSlope = (s) => (-31 * 1.4 * Math.pow(Math.max(1e-6, (64 - s) / 55), 0.4)) / 55;
prism("crt.face", MON, rect(-34, 34, -42, 42).map((p) => p), 0, 3, { tone: "hi" });
const BAND = [[-35, -43], [35, -43], [35, 43], [-35, 43]];
prism("crt.band", MON, BAND, 3, 9, { tone: "mid" }, { inner: "" });
for (const [su, sv] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
  const ear = [[su * 35, sv * 37], [su * 41, sv * 37], [su * 41, sv * 43], [su * 35, sv * 43]];
  prism("crt.ear", MON, ear, 5, 6, { tone: "mid" }, { extra: Dots([at(monPoint(su * 38.6, sv * 40, 5))], { size: 0.5, tone: "hi" }) });
}
const FUNNEL = G.bandsOf([[9, funnel(9)], [62, funnel(62)]], [48], MON, P, { radius: funnel, slope: funnelSlope, rows: 6 });
const funnelFront = FUNNEL.bands[0];
{
  const shape = record(A.solid(MON, funnelFront.profile, { name: "crt.funnel", radius: funnel }));
  const sides = FUNNEL.sidesOf(9, 48, { ends: false });
  put("crt.funnel", G.add3(CF, G.mul3(MON_A, 26)), S(funnelFront.paths, { tone: "hi" }) + Ln(sides.d, { tone: "hi" }), [shape]);
}
turned("crt.yoke", MON, [[48, 15.5], [52, 15.5], [60, 11, 1], [64, 8]], { tone: "mid" }, { inner: Ln(G.arcOf(MON, 52, 15.5, P), { tone: "faint" }) });
for (const [s0, s1] of [[64, 69], [70.4, 72.4], [73.8, 88.4]]) disc("crt.neck", MON, s0, s1, 3, { tone: "hi" });
disc("crt.ring", MON, 69, 70.4, 4.2, { tone: "mid" });
disc("crt.ring", MON, 72.4, 73.8, 4.2, { tone: "mid" });
prism("crt.neckboard", MON, rect(-7, 7, -7, 7), 90, 91, { tone: "mid" }, { extra: "" });
disc("crt.socket", MON, 88.4, 90, 4.4, { tone: "lo" });
const ANODE_ANGLE = -2.35;
const anodeAt = G.pointOf(MON, 30, funnel(30), ANODE_ANGLE);
const anodeN = G.unit3(G.sub3(G.radialOf(MON, ANODE_ANGLE), G.mul3(MON.a, funnelSlope(30))));
const ANODE_F = G.frameAlong(G.add3(anodeAt, G.mul3(anodeN, -0.4)), anodeN);
turned("crt.anode", ANODE_F, [[0, 3.6], [0.8, 3.4, 1], [1.8, 2.4, 1], [2.4, 1.2, 1], [2.6, 0.6]], { tone: "lo" });

for (const su of [-1, 1]) prism("mon.angle", MON, [[su * 41, -46], [su * 44, -46], [su * 44, 46], [su * 41, 46]].map(([u, w]) => [u, w]), 4, 8, { tone: "mid" });
for (const su of [-1, 1]) prism("mon.rail", MON, [[su * 36, 46], [su * 44, 46], [su * 44, 48], [su * 36, 48]], 4, 66, { tone: "mid" }, { extra: Dots([at(monPoint(su * 40, 46, 20)), at(monPoint(su * 40, 46, 50))], { size: 0.45 }) });
prism("mon.crossbar", MON, [[-36, 46], [36, 46], [36, 48], [-36, 48]], 62, 66, { tone: "mid" });
prism("mon.shelf", MON, [[-XI, 48], [XI, 48], [XI, 52], [-XI, 52]], -2, 70, { tone: "lo" });
prism("mon.cleat", MON, [[56, 52], [XI, 52], [XI, 56], [56, 56]], 2, 66, { tone: "lo" });
board("mon.post", [[130, 174], [134, 174], [134, 194.6], [130, 195.6]], -XI, XI, { tone: "lo" });

const CH = G.frameOf(monPoint(-44, 0, 0), [-1, 0, 0], MON_A, bd);
const chPoint = (s, w, out = 0) => G.add3(G.add3(G.add3(monPoint(-44, 0, 0), G.mul3(MON_A, s)), G.mul3(bd, w)), [-out, 0, 0]);
prism("chassis.board", CH, [[22, 14], [64, 14], [64, 46], [22, 46]], 0, 1, { tone: "lo" });
prism("chassis.flyback", CH, [[46, 18], [56, 18], [56, 29], [46, 29]], 1, 7, { tone: "mid" }, { inner: "" });
disc("chassis.flyback.coil", G.frameAlong(chPoint(51, 23.5, 7), [-1, 0, 0]), 0, 2.6, 4, { tone: "hi" });
for (const [s, w] of [[48, 31], [53, 31]]) disc("chassis.pot", G.frameAlong(chPoint(s, w, 1), [-1, 0, 0]), 0, 1.6, 1.1, { tone: "mid" }, { extra: Ln(k.pathOf([at(chPoint(s - 0.8, w, 2.7)), at(chPoint(s + 0.8, w, 2.7))]), { tone: "hi" }) });
prism("chassis.heatsink", CH, [[26, 17], [38, 17], [38, 27], [26, 27]], 1, 6, { tone: "mid" }, {
  extra: Ln([28, 30, 32, 34, 36].map((s) => k.pathOf([at(chPoint(s, 17, 6)), at(chPoint(s, 27, 6))])).join(""), { tone: "lo" }),
});
for (const [s, w, r, h] of [[30, 34, 1.8, 5], [35, 38, 1.4, 4], [47, 40, 1.6, 4.4], [42, 42, 1.2, 3.4]]) disc("chassis.cap", G.frameAlong(chPoint(s, w, 1), [-1, 0, 0]), 0, h, r, { tone: "hi" }, { inner: "" });
prism("chassis.plug.video", CH, [[56, 36], [62, 36], [62, 42], [56, 42]], 1, 3, { tone: "mid" });
prism("chassis.plug.neck", CH, [[57, 18], [62, 18], [62, 23], [57, 23]], 1, 3, { tone: "mid" });

const JOY = { x: -49, y: 160 };
const J_O = [JOY.x, JOY.y, cpTop(JOY.y)];
const CPF = (o) => G.frameOf(o, CPN, [1, 0, 0], CPD);
const cpPoint = (x, y, s = 0) => G.add3([x, y, cpTop(y)], G.mul3(CPN, s));
const overlay = [[-56, 139], [56, 139], [56, 175], [-56, 175]].map(([x, y]) => cpPoint(x, y, 0.05));
const STICK_DATA = {
  o: J_O,
  nc: CPN,
  dc: CPD,
  pivot: -4,
  switches: [
    { id: "left", c: G.add3(cpPoint(JOY.x - 4.6, JOY.y), G.mul3(CPN, -10.4)), out: [-1, 0, 0] },
    { id: "right", c: G.add3(cpPoint(JOY.x + 4.6, JOY.y), G.mul3(CPN, -10.4)), out: [1, 0, 0] },
    { id: "up", c: G.add3(G.add3(cpPoint(JOY.x, JOY.y), G.mul3(CPD, -4.6)), G.mul3(CPN, -10.4)), out: G.mul3(CPD, -1) },
    { id: "down", c: G.add3(G.add3(cpPoint(JOY.x, JOY.y), G.mul3(CPD, 4.6)), G.mul3(CPN, -10.4)), out: CPD },
  ],
};
const PARTS = makeParts(k, G, P, { stick: STICK_DATA });
const JF = CPF(J_O);
const plateShape = record(A.prism(JF, rect(-9, 9, -9, 9), -3.6, -3, { name: "stick.plate" }));
put("stick.plate", G.add3(J_O, G.mul3(CPN, -3.3)), S(prismPaths(JF, rect(-9, 9, -9, 9), -3.6, -3), { tone: "mid" }), [plateShape]);
const boltHeads = [[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([u, v]) => at(G.add3(G.add3(J_O, G.mul3([1, 0, 0], u)), G.mul3(CPD, v))));
for (const sw of STICK_DATA.switches) {
  const side = G.cross3(CPN, sw.out);
  const F = G.frameOf(G.add3(sw.c, G.mul3(sw.out, 0.65)), CPN, sw.out, side);
  prism("stick.bracket", F, [[0, -2.2], [0.5, -2.2], [0.5, 2.2], [0, 2.2]], -1, 6.8, { tone: "lo" });
}
disc("stick.bushing", JF, -5.2, -3.6, 2.2, { tone: "lo" }, { owner: "stick" });
const PIV = G.frameAlong(G.add3(J_O, G.mul3(CPN, -4)), CPN);
const stickLowerShapes = [
  record(A.disc(PIV, -8.6, -4.6, 2.4, { name: "stick.actuator", owner: "stick" })),
  record(A.disc(PIV, -9.4, -0.6, 0.85, { name: "stick.shaft.lower", owner: "stick" })),
  record(A.disc(PIV, -10, -9.4, 1.5, { name: "stick.clip", owner: "stick" })),
  ...STICK_DATA.switches.map((sw) => record(A.prism(G.frameOf(sw.c, CPN, sw.out, G.cross3(CPN, sw.out)), rect(-0.65, 0.65, -2, 2), -1, 1, { name: `stick.switch.${sw.id}` }))),
  ...STICK_DATA.switches.flatMap((sw) => [-1.1, 0, 1.1].map((o) => record(A.prism(G.frameOf(G.add3(G.add3(sw.c, G.mul3(CPN, -1)), G.mul3(G.cross3(CPN, sw.out), o)), CPN, sw.out, G.cross3(CPN, sw.out)), rect(-0.3, 0.3, -0.35, 0.35), -1, 0, { name: `stick.tab.${sw.id}`, owner: `stick.switch.${sw.id}` })))),
];
put("stick.lower", G.add3(J_O, G.mul3(CPN, -9)), `<g data-part="stick-lower">${PARTS.stickLower(0, 0)}</g>`, stickLowerShapes);
put("stick.bolts", J_O, Dots(boltHeads, { size: 0.55, tone: "mid" }), [[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([u, v]) => record(A.ball(G.add3(G.add3(J_O, G.mul3([1, 0, 0], u)), G.mul3(CPD, v)), 0.4, { name: "stick.bolt" }))), { bias: 0.1 });
put("stick.upper", G.add3(J_O, G.mul3(CPN, 8)), `<g data-part="stick-upper">${PARTS.stickUpper(0, 0)}</g>`, [record(A.ball(G.add3(J_O, G.mul3(CPN, 12.4)), 3.5, { name: "stick.ball", owner: "stick" })), record(A.disc(G.frameAlong(J_O, CPN), 0.4, 8.95, 0.85, { name: "stick.shaft", owner: "stick" })), record(A.disc(G.frameAlong(J_O, CPN), 0, 0.4, 4.4, { name: "stick.washer", owner: "stick" }))], { bias: 2 });

const BUTTONS = [
  { id: "fire", x: -18, y: 158, lamp: false },
  { id: "jump", x: -6, y: 162, lamp: false },
  { id: "p1", x: 18, y: 146, lamp: true },
  { id: "p2", x: 32, y: 146, lamp: true },
];
for (const b of BUTTONS) {
  const o = cpPoint(b.x, b.y);
  const F = CPF(o);
  const r = b.lamp ? 2.2 : 2.6;
  const bez = record(A.disc(F, 0, 0.7, r + 1, { name: `button.${b.id}.bezel` }));
  put(`button.${b.id}.bezel`, o, S(G.disc(0, 0.7, r + 1, F, P, { steps: 36 }), { tone: "mid" }), [bez], { bias: 0.5 });
  const plunger = record(A.disc(F, 0.7, 2.2, r, { name: `button.${b.id}` }));
  const cap = S(G.disc(0.7, 2.2, r, F, P, { steps: 32 }), { tone: "hi" }) + Ln(G.circleOf(F, 2.2, r * 0.68, P, 24), { tone: "lo" });
  put(`button.${b.id}`, G.add3(o, G.mul3(CPN, 1.5)), `<g data-button="${b.id}"${b.lamp ? ' class="ac-lamp"' : ""}>${cap}</g>`, [plunger], { bias: 0.8 });
  disc(`button.${b.id}.housing`, F, -8, -4.6, 2.3, { tone: "mid" });
  disc(`button.${b.id}.nut`, F, -4.6, -3, 3.6, { tone: "lo" }, { steps: 6 });
  const SW = G.frameOf(G.add3(o, G.mul3(CPN, -8)), CPN, [1, 0, 0], CPD);
  prism(`button.${b.id}.switch`, SW, rect(-2, 2, -1.3, 1.3), -4.2, 0, { tone: "mid" });
}

const DOOR = { x0: -57, x1: -3, z0: 38, z1: 120 };
const DOOR_CX = (DOOR.x0 + DOOR.x1) / 2;
const FY = 156;
box("door.frame", [DOOR.x0, FY, DOOR.z0], [DOOR.x1, FY + 1.4, DOOR.z1], { tone: "lo" }, { r: 1.2, steps: 3 });
box("door.plate", [DOOR.x0 + 2, FY + 1.4, DOOR.z0 + 2], [DOOR.x1 - 2, FY + 2.4, DOOR.z1 - 2], { tone: "mid" }, { r: 1, steps: 3, bevel: 0.4 });
const ENTRIES = [-42, -18];
const SLOT_Z = [100.5, 107.5];
for (const cx of ENTRIES) {
  const front = FY + 3.8;
  box("door.entry", [cx - 8, FY + 2.4, 88], [cx + 8, front, 114], { tone: "mid" }, { r: 1.2, steps: 3, bevel: 0.3 });
  const slot = [[cx - 0.5, SLOT_Z[0]], [cx + 0.5, SLOT_Z[0]], [cx + 0.5, SLOT_Z[1]], [cx - 0.5, SLOT_Z[1]]];
  const lamp = `<g class="ac-lamp" data-lamp="reject">${S(k.slabOf({ x: cx - 5, y: front, w: 10, d: 1.2, r: 0.6 }, 90, 8, P, 2, 0.3), { tone: "hi" })}</g>`;
  put("door.slot", [cx, front + 0.1, 104], `<path class="ac-slot" d="${path3(slot.map(([x, z]) => [x, front + 0.02, z]), true)}"/>` + lamp, [record(A.box([cx - 5, front, 90], [cx + 5, front + 1.2, 98], { name: "door.reject" }))], { bias: 1 });
}
disc("door.lock", G.frameAlong([DOOR_CX, FY + 2.4, 72], [0, 1, 0]), 0, 1.6, 2.4, { tone: "hi" }, { extra: Ln(path3([[DOOR_CX, FY + 4.02, 70.8], [DOOR_CX, FY + 4.02, 73.2]]), { tone: "lo", free: true }) });
box("door.return", [DOOR_CX - 9, FY + 2.4, 46], [DOOR_CX + 9, FY + 4.4, 60], { tone: "mid" }, { r: 1.4, steps: 3 });
put("door.return.mouth", [DOOR_CX, FY + 4.5, 52], `<path class="ac-slot" d="${path3([[DOOR_CX - 6, FY + 4.42, 49], [DOOR_CX + 6, FY + 4.42, 49], [DOOR_CX + 6, FY + 4.42, 55], [DOOR_CX - 6, FY + 4.42, 55]], true)}"/>`, [record(A.box([DOOR_CX - 6, FY + 4.4, 49], [DOOR_CX + 6, FY + 4.5, 55], { name: "door.return.mouth" }))], { bias: 1 });
for (const z of [48, 110]) disc("door.hinge", G.frameAlong([DOOR.x1 + 0.9, FY + 0.9, z], [0, 0, 1]), -3, 3, 0.9, { tone: "mid" });
box("door.price", [DOOR_CX - 6, FY + 2.4, 80], [DOOR_CX + 6, FY + 2.9, 85], { tone: "lo" }, { extra: Ln(path3([[DOOR_CX - 4, FY + 2.92, 82.5], [DOOR_CX + 2, FY + 2.92, 82.5]]), { tone: "lo", free: true }) });

box("door.back", [DOOR.x0, 150, DOOR.z0], [DOOR.x1, 152, DOOR.z1], { tone: "lo" });
const MECH = (cx) => ({ x0: cx - 6.5, x1: cx + 6.5, y0: 141, y1: 150, z0: 84, z1: 106 });
for (const cx of ENTRIES) {
  const m = MECH(cx);
  const side = m.x0;
  const extra = [
    Ln(path3([[side, m.y0 + 2, m.z0 + 4], [side, m.y1 - 2, m.z0 + 4], [side, m.y1 - 2, m.z1 - 4], [side, m.y0 + 2, m.z1 - 4]], true), { tone: "faint" }),
    Dots([at([side, m.y0 + 2.4, m.z1 - 2.4]), at([side, m.y1 - 2.4, m.z1 - 2.4]), at([side, m.y0 + 2.4, m.z0 + 2.4]), at([side, m.y1 - 2.4, m.z0 + 2.4])], { size: 0.45 }),
  ].join("");
  box(`mech`, [m.x0, m.y0, m.z0], [m.x1, m.y1, m.z1], { tone: "mid" }, { r: 0.6, steps: 2, bevel: 0.4, extra });
  disc("mech.magnet", G.frameAlong([side, 145.5, 96], [-1, 0, 0]), 0, 1.4, 2.4, { tone: "hi" });
  disc("mech.pivot", G.frameAlong([side, 146, 89], [-1, 0, 0]), 0, 0.8, 0.9, { tone: "lo" });
  box("mech.lever", [cx - 1, 141.5, 106], [cx + 1, 150, 107.6], { tone: "lo" });
  disc("door.socket", G.frameAlong([cx, 150, 112], [0, -1, 0]), 0, 3.4, 1.6, { tone: "mid" });
}

const CHUTE = { x0: -50, x1: -10, y0: 148, y1: 104, z0: 82, slope: Math.tan((30 * Math.PI) / 180) };
const chuteZ = (y) => CHUTE.z0 - CHUTE.slope * (CHUTE.y0 - y);
const CH_T = 0.8;
const cs = Math.cos((30 * Math.PI) / 180);
const sn = Math.sin((30 * Math.PI) / 180);
const chuteFloor = [[CHUTE.y0, chuteZ(CHUTE.y0)], [CHUTE.y1, chuteZ(CHUTE.y1)], [CHUTE.y1 + CH_T * sn, chuteZ(CHUTE.y1) - CH_T * cs], [CHUTE.y0 + CH_T * sn, chuteZ(CHUTE.y0) - CH_T * cs]];
board("chute.floor", chuteFloor, CHUTE.x0, CHUTE.x1, { tone: "mid" });
const wallOf = (h) => [[CHUTE.y0, chuteZ(CHUTE.y0)], [CHUTE.y0, chuteZ(CHUTE.y0) + h], [CHUTE.y1, chuteZ(CHUTE.y1) + h], [CHUTE.y1, chuteZ(CHUTE.y1)]];
board("chute.far", wallOf(6), CHUTE.x1, CHUTE.x1 + 0.7, { tone: "mid" });
board("chute.lip", wallOf(1.2), CHUTE.x0 - 0.7, CHUTE.x0, { tone: "hi" });
box("chute.tab", [CHUTE.x0 + 2, CHUTE.y0, chuteZ(CHUTE.y0) - 2.6], [CHUTE.x1 - 2, 150, chuteZ(CHUTE.y0) - CH_T * cs], { tone: "lo" });
for (const x of [CHUTE.x0 + 1, CHUTE.x1 - 3]) box("chute.leg", [x, 109, 8], [x + 1.4, 111, chuteZ(109 - CH_T * sn) - CH_T * cs], { tone: "lo" });

const SW_Y = 124;
const SWITCH = { x0: -54.4, x1: -50.7, y0: SW_Y - 2.6, y1: SW_Y + 2.6, z0: chuteZ(SW_Y) - 2.4, z1: chuteZ(SW_Y) + 3 };
box("coin.switch", [SWITCH.x0, SWITCH.y0, SWITCH.z0], [SWITCH.x1, SWITCH.y1, SWITCH.z1], { tone: "mid" }, { extra: Dots([at([SWITCH.x0, SW_Y - 1.4, SWITCH.z0 + 1]), at([SWITCH.x0, SW_Y + 1.4, SWITCH.z1 - 1])], { size: 0.4 }) });
box("coin.switch.bracket", [SWITCH.x1, SW_Y - 2.2, SWITCH.z0], [CHUTE.x0 - 0.7, SW_Y + 2.2, SWITCH.z0 + 1], { tone: "lo" });
const WIRE = { from: [SWITCH.x1, SW_Y, chuteZ(SW_Y) + 1.4], length: 13 };

const BOX = { x0: -58, x1: -16, y0: 62, y1: 104, z0: 8, z1: 30 };
const T = 0.7;
box("cash.floor", [BOX.x0, BOX.y0, BOX.z0], [BOX.x1, BOX.y1, BOX.z0 + T], { tone: "lo" });
box("cash.back", [BOX.x0, BOX.y0, BOX.z0 + T], [BOX.x1, BOX.y0 + T, BOX.z1], { tone: "mid" });
box("cash.far", [BOX.x1 - T, BOX.y0 + T, BOX.z0 + T], [BOX.x1, BOX.y1, BOX.z1], { tone: "mid" });
box("cash.near", [BOX.x0, BOX.y0 + T, BOX.z0 + T], [BOX.x0 + T, BOX.y1, BOX.z1], { tone: "mid" });
box("cash.front", [BOX.x0 + T, BOX.y1 - T, BOX.z0 + T], [BOX.x1 - T, BOX.y1, BOX.z1], { tone: "mid" });
box("cash.handle", [BOX.x0 - 1.6, 78, 22], [BOX.x0, 88, 24], { tone: "hi" });

const METER = { x0: -58, x1: -52, y0: 108, y1: 118, z0: 12, z1: 20 };
box("meter.foot", [-58, 106, 8], [-50, 120, 12], { tone: "lo" });
box("meter", [METER.x0, METER.y0, METER.z0], [METER.x1, METER.y1, METER.z1], { tone: "mid" }, { r: 0.6 });
const METER_FACE = { o: [METER.x0 - 0.02, 109.6, 18.4], ex: [0, 1, 0], ey: [0, 0, -1] };
{
  const m = planeMatrix(METER_FACE.o, METER_FACE.ex, METER_FACE.ey);
  put("meter.face", [METER.x0, 113, 16], `<g transform="${m}"><rect class="ac-window" x="0" y="0" width="6.8" height="4.8" rx="0.4"/><text class="ac-digits" data-part="meter" x="0.35" y="3.55" font-size="3" textLength="6.1" lengthAdjust="spacingAndGlyphs">004127</text></g>`, [record(A.box([METER.x0 - 0.05, 109.6, 13.6], [METER.x0, 116.4, 18.4], { name: "meter.face" }))], { bias: 0.3 });
}

const PCB = { y: 8, x0: -50, x1: 10, z0: 116, z1: 170 };
const px = (v) => PCB.x0 + v;
const pz = (v) => PCB.z0 + v;
const FACE_Y = PCB.y;
const BF = G.frameOf([0, FACE_Y, 0], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
for (const [x, z] of [[3, 3], [57, 3], [3, 51], [57, 51]]) disc("pcb.standoff", G.frameAlong([px(x), 4, pz(z)], [0, 1, 0]), 0, 3.2, 1, { tone: "lo" });
box("pcb.board", [PCB.x0, FACE_Y - 0.8, PCB.z0], [PCB.x1, FACE_Y, PCB.z1], { tone: "lo" }, { r: 0.6 });
const chip = (name, x, z, len, wid, tall = 1.2) => {
  const y1 = FACE_Y + tall;
  const pins = [];
  for (let i = 0.6; i < len - 0.3; i += 1.27) pins.push(at([px(x + i), FACE_Y, pz(z) - 0.25]), at([px(x + i), FACE_Y, pz(z + wid) + 0.25]));
  box(name, [px(x), FACE_Y, pz(z)], [px(x + len), y1, pz(z + wid)], { tone: "hi" }, { r: 0.15, steps: 1, extra: Dots(pins, { size: 0.22, tone: "lo" }) + Dots([at([px(x + 0.8), y1, pz(z + wid / 2)])], { size: 0.35, tone: "lo" }) });
};
chip("pcb.cpu", 4, 40, 10.4, 3);
for (let i = 0; i < 4; i++) chip("pcb.rom", 18 + i * 8.6, 45, 7.2, 3);
for (let i = 0; i < 3; i++) chip("pcb.ram", 4 + i * 6, 33, 4.6, 1.6);
for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) chip("pcb.logic", 24 + c * 5.6, 12 + r * 7.4, 4, 1.6);
chip("pcb.sound", 4, 22, 5.4, 3);
chip("pcb.video", 4, 12, 7.2, 3, 1.6);
box("pcb.crystal", [px(17), FACE_Y, pz(41)], [px(20), FACE_Y + 1.4, pz(42.6)], { tone: "hi" }, { r: 0.6, steps: 3 });
box("pcb.dips", [px(16), FACE_Y, pz(33)], [px(24), FACE_Y + 0.8, pz(35)], { tone: "mid" }, { extra: Dots(Array.from({ length: 8 }, (_, i) => at([px(16.5 + i), FACE_Y + 0.8, pz(34)])), { size: 0.25, tone: "hi" }) });
prism("pcb.heatsink", BF, rect(px(4), px(12), pz(3), pz(8)), 0, 4.2, { tone: "mid" }, { extra: Ln([5.6, 7.2, 8.8, 10.4].map((x) => path3([[px(x), FACE_Y + 4.2, pz(3)], [px(x), FACE_Y + 4.2, pz(8)]])).join(""), { tone: "lo" }) });
for (const [x, z, r, h] of [[50, 37.4, 1.6, 3.6], [56, 37.4, 1.2, 2.8], [16, 26, 1, 2.4], [18, 16, 1, 2.4]]) disc("pcb.cap", G.frameAlong([px(x), FACE_Y, pz(z)], [0, 1, 0]), 0, h, r, { tone: "hi" });
put("pcb.led", [px(54), FACE_Y + 0.4, pz(48)], `<g class="ac-led" data-led="pcb">${Dots([at([px(54), FACE_Y + 0.4, pz(48)])], { size: 0.9, tone: "hi" })}</g>`, [record(A.ball([px(54), FACE_Y + 0.4, pz(48)], 0.6, { name: "pcb.led" }))], { bias: 0.4 });
{
  const traces = [];
  const pads = [];
  const lane = (x0, z0, x1, z1, via) => {
    const pts = via ? [[x0, z0], [via, z0], [via, z1], [x1, z1]] : [[x0, z0], [x1, z0], [x1, z1]];
    traces.push(path3(pts.map(([x, z]) => [px(x), FACE_Y + 0.02, pz(z)])));
    pads.push(at([px(x0), FACE_Y + 0.02, pz(z0)]), at([px(x1), FACE_Y + 0.02, pz(z1)]));
  };
  lane(15, 41.4, 18, 39, 16.6);
  lane(26.6, 45, 29, 37);
  lane(35.2, 45, 37.6, 37);
  lane(9, 39, 9, 35);
  lane(15, 34.6, 24, 27.6, 20);
  lane(9.6, 25, 24, 23.2, 16);
  lane(11.4, 15, 24, 11.4, 14);
  lane(34, 9.4, 44, 4, 39);
  lane(50, 18, 54, 26);
  traces.push(path3([[px(58), FACE_Y + 0.02, pz(2)], [px(58), FACE_Y + 0.02, pz(52)]]));
  pads.push(at([px(58), FACE_Y + 0.02, pz(2)]), at([px(58), FACE_Y + 0.02, pz(52)]));
  put("pcb.traces", [px(30), FACE_Y + 0.05, pz(27)], Ln(traces.join(""), { tone: "faint" }) + Dots(pads, { size: 0.3, tone: "lo" }), [record(A.box([PCB.x0, FACE_Y, PCB.z0], [PCB.x1, FACE_Y + 0.05, PCB.z1], { name: "pcb.traces" }))], { bias: 0.05 });
}
const EDGE = { x0: PCB.x1, x1: PCB.x1 + 4.6, y0: 4.6, y1: 11, z0: 124, z1: 162 };
box("pcb.edge", [EDGE.x0, EDGE.y0, EDGE.z0], [EDGE.x1, EDGE.y1, EDGE.z1], { tone: "mid" }, { r: 0.5, extra: Ln(path3([[EDGE.x0 + 1, EDGE.y1, EDGE.z0], [EDGE.x0 + 1, EDGE.y1, EDGE.z1]]), { tone: "lo" }) });
const plugAt = (z) => [EDGE.x1, 7.8, z];
box("pcb.vplug", [px(6), 5.4, PCB.z1], [px(12), 10.4, PCB.z1 + 2.4], { tone: "mid" });

const FAN = { x: -18, z: 262, r: 12 };
const FANF = G.frameOf([FAN.x, 4, FAN.z], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
prism("fan.frame", FANF, rect(-13, 13, -13, 13), 0, 3.4, { tone: "mid" }, {
  extra: Dots([[-11, -11], [11, -11], [-11, 11], [11, 11]].map(([u, v]) => at([FAN.x + u, 7.4, FAN.z + v])), { size: 0.5, tone: "hi" }),
});
{
  const m = planeMatrix([FAN.x, 7.42, FAN.z], [1, 0, 0], [0, 0, -1]);
  const blades = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const pt = (r, da) => [r * Math.cos(a + da), r * Math.sin(a + da)].map((v) => f2(v)).join(" ");
    return `M${pt(3.6, 0)}Q${pt(8, 0.25)} ${pt(11, 0.12)}L${pt(11, 0.62)}Q${pt(7.6, 0.72)} ${pt(3.6, 0.7)}Z`;
  }).join("");
  const guard = [11.6, 8, 4.6].map((r) => `M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`).join("");
  const spokes = [0, 1, 2, 3].map((i) => `M${f2(3 * Math.cos(i * Math.PI / 2 + 0.4))} ${f2(3 * Math.sin(i * Math.PI / 2 + 0.4))}L${f2(11.6 * Math.cos(i * Math.PI / 2 + 0.4))} ${f2(11.6 * Math.sin(i * Math.PI / 2 + 0.4))}`).join("");
  put("fan.rotor", [FAN.x, 7.5, FAN.z], `<g transform="${m}"><circle class="ac-fan-hole" r="12"/><g data-part="fan"><path class="ac-blade" d="${blades}"/></g><circle class="ac-fan-hub" r="3.4"/><path class="ac-guard" d="${guard}${spokes}"/></g>`, [record(A.disc(FANF, 3.4, 3.5, 12, { name: "fan.rotor" }))], { bias: 0.2 });
}

box("psu.base", [-48, 10, 8], [-20, 40, 9.4], { tone: "lo" }, { extra: Dots([at([-46, 12, 9.4]), at([-22, 12, 9.4]), at([-46, 38, 9.4]), at([-22, 38, 9.4])], { size: 0.45 }) });
box("xfmr.core", [-46, 16, 9.4], [-22, 34, 30], { tone: "mid" }, {
  inner: Ln([12, 15, 18, 21, 24, 27].map((z) => k.sideSeam({ x: -46, y: 16, w: 24, d: 18, r: 0.4 }, z, P, 2)).join(""), { tone: "faint" }),
});
box("xfmr.coil", [-42, 34, 13], [-26, 37, 27], { tone: "hi" }, { r: 1.4, steps: 3 });
box("xfmr.coil.back", [-42, 13, 13], [-26, 16, 27], { tone: "hi" }, { r: 1.4, steps: 3 });
box("xfmr.terminals", [-40, 22, 30], [-28, 28, 32], { tone: "lo" }, { extra: Dots([-38, -35, -32, -29].map((x) => at([x, 25, 32])), { size: 0.45, tone: "hi" }) });
box("psu.case", [-12, 10, 8], [30, 40, 22], { tone: "mid" }, { bevel: 0.4, extra: Dots(k.dotGrid(-8, 13, 14, 8, 2.6, 22, P), { size: 0.35, tone: "lo" }) });
box("psu.strip", [-8, 40, 9], [26, 43, 14], { tone: "lo" }, { extra: Dots([-5, -1, 3, 7, 11, 15, 19, 23].map((x) => at([x, 43, 12.4])), { size: 0.45, tone: "hi" }) });
const PW = { x: 58.6, y0: 14, y1: 58, z0: 28, z1: 70 };
box("pw.plate", [PW.x, PW.y0, PW.z0], [XI, PW.y1, PW.z1], { tone: "lo" }, { extra: Dots([[PW.y0 + 2, PW.z0 + 2], [PW.y1 - 2, PW.z0 + 2], [PW.y0 + 2, PW.z1 - 2], [PW.y1 - 2, PW.z1 - 2]].map(([y, z]) => at([PW.x, y, z])), { size: 0.45, tone: "hi" }) });
box("relay", [PW.x - 7, 18, 52], [PW.x, 30, 64], { tone: "mid" }, { r: 0.6, steps: 2, extra: `<g class="ac-led" data-led="relay">${Dots([at([PW.x - 7, 27.4, 61])], { size: 0.7, tone: "hi" })}</g>` });
for (const z of [56, 62]) {
  box("fuse.holder", [PW.x - 2.6, 36, z - 1.6], [PW.x, 50, z + 1.6], { tone: "mid" }, { r: 1, steps: 3 });
  disc("fuse.cap", G.frameAlong([PW.x - 1.3, 50, z], [0, 1, 0]), 0, 2, 1.3, { tone: "hi" });
}
box("pw.strip", [PW.x - 3, 18, 34], [PW.x, 54, 39], { tone: "mid" }, { extra: Dots([21, 25, 29, 33, 37, 41, 45, 49].map((y) => at([PW.x - 3, y, 36.5])), { size: 0.45, tone: "hi" }) });
box("pw.filter", [PW.x - 6, 18, 42], [PW.x, 34, 49], { tone: "hi" }, { r: 0.8, steps: 2 });
const SV = { x: 58.6, y0: 16, y1: 52, z0: 98, z1: 120 };
box("service.plate", [SV.x, SV.y0, SV.z0], [XI, SV.y1, SV.z1], { tone: "lo" }, { extra: Dots([[SV.y0 + 2, SV.z0 + 2], [SV.y1 - 2, SV.z0 + 2], [SV.y0 + 2, SV.z1 - 2], [SV.y1 - 2, SV.z1 - 2]].map(([y, z]) => at([SV.x, y, z])), { size: 0.45, tone: "hi" }) });
box("service.toggle", [SV.x - 3, 20, 108], [SV.x, 26, 114], { tone: "mid" }, { r: 0.5, extra: Ln(path3([[SV.x - 3, 23, 111], [SV.x - 6, 23, 113.4]]), { tone: "hi", free: "end" }) });
disc("service.button.ring", G.frameAlong([SV.x, 33, 111], [-1, 0, 0]), 0, 1, 3, { tone: "mid" });
disc("service.button", G.frameAlong([SV.x - 1, 33, 111], [-1, 0, 0]), 0, 1.6, 2.1, { tone: "hi" });
disc("service.pot", G.frameAlong([SV.x, 44, 111], [-1, 0, 0]), 0, 1.6, 2.6, { tone: "mid" });
{
  const KF = G.frameAlong([SV.x - 1.6, 44, 111], [-1, 0, 0]);
  disc("service.knob", KF, 0, 2.6, 2.2, { tone: "hi" }, { extra: Faded(G.ribsOf(KF, 0, 2.6, 2.2, 24, P, { fade: [0.1, 0.55], seams: true }), { tone: "lo" }) + Ln(path3([[SV.x - 4.25, 44, 111], [SV.x - 4.25, 45.6, 112.2]]), { tone: "hi", free: "end" }) });
}
disc("cord.grip", G.frameAlong([-30, 4, 22], [0, 1, 0]), 0, 2, 2.6, { tone: "mid" });
box("outlet", [-40, 4, 330], [-10, 8, 338], { tone: "mid" }, { extra: Dots([-34, -25, -16].map((x) => at([x, 8, 334])), { size: 0.5, tone: "lo" }) });
put("back.vents", [20, 4.1, 300], Ln(Array.from({ length: 5 }, (_, i) => path3([[8 + i * 9, 4.05, 290], [13 + i * 9, 4.05, 290], [13 + i * 9, 4.05, 314], [8 + i * 9, 4.05, 314]], true)).join(""), { tone: "faint" }), [record(A.box([8, 4, 290], [50, 4.1, 314], { name: "back.vents" }))], { bias: 0.1 });

const PLUG = { x0: -55, x1: -43, y0: 147.2, y1: 150.4, z0: 173.2, z1: 176.8 };
box("loom.plug", [PLUG.x0, PLUG.y0, PLUG.z0], [PLUG.x1, PLUG.y1, PLUG.z1], { tone: "mid" }, { r: 0.4 });
const plugTop = 192.1 - (148 - 135.24) * ((192.1 - 181.1) / (177.24 - 135.24));
box("loom.plug.bracket", [-51, 148, PLUG.z1], [-47.6, 149, plugTop], { tone: "lo" });
cable("loom", [[PLUG.x1, 148.8, 175], [46, 148.8, 175], [52, 146, 168], [52, 146, 146], [52, 20, 146], [28, 7.8, 146], plugAt(146)], 1.3, { tone: "mid", bend: 6, shells: [false, true], rings: { pitch: 1.1, twist: 0.8, cross: true, fade: [0.1, 0.55] } });
const LANES = { up: [-49, 175.8], left: [-53.6, 175], right: [-44.4, 175], down: [-50.8, 174.2] };
STICK_DATA.switches.forEach((sw) => {
  const tab = G.add3(sw.c, G.mul3(CPN, -2));
  const [x, z] = LANES[sw.id];
  const route = sw.id === "down" ? [tab, [tab[0], tab[1], z], [x, tab[1] - 3, z], [x, PLUG.y1, z]] : [tab, [tab[0], tab[1], z], [x, PLUG.y1, z]];
  cable(`wire.stick.${sw.id}`, route, 0.25, { tone: "lo", bend: 1.2 });
});
const SWX = (SWITCH.x0 + SWITCH.x1) / 2;
cable("wire.coin", [[SWX + 0.9, SW_Y, SWITCH.z0], [SWX + 0.9, SW_Y, 12.6], [50, SW_Y, 12.6], [50, 66, 12.6], [50, 66, 128], [50, 20, 128], [28, 7.8, 128], plugAt(128)], 0.5, { tone: "mid", bend: 3, shells: [false, true] });
cable("wire.meter", [[METER.x0 + 3, METER.y0 + 5, METER.z1], [METER.x0 + 3, METER.y0 + 5, 40], [SWX - 0.9, SW_Y - 1, 52], [SWX - 0.9, SW_Y, SWITCH.z0]], 0.4, { tone: "lo", bend: 3 });
cable("cable.power", [[-1, 43, 12.4], [-1, 50, 12.4], [44, 50, 12.4], [54, 62, 12.4], [54, 62, 136], [54, 20, 136], [28, 7.8, 136], plugAt(136)], 0.7, { tone: "mid", bend: 5, shells: [false, true] });
cable("wire.service", [[SV.x, 30, SV.z0 + 1.6], [56.6, 30, SV.z0 + 1.6], [56.6, 13, SV.z0 + 1.6], [56.6, 13, 141.4], [30, 7.8, 141.4], plugAt(141.4)], 0.4, { tone: "lo", bend: 3, shells: [false, true] });
cable("cable.mains", [[PW.x - 6, 26, 45.5], [46, 26, 45.5], [46, 26, 15], [30, 26, 15]], 0.6, { tone: "lo", bend: 4 });
cable("cord.ac", [[-30, 6, 22], [-30, 13, 22]], 0.9, { tone: "mid", bend: 3 });

const SPK_BACK = G.add3(SPK_C, G.mul3(SPK_N, 3.8));
cable("cable.speaker", [SPK_BACK, G.add3(SPK_BACK, G.mul3(SPK_N, 0.6)), [22, 104, 316.6], [22, 7.8, 316.6], [22, 7.8, 158], plugAt(158)], 0.4, { tone: "lo", bend: 3 });
const VPLUG = chPoint(59, 39, 3);
cable("cable.video", [[px(9), 7.9, PCB.z1 + 2.4], [px(9), 7.9, 184], [-52, 36, 192], [-52, VPLUG[1], VPLUG[2]], VPLUG], 0.6, { tone: "mid", bend: 5 });
const flyTop = chPoint(51, 18, 4);
const capTop = G.add3(anodeAt, G.mul3(anodeN, 2.2));
cable("lead.anode", [flyTop, G.add3(flyTop, G.mul3(bd, -6)), G.add3(capTop, G.mul3(anodeN, 6)), capTop], 0.8, { tone: "hi", bend: 5 });
const NPLUG = chPoint(59.5, 20.5, 3);
cable("cable.neck", [monPoint(-4, 4, 91), monPoint(-4, 4, 94), monPoint(-30, 16, 94), G.add3(NPLUG, [-5, 0, 0]), NPLUG], 0.45, { tone: "lo", bend: 3 });

const OPEN = BEZEL_OPEN;
const FACE_OFF = -5;
const bezelPt = (u, w, off = 0) => G.add3(G.add3(G.add3(C3, [u, 0, 0]), G.mul3(bd, w)), G.mul3(NB, off));
const bezelMatrix = (off) => planeMatrix(bezelPt(0, 0, off), [1, 0, 0], bd);
const roundRect = (u0, u1, w0, w1, r, steps = 5) => k.roundedPlan({ x: u0, y: w0, w: u1 - u0, d: w1 - w0, r }, steps);
const openRing = roundRect(-OPEN.u, OPEN.u, -OPEN.w, OPEN.w, OPEN.r);
const flat = (ring) => `M${ring.map(([u, w]) => `${f2(u)} ${f2(w)}`).join("L")}Z`;
const HALF_LEN = 57;
const bezelFace = `M-${XI} ${-HALF_LEN}H${XI}V${HALF_LEN}H-${XI}Z` + flat([...openRing].reverse());
const recess = [];
{
  const ring = openRing;
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const [a, b] = [ring[i], ring[(i + 1) % n]];
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const inward = G.unit3(G.add3(G.mul3([1, 0, 0], -mid[0]), G.mul3(bd, -mid[1])));
    const along = G.unit3(G.add3(G.mul3([1, 0, 0], b[0] - a[0]), G.mul3(bd, b[1] - a[1])));
    let normal = G.cross3(along, NB);
    if (G.dot3(normal, inward) < 0) normal = G.mul3(normal, -1);
    if (G.dot3(normal, V) <= 0) continue;
    const quad = [bezelPt(a[0], a[1], -1), bezelPt(b[0], b[1], -1), bezelPt(b[0], b[1], FACE_OFF), bezelPt(a[0], a[1], FACE_OFF)];
    recess.push({ tone: G.toneOf(normal, P), d: path3(quad, true) });
  }
}
const openClip = path3(openRing.map(([u, w]) => bezelPt(u, w, -1)), true);
const faceClip = path3(roundRect(-33, 33, -41, 41, 7).map(([u, w]) => bezelPt(u, w, FACE_OFF)), true);
const screenSvg = SCREEN.svg();
const bezelItem = [
  `<clipPath id="ac-open"><path d="${openClip}"/></clipPath>`,
  `<clipPath id="ac-face"><path d="${faceClip}"/></clipPath>`,
  `<g clip-path="url(#ac-open)">`,
  `<path class="ac-glass" data-part="glass" d="${faceClip}"/>`,
  `<g clip-path="url(#ac-face)"><g transform="${bezelMatrix(FACE_OFF)}"><g data-part="screen" class="ac-screen">${screenSvg}</g></g></g>`,
  ...recess.map((q) => `<path class="iso-shade" data-shade="${Math.min(3, q.tone)}" d="${q.d}"/>`),
  `</g>`,
  `<g transform="${bezelMatrix(-1)}"><path class="ac-bezel" d="${bezelFace}"/><path class="iso-line" data-tone="lo" d="${flat(openRing)}"/>`,
  `<path class="iso-line" data-tone="faint" d="${flat(roundRect(-OPEN.u - 3, OPEN.u + 3, -OPEN.w - 3, OPEN.w + 3, OPEN.r + 3))}"/>`,
  `<path class="iso-line" data-tone="lo" data-free="" d="M-18 46H18M-12 49.6H12M-15 53.2H15"/></g>`,
].join("");
const bezelSection = [[0, -HALF_LEN], [0, HALF_LEN], [-1.6, HALF_LEN], [-1.6, -HALF_LEN]];
const BZF = G.frameOf(bezelPt(0, 0, 0), [1, 0, 0], NB, bd);
{
  const shape = record(A.prism(BZF, [[-1.6, -HALF_LEN], [0, -HALF_LEN], [0, HALF_LEN], [-1.6, HALF_LEN]], -XI, XI, { name: "bezel" }));
  const glassEdge = S(prismPaths(BZF, bezelSection, -XI, XI), { tone: "lo", flat: true });
  put("bezel", bezelPt(0, 0, 0), `<g class="ac-bezel-solid">${glassEdge}</g>${bezelItem}<path class="ac-glare" d="${path3([bezelPt(-24, -50, 0.05), bezelPt(-6, -50, 0.05), bezelPt(26, 50, 0.05), bezelPt(8, 50, 0.05)], true)}"/>`, [shape], { bias: 1 });
}
A.settle(R, P);
R.items.sort((a, b) => a.key - b.key);

const indexOf = (name) => R.items.findIndex((item) => item.name === name);
const slots = new Map();
slots.set(Math.max(indexOf("chute.floor"), indexOf("chute.far")), `<g data-part="coin-chute"></g><g data-part="wire">${Ln(path3([WIRE.from, G.add3(WIRE.from, [WIRE.length, 0, 0])]), { tone: "hi", free: "end" })}</g>`);
slots.set(Math.max(indexOf("cash.floor"), indexOf("cash.back"), indexOf("cash.far")), `<g data-part="pile"></g><g data-part="coin-fall"></g>`);
const groups = R.items.map((item, index) => `<g class="it" data-name="${item.name}"${item.attrs ?? ""}>${item.svg}</g>${slots.get(index) ?? ""}`);

const trayF = G.frameOf([TRAY.x, TRAY.y, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const tray = S(G.lathe([[0, 0], [0, 9], [1.6, 9], [1.6, 7.6], [0.8, 7.2]], trayF, P, { steps: 48 }), { tone: "lo" });
const stack = Array.from({ length: STACK }, (_, i) => `<g data-stack="${i}">${PARTS.coin([TRAY.x, TRAY.y, stackTop(i) + 0.2], [0, 0, 1], 0, { lit: false })}</g>`).join("");

const LABEL_TEXT =
  "An upright arcade cabinet on a bench with its left side panel off: a CRT turned on its side behind the tilted glass, a marquee lamp and speaker above, a control panel with a joystick and four buttons whose microswitches hang below it, a coin door with two coin mechs, a coin switch, a meter and a cash box, the game board on the far wall, and the power supply on the floor. A stack of quarters sits on a tray on the bench.";
const svg = k.figureSvg({
  width: W,
  height: H,
  label: LABEL_TEXT,
  body: [...back, `<g data-part="tray">${tray}${stack}</g>`, `<g class="ac-cab">${groups.join("")}</g>`, `<g data-part="coin-fly"></g>`, `<g data-part="pulse"></g>`],
});

const DATA = {
  P,
  V,
  stick: STICK_DATA,
  tray: { x: TRAY.x, y: TRAY.y, top: stackTop(STACK - 1) + 0.2, step: COIN_STEP, count: STACK },
  slot: { x: ENTRIES[0], y: FY + 3.8, z: (SLOT_Z[0] + SLOT_Z[1]) / 2 },
  mech: MECH(ENTRIES[0]),
  chute: { ...CHUTE, slope: CHUTE.slope },
  wire: WIRE,
  box: BOX,
  meterFace: METER_FACE,
  screen: { off: FACE_OFF },
  routes: Object.fromEntries(["wire.coin", "cable.video", "cable.power", "loom"].map((name) => [name, R.routes.find((r) => r.name === name).points.map((p) => at(p).map(f2))])),
  meterMatrix: planeMatrix(METER_FACE.o, METER_FACE.ex, METER_FACE.ey),
};

const CSS = readFileSync(join(HERE, "arcade-cabinet.css"), "utf8");
const latheSource = readFileSync(join(HERE, "..", "..", "kit", "lathe.mjs"), "utf8")
  .replace(/^import .*$/m, "")
  .replace(/^export /gm, "");
const latheScript = `const G = (() => {${latheSource}\nreturn { viewOf, scaleOf, frameAlong, frameOf, pointOf, disc, sphereOf, prismOf, circleOf, arcOf, dot3, add3, sub3, mul3, unit3, cross3, len3, lightOf, toneOf, radialOf };})();\n`;
const partsScript = readFileSync(join(HERE, "parts.mjs"), "utf8").replace(/^export /gm, "");
const screenScript = readFileSync(join(HERE, "screen.mjs"), "utf8").replace(/^export /gm, "");
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", JSON.stringify(DATA));

const body =
  `<style>${CSS}</style>` +
  k.plateHtml({
    fig: "Fig 4",
    title: "Upright cabinet, side off",
    hint: "C or click the quarters · ← → · space",
    readout: "off · 0 credits",
    keys: [
      { mark: "lit", label: "The picture: drawn in the plane of the CRT behind the tilted glass" },
      { mark: "raised", label: "Coin path: slot, mech, switch wire, meter, cash box" },
      { mark: "edge", label: "Harness from the joystick, buttons and coin switch to the board's edge connector" },
    ],
    caption:
      "An upright cabinet in the style of 1981, 178 cm tall, with the left side panel off. Drop a quarter (24.26 mm) in the left slot: the mech checks it and lets it fall 27 cm past the coin-switch wire into the open cash box. The switch pulses the meter and the board's coin line, and on this machine it also latches the power relay, so the first coin wakes the cabinet: the marquee strikes, the CRT's heater warms for about two seconds, the board runs its RAM and ROM self-test and the attract mode starts. The monitor lies on its side for a vertical game, 224 × 288 pixels on a 15.734 kHz raster, so its scan lines run up and down the glass and it collapses to a vertical line when switched off. Move the stick to see the actuator close a microswitch under the panel.",
    body: `${existsSync(join(HERE, "arcade-cabinet-poster-a4.pdf")) ? pdfButton("arcade-cabinet-poster-a4.pdf") : ""}<div class="iso-stage ac-stage" tabindex="0" role="group" aria-label="Arcade cabinet. Press C or click the quarters to insert a coin; left and right arrows move the joystick; space presses the fire button; Escape switches the cabinet off.">${svg}<span class="ac-sr" role="status" aria-live="polite" data-status></span></div>`,
  });

const page = k.pageHtml({ title: "Arcade cabinet", theme: THEME, body, script: kitScript() + latheScript + partsScript + screenScript + LIVE, width: 650 });
const name = THEME === "light" ? "arcade-cabinet-light.html" : "arcade-cabinet.html";
writeFileSync(join(HERE, name), page);
console.log("wrote", name, `${(page.length / 1024).toFixed(0)} KB`, `${R.items.length} items`, `scale ${KS.toFixed(3)}`, `${CABLES.length} cables`);

A.auditOrExit(R, P, {});
```

### examples/arcade-cabinet/live.js

```js

const D = __DATA__;
const P = D.P;
const K = { iso, pathOf, solidSvg, lineSvg, dotsSvg };
const PARTS = makeParts(K, G, P, { stick: D.stick });
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const $ = (sel) => svg.querySelector(sel);
const $$ = (sel) => [...svg.querySelectorAll(sel)];
const at = (p) => iso(p, P);
const readout = document.querySelector("[data-readout]");
const status = document.querySelector("[data-status]");
const still = matchMedia("(prefers-reduced-motion: reduce)");

const el = {
  upper: $('[data-part="stick-upper"]'),
  lower: $('[data-part="stick-lower"]'),
  wire: $('[data-part="wire"]'),
  fall: $('[data-part="coin-fall"]'),
  chute: $('[data-part="coin-chute"]'),
  fly: $('[data-part="coin-fly"]'),
  pile: $('[data-part="pile"]'),
  screen: $('[data-part="screen"]'),
  raster: $('[data-part="raster"]'),
  dot: $('[data-part="dot"]'),
  test: $('[data-mode="test"]'),
  attract: $('[data-mode="attract"]'),
  steps: $$("[data-step]"),
  formation: $('[data-part="formation"]'),
  aliens: $$("[data-alien]"),
  ship: $('[data-part="ship"]'),
  shot: $('[data-part="shot"]'),
  boom: $('[data-part="boom"]'),
  score: $('[data-part="score"]'),
  insert: $('[data-part="insert"]'),
  start: $('[data-part="start"]'),
  credit: $('[data-part="credit"]'),
  meter: $('[data-part="meter"]'),
  glass: $('[data-part="glass"]'),
  stack: $$("[data-stack]"),
  fire: $('[data-button="fire"]'),
  p1: $('[data-button="p1"]'),
  lamps: $$(".ac-lamp"),
  leds: $$(".ac-led"),
  marquee: $$('[data-name="marquee.tube"], [data-name="marquee.plexi"], .ac-marquee'),
};
const routes = {};
for (const g of $$("[data-route]")) (routes[g.dataset.route] ??= []).push(g);
for (const list of Object.values(routes)) list.sort((a, b) => a.dataset.chunk - b.dataset.chunk);

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

const GRAV = 1962;
const FLY = 0.9;
const INSERT = 0.34;
const MECH = 0.42;
const DROP_FROM = D.mech.z0 + PARTS.COIN_R;
const FLOOR = D.box.z0 + 0.7 + PARTS.COIN_T / 2;
const HEATER = 2.2;
const TEST = [1.0, 1.7, 2.3, 2.8];
const ATTRACT_AT = 3.6;
const HKHZ = 15.734;

const state = {
  power: 0,
  powerAt: -99,
  offAt: -99,
  credits: 0,
  meter: 4127,
  coins: [],
  pile: 0,
  stack: D.tray.count,
  stick: { x: 0, target: 0 },
  fire: 0,
  fireHeld: 0,
  pulses: [],
  wire: { x: 0, v: 0, push: 0 },
  game: null,
  clock: 0,
};

function newGame() {
  return { step: 0, dir: 1, offset: 0, frame: 0, alive: D_FORMATION.map(() => true), shipX: 112, shot: null, boom: null, score: 0, cool: 1.2, userAt: -99, respawn: 0 };
}
const D_FORMATION = SCREEN.FORMATION;

const STACK_AT = (n) => [D.tray.x, D.tray.y, 1.6 + (n - 1) * D.tray.step + 0.2];
const SLOT_OUT = [D.slot.x, D.slot.y + 9, D.slot.z];
const SLOT_IN = [D.slot.x, D.slot.y - 12, D.slot.z];
const CH = D.chute;
const SN = 0.5;
const CS = Math.sqrt(3) / 2;
const chuteZ = (y) => CH.z0 - CH.slope * (CH.y0 - y);
const ROLL_FROM = D.mech.y0;
const ROLL_A = (2 / 3) * GRAV * SN;
const ROLL_LEN = (ROLL_FROM - CH.y1) / CS;
const T_ROLL = Math.sqrt((2 * ROLL_LEN) / ROLL_A);
const V_END = ROLL_A * T_ROLL;
const END = [D.slot.x, CH.y1 - PARTS.COIN_R * SN, chuteZ(CH.y1) + PARTS.COIN_R * CS];
const EDGE_Z = FLOOR + PARTS.COIN_R;
const T_DROP = (-V_END * SN + Math.sqrt((V_END * SN) ** 2 + 2 * GRAV * (END[2] - EDGE_Z))) / GRAV;
const LAND_Y = END[1] - V_END * CS * T_DROP;
function insertCoin() {
  if (state.stack <= 0) state.stack = D.tray.count;
  const from = STACK_AT(state.stack);
  state.stack--;
  showStack();
  state.coins.push({ t: 0, from, landAt: pileSpot(state.pile + state.coins.length), switched: false, landed: false });
  run();
}
function pileSpot(i) {
  const a = i * 2.39996;
  const r = Math.min(5, 1.1 * Math.sqrt(i));
  const lo = D.box.y0 + 0.7 + PARTS.COIN_R + 0.3;
  const hi = D.box.y1 - 0.7 - PARTS.COIN_R - 0.3;
  return [D.slot.x + Math.cos(a) * r * 1.2, Math.max(lo, Math.min(hi, LAND_Y + Math.sin(a) * r)), FLOOR + Math.floor(i / 12) * PARTS.COIN_T];
}
function coinPose(c) {
  let t = c.t;
  if (t < FLY) {
    const s = smooth(0, 1, t / FLY);
    const mid = [(c.from[0] + SLOT_OUT[0]) / 2, (c.from[1] + SLOT_OUT[1]) / 2, Math.max(c.from[2], SLOT_OUT[2]) + 26];
    const a = lerp3(c.from, mid, s);
    const b = lerp3(mid, SLOT_OUT, s);
    const p = lerp3(a, b, s);
    const turn = smooth(0.15, 0.85, t / FLY);
    return { layer: "fly", p, axis: norm(lerp3([0, 0, 1], [1, 0, 0], turn)), spin: s * 7 };
  }
  t -= FLY;
  if (t < INSERT) return { layer: "fly", clip: "door", p: lerp3(SLOT_OUT, SLOT_IN, smooth(0, 1, t / INSERT)), axis: [1, 0, 0], spin: 7 };
  t -= INSERT;
  if (t < MECH) return { layer: "none", stage: "mech" };
  t -= MECH;
  if (t < T_ROLL) {
    const s = 0.5 * ROLL_A * t * t;
    const y = ROLL_FROM - s * CS;
    const p = [D.slot.x, y - PARTS.COIN_R * SN, chuteZ(y) + PARTS.COIN_R * CS];
    return { layer: "chute", clip: p[1] + PARTS.COIN_R > D.mech.y0 ? "mech" : null, p, axis: [1, 0, 0], spin: 7 + s / PARTS.COIN_R, stage: "roll" };
  }
  t -= T_ROLL;
  const land = c.landAt;
  if (t < T_DROP) {
    const share = t / T_DROP;
    const p = [END[0] + (land[0] - END[0]) * share, END[1] - V_END * CS * t, END[2] - V_END * SN * t - 0.5 * GRAV * t * t];
    p[1] = END[1] + (land[1] - END[1]) * share;
    return { layer: "fall", p, axis: [1, 0, 0], spin: 7 + ROLL_LEN / PARTS.COIN_R + t * 20, stage: "drop" };
  }
  const tl = t - T_DROP;
  const tip = smooth(0, 0.16, tl);
  const lie = [land[0], land[1], land[2] + PARTS.COIN_R * (1 - tip)];
  return { layer: "fall", p: lie, axis: norm(lerp3([1, 0, 0], [0, 0, 1], tip)), spin: 7, settled: tl > 0.22, stage: "drop" };
}

const CLIP_DOOR = (() => {
  const a = at([D.slot.x, D.slot.y, -100]);
  const b = at([D.slot.x, D.slot.y, 300]);
  return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${b[0] + 400} ${b[1]}L${a[0] + 400} ${a[1]}Z`;
})();
const CLIP_MECH = (() => {
  const a = at([D.slot.x, D.mech.y0, -100]);
  const b = at([D.slot.x, D.mech.y0, 300]);
  return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${b[0] - 400} ${b[1]}L${a[0] - 400} ${a[1]}Z`;
})();
svg.querySelector("defs") || svg.insertAdjacentHTML("afterbegin", "<defs></defs>");
svg.querySelector("defs").insertAdjacentHTML("beforeend", `<clipPath id="ac-clip-door"><path d="${CLIP_DOOR}"/></clipPath><clipPath id="ac-clip-mech"><path d="${CLIP_MECH}"/></clipPath>`);

function drawCoins() {
  const out = { fly: "", chute: "", fall: "" };
  for (const c of state.coins) {
    const pose = coinPose(c);
    if (pose.layer === "none") continue;
    const coin = PARTS.coin(pose.p, pose.axis, pose.spin);
    out[pose.layer] += pose.clip ? `<g clip-path="url(#ac-clip-${pose.clip})">${coin}</g>` : coin;
  }
  for (const key of ["fly", "chute", "fall"]) if (el[key].innerHTML !== out[key]) el[key].innerHTML = out[key];
}
function showStack() {
  el.stack.forEach((g, i) => (g.style.display = i < state.stack ? "" : "none"));
}
function drawPile() {
  let out = "";
  for (let i = 0; i < state.pile; i++) out += PARTS.coin(pileSpot(i), [0, 0, 1], i * 1.7, { lit: false });
  el.pile.innerHTML = out;
}

function wireStep(dt, push) {
  const w = state.wire;
  if (push > w.x) {
    w.x = push;
    w.v = 0;
  } else {
    const k = 900;
    const c = 9;
    for (let i = 0; i < 4; i++) {
      const h = dt / 4;
      w.v += (-k * w.x - c * w.v) * h;
      w.x += w.v * h;
    }
    if (Math.abs(w.x) < 1e-3 && Math.abs(w.v) < 1e-2) (w.x = 0), (w.v = 0);
  }
  const from = D.wire.from;
  const angle = Math.atan2(w.x, D.wire.length);
  const tip = [from[0] + D.wire.length * Math.cos(angle), from[1], from[2] - D.wire.length * Math.sin(angle)];
  el.wire.innerHTML = lineSvg(pathOf([at(from), at(tip)]), { tone: w.x > 0.3 ? "lit" : "hi", free: "end" });
  return w.x !== 0;
}
function wirePush() {
  let push = 0;
  const wz = D.wire.from[2];
  const wy = D.wire.from[1];
  for (const c of state.coins) {
    const pose = coinPose(c);
    if (pose.stage !== "roll") continue;
    const dy = wy - pose.p[1];
    if (Math.abs(dy) >= PARTS.COIN_R) continue;
    const low = pose.p[2] - Math.sqrt(PARTS.COIN_R ** 2 - dy * dy);
    push = Math.max(push, Math.min(1.2, wz - low));
  }
  return Math.max(0, push) * (D.wire.length / (D.slot.x - D.wire.from[0]));
}
function pulse(route, delay = 0, seconds = 0.5) {
  if (!routes[route]) return;
  state.pulses.push({ route, t: -delay, seconds });
}
function drawPulses(dt) {
  const hot = new Set();
  state.pulses = state.pulses.filter((p) => {
    p.t += dt;
    if (p.t < 0) return true;
    const list = routes[p.route];
    const at = (p.t / p.seconds) * (list.length + 1);
    list.forEach((g, i) => Math.abs(i - at + 0.5) < 1.1 && hot.add(g));
    return p.t < p.seconds * 1.25;
  });
  for (const list of Object.values(routes)) for (const g of list) g.toggleAttribute("data-hot", hot.has(g));
  return state.pulses.length > 0;
}

function setPower(on) {
  if (!!on === !!state.power) return;
  state.power = on ? 1 : 0;
  if (on) {
    state.powerAt = state.clock;
    state.game = newGame();
  } else {
    state.offAt = state.clock;
    state.credits = 0;
  }
  el.leds.forEach((g) => g.toggleAttribute("data-on", !!on));
  el.lamps.forEach((g) => g.toggleAttribute("data-on", !!on));
  status.textContent = on ? "Coin accepted. The cabinet wakes and the CRT warms up." : "Switched off.";
  run();
}
function marqueeLevel(t) {
  if (!state.power) return 0;
  if (t < 0.06) return 0;
  if (t < 0.12) return 1;
  if (t < 0.24) return 0;
  if (t < 0.3) return 1;
  if (t < 0.42) return 0.2;
  return 1;
}
function picture() {
  const t = state.clock - state.powerAt;
  const off = state.clock - state.offAt;
  let bright = 0;
  let sx = 1;
  let sy = 1;
  let dot = 0;
  let mode = "none";
  if (state.power) {
    bright = smooth(0.9, HEATER + 0.4, t);
    mode = t < ATTRACT_AT ? (t > 0.9 ? "test" : "none") : t < ATTRACT_AT + 0.08 ? "none" : "attract";
  } else if (off < 1.2 && state.offAt > 0) {
    bright = 1;
    mode = state.lastMode;
    if (off < 0.09) sx = 1 - 0.99 * smooth(0, 0.09, off);
    else if (off < 0.26) (sx = 0.01), (sy = 1 - smooth(0.09, 0.26, off));
    else (sx = 0), (sy = 0);
    dot = off < 0.2 ? 0 : 1 - smooth(0.26, 1.1, off);
  }
  if (state.power) state.lastMode = mode;
  el.raster.setAttribute("transform", `scale(${Math.max(sx, 0.001).toFixed(3)} ${Math.max(sy, 0.004).toFixed(3)})`);
  el.raster.style.opacity = (sx === 0 ? 0 : bright).toFixed(3);
  el.dot.style.opacity = dot.toFixed(3);
  el.test.style.display = mode === "test" ? "" : "none";
  el.attract.style.display = mode === "attract" ? "" : "none";
  el.steps.forEach((s, i) => (s.style.display = t > TEST[i] ? "" : "none"));
  el.glass.toggleAttribute("data-on", bright > 0.05 && sx > 0);
  const m = marqueeLevel(t);
  el.marquee.forEach((g) => g.toggleAttribute("data-on", m > 0.5));
  return { mode, t, busy: state.power ? t < ATTRACT_AT + 0.2 : off < 1.2 };
}

const SHOT_SPEED = 220;
function gameStep(dt, mode) {
  const g = state.game;
  if (!g || mode !== "attract") return;
  g.step += dt;
  if (g.step > 0.32) {
    g.step = 0;
    g.offset += g.dir * 2;
    if (Math.abs(g.offset) >= 16) g.dir = -g.dir;
    g.frame = 1 - g.frame;
    el.formation.setAttribute("transform", `translate(${g.offset} 0)`);
    for (const a of el.aliens) {
      a.children[0].style.display = g.frame ? "none" : "";
      a.children[1].style.display = g.frame ? "" : "none";
    }
  }
  const user = state.clock - g.userAt < 3;
  if (user) g.shipX += state.stick.x * 420 * dt;
  else {
    const live = D_FORMATION.map((a, i) => (g.alive[i] ? a.x + 5 + g.offset : null)).filter((x) => x !== null);
    const target = live.length ? live[Math.floor((state.clock * 0.37) % live.length)] : 112;
    g.shipX += Math.max(-50 * dt, Math.min(50 * dt, target - g.shipX));
  }
  g.shipX = Math.max(14, Math.min(210, g.shipX));
  el.ship.setAttribute("transform", `translate(${g.shipX.toFixed(1)} ${SCREEN.SHIP_Y})`);
  g.cool -= dt;
  if (!g.shot && ((state.fire > 0 && user) || (!user && g.cool < 0))) {
    g.shot = { x: Math.round(g.shipX), y: SCREEN.SHIP_Y - 6 };
    g.cool = 0.9 + Math.random() * 0.8;
  }
  if (g.shot) {
    g.shot.y -= SHOT_SPEED * dt;
    let hit = -1;
    D_FORMATION.forEach((a, i) => {
      if (!g.alive[i] || hit >= 0) return;
      const x = a.x + g.offset;
      if (g.shot.x >= x && g.shot.x <= x + 10 && g.shot.y <= a.y + 8 && g.shot.y + 5 >= a.y) hit = i;
    });
    if (hit >= 0) {
      g.alive[hit] = false;
      el.aliens[hit].style.display = "none";
      const a = D_FORMATION[hit];
      g.boom = { x: a.x + g.offset, y: a.y, t: 0.22 };
      g.score += a.kind === "eye" ? 30 : 10;
      el.score.setAttribute("d", SCREEN.text(String(g.score).padStart(5, "0"), 16, 20));
      g.shot = null;
    } else if (g.shot.y < 30) g.shot = null;
  }
  el.shot.style.display = g.shot ? "" : "none";
  if (g.shot) el.shot.setAttribute("transform", `translate(${g.shot.x} ${g.shot.y.toFixed(1)})`);
  if (g.boom) {
    g.boom.t -= dt;
    el.boom.style.display = g.boom.t > 0 ? "" : "none";
    el.boom.setAttribute("transform", `translate(${g.boom.x} ${g.boom.y})`);
    if (g.boom.t <= 0) g.boom = null;
  }
  if (g.alive.every((a) => !a)) {
    g.respawn += dt;
    if (g.respawn > 1.2) {
      g.respawn = 0;
      g.alive = g.alive.map(() => true);
      el.aliens.forEach((a) => (a.style.display = ""));
    }
  }
  const blink = Math.floor(state.clock / 0.5) % 2 === 0;
  el.insert.style.display = !state.credits && blink ? "" : "none";
  el.start.style.display = state.credits && blink ? "" : "none";
  el.p1?.toggleAttribute("data-blink", state.credits > 0 && blink);
}
let creditShown = -1;
function showCredit() {
  if (creditShown === state.credits) return;
  creditShown = state.credits;
  el.credit.setAttribute("d", SCREEN.text(`CREDIT ${Math.min(9, state.credits)}`, 120, 274));
}

const TILT = 0.21;
let stickShown = null;
function stickStep(dt, calm) {
  const s = state.stick;
  const before = s.x;
  s.x = calm ? s.target : s.x + (s.target - s.x) * (1 - Math.exp(-dt / 0.05));
  if (Math.abs(s.x - s.target) < 1e-3) s.x = s.target;
  const key = s.x.toFixed(3);
  if (key !== stickShown) {
    stickShown = key;
    el.upper.innerHTML = PARTS.stickUpper(s.x * TILT, 0);
    el.lower.innerHTML = PARTS.stickLower(s.x * TILT, 0);
  }
  return s.x !== s.target || before !== s.x;
}
const firePush = axisVector(P, D.stick.nc.map((v) => -v * 1.1));
function fireStep(dt) {
  state.fireHeld = Math.max(0, state.fireHeld - dt);
  const want = state.fireHeld > 0 ? 1 : 0;
  state.fire += (want - state.fire) * (1 - Math.exp(-dt / 0.03));
  if (Math.abs(want - state.fire) < 0.01) state.fire = want;
  el.fire.setAttribute("transform", state.fire ? `translate(${(firePush[0] * state.fire).toFixed(2)} ${(firePush[1] * state.fire).toFixed(2)})` : "");
  el.fire.toggleAttribute("data-down", state.fire > 0.5);
  return state.fire !== want || state.fireHeld > 0;
}

let phase = "";
function say(mode, t) {
  let text;
  const coin = state.coins.find((c) => !c.landed);
  if (coin) {
    const tt = coin.t;
    text = tt < FLY ? "coin · 24.26 mm quarter" : tt < FLY + INSERT ? "coin · into the slot" : tt < FLY + INSERT + MECH ? "mech · checking the coin" : coin.switched ? `coin switch · meter ${String(state.meter).padStart(6, "0")}` : "coin · rolling down the chute";
  } else if (!state.power) text = state.clock - state.offAt < 1.2 && state.offAt > 0 ? "off · picture folds to a line" : `off · ${state.pile ? "insert another coin" : "insert coin"}`;
  else if (mode === "test") text = t < TEST[1] ? "self-test" : t < TEST[2] ? "self-test · RAM OK" : "self-test · RAM OK · ROM OK";
  else if (mode !== "attract") text = `warming · heater ${Math.min(HEATER, t).toFixed(1)} s`;
  else {
    const dir = state.stick.target < 0 ? " · stick ←" : state.stick.target > 0 ? " · stick →" : state.fireHeld > 0 ? " · fire" : "";
    text = `credit ${state.credits} · ${HKHZ} kHz${dir}`;
  }
  if (readout.textContent !== text) readout.textContent = text;
  const now = !state.power ? "off" : mode;
  if (now !== phase) {
    phase = now;
    if (now === "attract") status.textContent = `Attract mode, ${state.credits} credit${state.credits === 1 ? "" : "s"}.`;
    if (now === "test") status.textContent = "Self-test.";
  }
}

let frame = 0;
let last = 0;
let visible = false;
let touring = !still.matches;
let tourClock = 0;
let idle = 0;
const TOUR = [
  [1.4, () => insertCoin()],
  [9.5, () => press("right", 0.5)],
  [10.4, () => press("left", 0.6)],
  [11.4, () => fireButton()],
  [12.6, () => press("right", 0.35)],
  [13.3, () => fireButton()],
  [15.2, () => insertCoin()],
  [24, () => setPower(0)],
  [27.5, null],
];
let tourIndex = 0;
function tourStep(dt) {
  tourClock += dt;
  while (tourIndex < TOUR.length && tourClock >= TOUR[tourIndex][0]) {
    const action = TOUR[tourIndex][1];
    tourIndex++;
    if (action) action();
    else {
      tourClock = 0;
      tourIndex = 0;
      state.pile = 0;
      state.stack = D.tray.count;
      showStack();
      drawPile();
    }
  }
}
let releaseTimer = 0;
function press(dir, seconds) {
  state.stick.target = dir === "left" ? -1 : 1;
  if (state.game) state.game.userAt = state.clock;
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(() => ((state.stick.target = 0), run()), seconds * 1000);
  run();
}
function fireButton() {
  state.fireHeld = 0.16;
  if (state.game) state.game.userAt = state.clock;
  run();
}

function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  const calm = still.matches;
  state.clock += dt;
  if (touring) tourStep(dt);
  for (const c of state.coins) {
    c.t += calm ? 10 : dt;
    const pose = coinPose(c);
    if (!c.switched && (calm || (pose.stage === "roll" && pose.p[1] < D.wire.from[1]))) {
      c.switched = true;
      state.meter++;
      el.meter.textContent = String(state.meter).padStart(6, "0");
      pulse("wire.coin", 0, 0.45);
      pulse("wire.meter", 0, 0.25);
      if (!state.power) {
        setTimeout(() => {
          setPower(1);
          pulse("cable.power", 0, 0.5);
          pulse("cable.video", 0.5, 0.5);
        }, calm ? 0 : 420);
      }
      setTimeout(() => {
        state.credits++;
        showCredit();
        run();
      }, calm ? 0 : 450);
    }
    if (!c.landed && (pose.settled || calm)) {
      c.landed = true;
      state.pile++;
      drawPile();
    }
  }
  state.coins = state.coins.filter((c) => !c.landed);
  drawCoins();
  const wireBusy = wireStep(dt, wirePush());
  const pulsing = drawPulses(dt);
  const { mode, t, busy } = picture();
  gameStep(dt, mode);
  showCredit();
  const sticking = stickStep(dt, calm);
  const firing = fireStep(dt);
  say(mode, t);
  const alive = touring || state.coins.length || wireBusy || pulsing || busy || sticking || firing || (state.power && !calm);
  frame = visible && alive ? requestAnimationFrame(tick) : 0;
}
function run() {
  if (!frame && visible) {
    last = 0;
    frame = requestAnimationFrame(tick);
  }
}
function takeOver() {
  if (touring) {
    touring = false;
  }
  clearTimeout(idle);
  idle = setTimeout(() => {
    if (still.matches) return;
    touring = true;
    tourClock = state.power ? 4 : 0;
    tourIndex = TOUR.findIndex(([t]) => t > tourClock);
    if (state.power) tourIndex = TOUR.findIndex(([t]) => t > 9);
    tourClock = state.power ? 9 : 0;
    run();
  }, 12000);
}
new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  if (visible) run();
}, { rootMargin: "120px 0px" }).observe(stage);

stage.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key;
  if (key === "c" || key === "C" || key === "5") {
    event.preventDefault();
    takeOver();
    insertCoin();
  } else if (key === "ArrowLeft" || key === "ArrowRight") {
    event.preventDefault();
    takeOver();
    state.stick.target = key === "ArrowLeft" ? -1 : 1;
    if (state.game) state.game.userAt = state.clock;
    clearTimeout(releaseTimer);
    run();
  } else if (key === " " || key === "Enter") {
    event.preventDefault();
    takeOver();
    state.fireHeld = 0.5;
    if (state.game) state.game.userAt = state.clock;
    run();
  } else if (key === "Escape") {
    event.preventDefault();
    takeOver();
    setPower(0);
  }
});
stage.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    state.stick.target = 0;
    run();
  }
  if (event.key === " " || event.key === "Enter") state.fireHeld = Math.min(state.fireHeld, 0.06);
});
svg.addEventListener("click", (event) => {
  const hit = event.target.closest('[data-part="tray"], [data-name^="door"]');
  if (hit) {
    takeOver();
    insertCoin();
    stage.focus({ preventScroll: true });
  }
});

showStack();
drawPile();
showCredit();
wireStep(0, 0);
picture();
say("none", 0);
if (still.matches) touring = false;
```

### examples/arcade-cabinet/parts.mjs

```js

export function makeParts(k, G, P, D) {
  const V = G.viewOf(P);
  const at = (p) => k.iso(p, P);
  const S = (paths, style) => k.solidSvg(paths, style);
  const Ln = (d, style) => k.lineSvg(d, style);
  const rot = (v, axis, angle) => {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const d = G.dot3(axis, v);
    const x = G.cross3(axis, v);
    return [v[0] * c + x[0] * s + axis[0] * d * (1 - c), v[1] * c + x[1] * s + axis[1] * d * (1 - c), v[2] * c + x[2] * s + axis[2] * d * (1 - c)];
  };
  const J = D.stick;
  const UP = J.nc;
  const ALONG = J.dc;
  const X = [1, 0, 0];
  const axisOf = (tx, tv) => G.unit3(rot(rot(UP, ALONG, tx), X, -tv));
  const pivot = G.add3(J.o, G.mul3(UP, J.pivot));
  const depth = (p) => G.dot3(p, V);

  function stickUpper(tx = 0, tv = 0) {
    const a = axisOf(tx, tv);
    const F = G.frameAlong(pivot, a);
    const t = -J.pivot / G.dot3(a, UP);
    const cross = G.add3(pivot, G.mul3(a, t));
    const W = G.frameOf(cross, UP, X, ALONG);
    const washer = S(G.disc(0, 0.4, 4.4, W, P, { steps: 40 }), { tone: "mid" }) + Ln(G.circleOf(W, 0.4, 1.3, P, 20), { tone: "faint" });
    const shaft = S(G.disc(t + 0.4, t + 8.95, 0.85, F, P, { steps: 16 }), { tone: "mid" });
    const ballAt = G.add3(pivot, G.mul3(a, t + 12.4));
    const ball = S(G.sphereOf(ballAt, 3.5, P, { steps: 40 }), { tone: "hi", lit: true });
    return washer + shaft + ball;
  }

  function stickLower(tx = 0, tv = 0) {
    const a = axisOf(tx, tv);
    const F = G.frameAlong(pivot, a);
    const parts = [];
    parts.push({ d: depth(G.add3(pivot, G.mul3(a, -5))), svg: S(G.disc(-9.4, -0.6, 0.85, F, P, { steps: 16 }), { tone: "mid" }) });
    const act = S(G.disc(-8.6, -4.6, 2.4, F, P, { steps: 32, bevel: 0.3 }), { tone: "hi" }) + Ln(G.arcOf(F, -6.6, 2.4, P), { tone: "faint" });
    parts.push({ d: depth(G.add3(pivot, G.mul3(a, -6.6))) + 0.01, svg: act });
    parts.push({ d: depth(G.add3(pivot, G.mul3(a, -9.6))), svg: S(G.disc(-10, -9.4, 1.5, F, P, { steps: 20 }), { tone: "lo" }) });
    const closed = switchesClosed(tx, tv);
    for (const sw of J.switches) {
      const on = closed.includes(sw.id);
      const body = G.frameOf(sw.c, UP, sw.out, G.cross3(UP, sw.out));
      const poly = [[-0.65, -2], [0.65, -2], [0.65, 2], [-0.65, 2]];
      const box = S(G.prismOf(body, poly, -1, 1, P), { tone: "mid" });
      const lever0 = G.add3(sw.c, G.add3(G.mul3(sw.out, -0.65), G.mul3(G.cross3(UP, sw.out), 1.6)));
      const tip = G.add3(sw.c, G.add3(G.mul3(sw.out, on ? -0.85 : -1.45), G.mul3(G.cross3(UP, sw.out), -1.2)));
      const lever = Ln(k.pathOf([at(lever0), at(tip)]), { tone: on ? "lit" : "hi" });
      const tabs = [-1.1, 0, 1.1].map((o) => G.add3(sw.c, G.add3(G.mul3(UP, -1), G.mul3(G.cross3(UP, sw.out), o))));
      const tabSvg = tabs.map((p) => S(G.prismOf(G.frameOf(p, UP, sw.out, G.cross3(UP, sw.out)), [[-0.3, -0.35], [0.3, -0.35], [0.3, 0.35], [-0.3, 0.35]], -1, 0, P), { tone: "lo" })).join("");
      parts.push({ d: depth(sw.c), svg: `<g class="ac-switch"${on ? " data-on" : ""}>${tabSvg}${box}${lever}</g>` });
    }
    parts.sort((p, q) => p.d - q.d);
    return parts.map((p) => p.svg).join("");
  }

  function switchesClosed(tx, tv) {
    const out = [];
    const limit = 0.12;
    if (tx > limit) out.push("left");
    if (tx < -limit) out.push("right");
    if (tv > limit) out.push("up");
    if (tv < -limit) out.push("down");
    return out;
  }

  const COIN_R = 2.426;
  const COIN_T = 0.35;
  function coin(centre, axis, spin = 0, { lit = true } = {}) {
    const F0 = G.frameAlong(centre, axis);
    const F = { o: F0.o, a: F0.a, u: rot(F0.u, F0.a, spin), v: rot(F0.v, F0.a, spin) };
    const face = G.dot3(F.a, V) >= 0 ? COIN_T / 2 : -COIN_T / 2;
    const body = S(G.disc(-COIN_T / 2, COIN_T / 2, COIN_R, F, P, { steps: 36 }), { tone: "hi", lit });
    const facing = Math.abs(G.dot3(F.a, V));
    let marks = "";
    if (facing > 0.2) {
      marks += Ln(G.circleOf(F, face, COIN_R - 0.35, P, 28), { tone: "lo" });
      const p0 = G.pointOf(F, face, 0.3, 0);
      const p1 = G.pointOf(F, face, 1.5, 0);
      marks += Ln(k.pathOf([at(p0), at(p1)]), { tone: "lo", free: true });
    }
    return body + marks;
  }

  return { stickUpper, stickLower, switchesClosed, coin, axisOf, COIN_R, COIN_T };
}
```

### examples/arcade-cabinet/screen.mjs

```js
export const SCREEN = (() => {
  const W = 224;
  const H = 288;
  const FONT = {
    A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
    D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
    E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
    H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
    K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
    L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
    N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
    O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
    R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
    Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
    Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
    0: ["01110", "10011", "10101", "10101", "10101", "11001", "01110"],
    1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
    2: ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
    3: ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
    4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
    5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
    6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
    7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
    8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
    9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
    "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
    ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
    " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
  };
  const SPRITES = {
    jellyA: ["0001111000", "0011111100", "0110110110", "1111111111", "1111111111", "0010110100", "0100000010", "0010000100"],
    jellyB: ["0001111000", "0011111100", "0110110110", "1111111111", "1111111111", "0010110100", "0001001000", "0010000100"],
    eyeA: ["0011110000", "0111111000", "1101101100", "1111111100", "0110011000", "1100001100"].map((r) => r.slice(0, 8)),
    eyeB: ["0011110000", "0111111000", "1101101100", "1111111100", "0110011000", "0011110000"].map((r) => r.slice(0, 8)),
    ship: ["00000100000", "00001110000", "00001110000", "01111111110", "11111111111", "11011111011", "10000100001"],
    boom: ["1000100010", "0100100100", "0010001000", "1100000011", "0010001000", "0100100100", "1000100010"],
  };
  const n = (v) => Math.round(v * 100) / 100;
  function bitmap(rows, x, y, s = 1) {
    let d = "";
    rows.forEach((row, r) => {
      let c = 0;
      while (c < row.length) {
        if (row[c] === "1") {
          let e = c;
          while (e < row.length && row[e] === "1") e++;
          d += `M${n(x + c * s)} ${n(y + r * s)}h${n((e - c) * s)}v${n(s)}h${n(-(e - c) * s)}z`;
          c = e;
        } else c++;
      }
    });
    return d;
  }
  function text(str, x, y, s = 1, adv = 8) {
    return [...String(str)].map((ch, i) => bitmap(FONT[ch] ?? FONT[" "], x + i * adv * s, y, s)).join("");
  }
  const centred = (str, s = 1, adv = 8) => n((W - (String(str).length * adv - (adv - 5)) * s) / 2);

  const FORMATION = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) FORMATION.push({ row, col, x: 34 + col * 26, y: 92 + row * 18, kind: row === 0 ? "eye" : "jelly" });
  const SHIP_Y = 250;
  const px = (d, extra = "") => `<path class="ac-px"${extra} d="${d}"/>`;

  function svg() {
    const out = [];
    const hatch = [];
    for (let x = 0; x <= W; x += 16) hatch.push(`M${Math.min(x, W - 1)} 0h1v${H}h-1z`);
    for (let y = 0; y <= H; y += 16) hatch.push(`M0 ${Math.min(y, H - 1)}h${W}v1h${-W}z`);
    out.push(`<g data-mode="test" style="display:none">`);
    out.push(`<path class="ac-px ac-dim" d="${hatch.join("")}"/>`);
    out.push(px(text("SELF TEST", centred("SELF TEST"), 56), ` data-step="0"`));
    out.push(px(text("RAM OK", 56, 104), ` data-step="1"`));
    out.push(px(text("ROM OK", 56, 120), ` data-step="2"`));
    out.push(px(text("Z80 3.072 MHZ", 56, 152), ` data-step="3"`));
    out.push(`</g>`);
    out.push(`<g data-mode="attract" style="display:none">`);
    out.push(px(text("1UP", 24, 8) + text("HI-SCORE", 80, 8) + text("2UP", 176, 8)));
    out.push(px(text("00000", 16, 20), ` data-part="score"`));
    out.push(px(text("12500", 92, 20)));
    out.push(px(text("ANATOMY", centred("ANATOMY", 2), 44, 2)));
    out.push(`<g data-part="formation">`);
    FORMATION.forEach((a, i) => {
      const [fa, fb] = a.kind === "eye" ? [SPRITES.eyeA, SPRITES.eyeB] : [SPRITES.jellyA, SPRITES.jellyB];
      const ox = a.kind === "eye" ? 1 : 0;
      out.push(`<g data-alien="${i}">${px(bitmap(fa, a.x + ox, a.y), ' data-frame="a"')}${px(bitmap(fb, a.x + ox, a.y), ' data-frame="b" style="display:none"')}</g>`);
    });
    out.push(`</g>`);
    out.push(px(bitmap(SPRITES.boom, 0, 0), ` data-part="boom" style="display:none"`));
    out.push(px("M0 0h1v5h-1z", ` data-part="shot" style="display:none"`));
    out.push(px(bitmap(SPRITES.ship, -5.5, 0), ` data-part="ship" transform="translate(112 ${SHIP_Y})"`));
    out.push(px(`M8 ${SHIP_Y + 12}h${W - 16}v1h${-(W - 16)}z`));
    out.push(px(text("INSERT COIN", centred("INSERT COIN"), 200), ` data-part="insert"`));
    out.push(px(text("PUSH START", centred("PUSH START"), 200), ` data-part="start" style="display:none"`));
    out.push(px(text("CREDIT 0", 120, 274), ` data-part="credit"`));
    out.push(`</g>`);
    const k = 58 / W;
    const scan = [];
    for (let i = 0; i <= 112; i++) scan.push(`M${n(-29 + i * 0.518)} -37.3V37.3`);
    return [
      `<g data-part="raster"><g transform="translate(-29 -37.3) scale(${n(k * 10000) / 10000})">${out.join("")}</g>`,
      `<path class="ac-scan" d="${scan.join("")}"/></g>`,
      `<ellipse class="ac-dot" data-part="dot" cx="0" cy="0" rx="1.2" ry="1.2" style="opacity:0"/>`,
    ].join("");
  }
  return { W, H, FONT, SPRITES, FORMATION, SHIP_Y, bitmap, text, centred, svg };
})();
```

### examples/arcade-cabinet/sheet.mjs

```js
const named = (...prefixes) => prefixes.map((prefix) => `[data-name^="${prefix}"]`).join(", ");
const has = (part) => `document.querySelector('[data-part="${part}"]').innerHTML.length > 0`;
const readout = (text) => `document.querySelector('[data-readout]').textContent.includes(${JSON.stringify(text)})`;

export default {
  page: "arcade-cabinet-light.html",
  out: "arcade-cabinet",
  reduced: false,
  views: {
    off: { actions: [["key", "Escape"], ["wait", 600]] },
    rolling: { actions: [["key", "c"], ["wait", 1450], ["slow", 0.03], ["until", has("coin-chute"), 30000]] },
    falling: { actions: [["until", has("coin-fall"), 30000], ["wait", 120]] },
    test: { actions: [["slow", 1], ["until", readout("RAM OK"), 15000]] },
    attract: { actions: [["wait", 6500]] },
  },

  name: "Arcade cabinet",
  title: "Arcade cabinet: how a coin starts the game",
  number: "AN-002",
  tagline: "Upright, 1981 style",
  question: "What happens when you drop in a coin?",
  lead: "The quarter rolls through a mech that checks it, then falls past a thin switch wire into the cash box. That one pulse counts the coin, latches the power on, warms the picture tube, tests the game board and starts the attract mode.",
  quote: "One wire, one pulse, one credit",
  numbers: [
    ["178", "cm", "cabinet height"],
    ["24.26", "mm", "a US quarter"],
    ["27", "cm", "drop into the cash box"],
    ["224 × 288", "px", "picture, on its side"],
    ["15.734", "kHz", "line rate"],
  ],
  spec: [
    ["Style", "Upright, 1981"],
    ["Height", "178 cm"],
    ["Coin", "US quarter, 24.26 mm"],
    ["Drop", "27 cm into the cash box"],
    ["Picture", "224 × 288, on its side"],
    ["Line rate", "15.734 kHz"],
    ["Warm-up", "About 2 s"],
  ],
  why: {
    title: "Why is the screen on its side?",
    text: "The game is taller than it is wide, so the monitor lies on its side. Its scan lines run up and down the glass instead of across, and when the power goes the picture collapses to a vertical line.",
  },

  parts: [
    { id: "door", name: "Coin door and slot", say: "The quarter goes in here; a reject comes back out of the return.", select: named("door") },
    { id: "mech", name: "Coin mech", say: "Checks the coin's size and metal before it lets it through.", select: named("mech") },
    { id: "switch", name: "Coin switch", say: "A thin wire the falling coin brushes past: one pulse per coin.", select: named("coin.switch") },
    { id: "chute", name: "Coin chute", say: "A 30° slope the coin rolls down before it drops.", select: named("chute") },
    { id: "cash", name: "Cash box", say: "An open box the coin lands in, 27 cm below the chute.", select: named("cash") },
    { id: "meter", name: "Coin meter", say: "Counts every coin, pulsed by the switch.", select: named("meter", "wire.meter") },
    { id: "power", name: "Power relay, transformer and supply", say: "The first coin latches the relay and wakes the whole cabinet.", select: named("relay", "xfmr", "psu", "fuse", "pw.", "cable.power") },
    { id: "pcb", name: "Game board", say: "CPU, RAM and ROMs: tests itself, then runs the game.", select: named("pcb") },
    { id: "harness", name: "Harness and edge connector", say: "Carries the coin line, the controls and the video to the board.", select: named("loom", "cable.video", "wire.coin") },
    { id: "monitor", name: "Monitor: CRT and chassis", say: "Lies on its side for a vertical game; warms up in about 2 s.", select: named("crt", "chassis", "mon.", "lead.anode", "bezel", "cable.neck") },
    { id: "marquee", name: "Marquee lamp", say: "A fluorescent tube that strikes when the power comes on.", select: named("marquee") },
    { id: "coin", select: '[data-part="coin-fly"], [data-part="coin-chute"], [data-part="coin-fall"], [data-part="pile"]' },
    { id: "panel", name: "Control panel", say: "The stick closes a microswitch underneath; buttons fire and start.", select: named("stick", "button.", "cp.", "wire.stick") },
  ],

  main: { view: "off" },
  steps: [
    { view: "rolling", title: "The mech checks the coin", text: "A 24.26 mm quarter goes in the left slot. The mech checks it and lets it roll on down the chute.", focus: ["coin", "mech", "chute"], hide: ["door"] },
    { view: "rolling", title: "It brushes the switch wire", text: "Rolling down the 30° chute, the coin pushes the thin switch wire aside. That is one pulse: one coin.", focus: ["coin", "switch", "chute"] },
    { view: "falling", title: "It drops into the cash box", text: "The coin leaves the chute and falls 27 cm into the open cash box. The meter counts it.", focus: ["coin", "cash", "chute", "meter"] },
    { view: "test", title: "The relay wakes the cabinet", text: "The same pulse latches the power relay. The marquee strikes, the tube heats, and the board tests its RAM and ROMs.", focus: ["power", "pcb", "harness"] },
    { view: "attract", title: "Attract mode", text: "After about 2 s the picture appears, drawn up and down the glass, and the game shows itself off until someone presses start.", focus: ["monitor", "marquee"] },
  ],
  details: [
    { view: "off", title: "Coin mech", text: "Checks each coin before it reaches the chute.", around: ["mech"], focus: ["mech"], hide: ["door"] },
    { view: "off", title: "Cash box", text: "Open at the top, so you can see the coins land.", around: ["cash"], focus: ["cash"] },
    { view: "off", title: "Game board", text: "The edge connector on the left carries every wire in and out.", around: ["pcb"], focus: ["pcb"] },
  ],
};
```

### examples/desk-computer/build.mjs

```js
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import { kitScript } from "../../scripts/inline-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";

const WIDTH = 600;
const HEIGHT = 440;

const PLATE = { x: -100, y: -84, w: 210, d: 242, r: 10 };
const PLATE_H = 10;
const FOOT_H = 5;

const CASE = { x: -62, y: -62, w: 124, d: 118, r: 8 };
const FRONT = CASE.y + CASE.d;
const SIDE = CASE.x + CASE.w;
const PLINTH_H = 5;
const TOP = 170;
const SEAM = FRONT - 12;

const BEZEL = { x0: -48, x1: 48, z0: 68, z1: 158, r: 6, depth: 1.6 };
const CRT = { x0: -40, x1: 40, z0: 77, z1: 150, r: 8, depth: 5 };
const GLASS_Y = FRONT - BEZEL.depth - CRT.depth;
const CRT_MID = (CRT.z0 + CRT.z1) / 2;
const SLOT = { x0: 8, x1: 46, z0: 45, z1: 50.5, r: 2.4, depth: 4 };

const KB = { x: -76, y: 84, w: 152, d: 58, r: 4 };
const KB_Z = 1.6;
const KB_TOP = 8.6;
const U = 9.2;
const KEYS_X = -U * 7.5;
const KEYS_Y = 88.5;

const ROWS = [
  [["`", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["Backspace", 2]],
  [["Tab", 1.5], ["q", 1], ["w", 1], ["e", 1], ["r", 1], ["t", 1], ["y", 1], ["u", 1], ["i", 1], ["o", 1], ["p", 1], ["[", 1], ["]", 1], ["\\", 1.5]],
  [["CapsLock", 1.75], ["a", 1], ["s", 1], ["d", 1], ["f", 1], ["g", 1], ["h", 1], ["j", 1], ["k", 1], ["l", 1], [";", 1], ["'", 1], ["Enter", 2.25]],
  [["Shift", 2.25], ["z", 1], ["x", 1], ["c", 1], ["v", 1], ["b", 1], ["n", 1], ["m", 1], [",", 1], [".", 1], ["/", 1], ["ShiftRight", 2.75]],
  [["Alt", 1.5], ["Meta", 1.5], [" ", 9], ["NumpadEnter", 1.5], ["AltRight", 1.5]],
];
const ROW_H = [5.6, 5.2, 4.8, 4.4, 4];

const PORT = { y: 28, z: 9 };
const COIL = { x: 80, z: 3.6, r: 3.2, from: 44, to: 84, turns: 17 };

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), ...k.boxCorners(CASE, 0, TOP)],
  WIDTH,
  HEIGHT,
  { pad: 30, azimuth: 56 },
);

const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
const planeOf = (y) => k.sideMatrix([0, y], 0, P, "left");
const flat = (x0, z0, x1, z1, r, steps = 6) => k.pathOf(k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(([u, z]) => [u, -z]), true);
const onFront = (points, y = FRONT) => k.pathOf(points.map(([x, z]) => at([x, y, z])));
const sideSlot = (y, z0, z1, half = 0.8) => k.pathOf(k.roundedPlan({ x: y - half, y: z0, w: half * 2, d: z1 - z0, r: half }, 4).map(([u, z]) => at([SIDE, u, z])), true);

let clips = 0;
function recess({ x0, x1, z0, z1, r, depth }, y, back = "", backClass = "pc-well", inside = "") {
  const id = `pc-clip-${clips++}`;
  const ring = k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, 6);
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  const { sinA } = k.cameraOf(P);
  const tops = [];
  const sides = [[], [], [], []];
  ring.forEach(([ax, az], index) => {
    const [bx, bz] = ring[(index + 1) % ring.length];
    const length = Math.hypot(bx - ax, bz - az) || 1;
    let [nx, nz] = [(bz - az) / length, -(bx - ax) / length];
    if (nx * (cx - (ax + bx) / 2) + nz * (cz - (az + bz) / 2) < 0) [nx, nz] = [-nx, -nz];
    if (nx <= 0 && nz <= 0) return;
    const quad = k.pathOf([at([ax, y, az]), at([bx, y, bz]), at([bx, y - depth, bz]), at([ax, y - depth, az])], true);
    if (nz >= nx) tops.push(quad);
    else sides[Math.min(3, Math.max(0, Math.floor(((nx * -sinA + 1) / 2) * 4)))].push(quad);
  });
  const shape = flat(x0, z0, x1, z1, r);
  return [
    `<clipPath id="${id}"><path transform="${planeOf(y)}" d="${shape}"/></clipPath>`,
    `<g clip-path="url(#${id})">`,
    `<path class="iso-top" d="${tops.join("")}"/>`,
    ...sides.map((d, shade) => (d.length ? `<path class="iso-shade" data-shade="${shade}" d="${d.join("")}"/>` : "")),
    `<g transform="${planeOf(y - depth)}"><path class="${backClass}" d="${shape}"/>${back}<path class="iso-line" data-tone="faint" d="${shape}"/></g>`,
    inside,
    `</g>`,
    `<g transform="${planeOf(y)}"><path class="iso-line" data-tone="lo" d="${shape}"/></g>`,
  ].join("");
}

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
    out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  const label = { x: -88, y: 144, w: 40, d: 9, r: 1.2 };
  out.push(S(k.slabOf(label, 0, 0.8, P, 3), { tone: "lo", crease: "none" }));
  out.push(L([30, 22].map((w, i) => k.lineOnTop([label.x + 4, label.y + 3 + i * 3], [label.x + 4 + w, label.y + 3 + i * 3], 0.8, P)).join(""), { tone: "lo", free: true }));
  out.push(D([at([label.x + label.w - 3, label.y + label.d / 2, 0.8])], { size: 0.45 }));
  return out.join("");
}

function screen() {
  const H = 19;
  const left = -H * 0.61;
  const base = CRT_MID + 2;
  const glyph = (points) => k.pathOf(points.map(([gx, gy]) => [left + gx * H, -(base + gy * H)]), true);
  const logo =
    glyph([[0, 0], [0.37, 1], [0.55, 1], [0.92, 0], [0.71, 0], [0.63, 0.23], [0.29, 0.23], [0.21, 0]]) +
    glyph([[0.35, 0.41], [0.57, 0.41], [0.46, 0.72]]) +
    glyph([[0.68, 1], [0.89, 1], [1.26, 0], [1.05, 0]]);
  const lines = [];
  for (let z = CRT.z0 + 1.2; z < CRT.z1; z += 1.6) lines.push(`M${CRT.x0} ${(-z).toFixed(1)}H${CRT.x1}`);
  const glow = flat(-30, CRT.z0 + 8, 30, CRT.z1 - 8, 26, 10);
  const textX = CRT.x0 + 8;
  const textZ = CRT.z0 + 14;
  const crt = [
    `<path class="pc-glow" d="${glow}"/>`,
    `<path class="pc-scan" d="${lines.join("")}"/>`,
    `<path class="pc-logo" d="${logo}"/>`,
    `<text class="pc-text" data-part="text" x="${textX}" y="${-textZ}" font-size="5.2">&gt; </text>`,
    `<rect class="pc-cursor" data-part="cursor" x="${textX + 6.6}" y="${-textZ - 4.2}" width="3" height="5"/>`,
  ].join("");
  const back = [
    `<g data-part="crt" transform="">${crt}</g>`,
    `<path class="pc-beam" data-part="beam" d="M${CRT.x0 + 4} ${-CRT_MID}H${CRT.x1 - 4}" style="opacity:0"/>`,
    `<circle class="pc-dot" data-part="dot" cx="0" cy="${-CRT_MID}" r="1.4" style="opacity:0"/>`,
    `<path class="iso-line" data-tone="lo" d="M${CRT.x0 + 6} ${-(CRT.z1 - 16)}Q${CRT.x0 + 7} ${-(CRT.z1 - 7)} ${CRT.x0 + 16} ${-(CRT.z1 - 6)}"/>`,
  ].join("");
  return recess(BEZEL, FRONT, "", "pc-bezel", recess(CRT, FRONT - BEZEL.depth, back, "pc-glass"));
}

function computer() {
  const out = [`<path class="iso-halo" d="${k.haloOf(CASE, 0, 8, P)}"/>`];
  out.push(S(k.slabOf(k.insetPlan(CASE, 3), 0, PLINTH_H, P, 8), { tone: "lo" }));
  out.push(S(k.slabOf(CASE, PLINTH_H, TOP - PLINTH_H, P, 8, 1.6), { tone: "mid" }));
  const handle = { x: -42, y: CASE.y + 7, w: 84, d: 11, r: 5.5 };
  out.push(L(k.planOutline(handle, TOP, P, 8), { tone: "lo" }));
  out.push(L(k.planOutline(k.insetPlan(handle, 2.2), TOP, P, 8), { tone: "faint" }));
  out.push(L(Array.from({ length: 7 }, (_, i) => k.planOutline({ x: -34, y: CASE.y + 27.3 + i * 3.4, w: 68, d: 1.4, r: 0.7 }, TOP, P, 4)).join(""), { tone: "faint" }));
  out.push(L(k.lineOnTop([CASE.x, SEAM], [SIDE, SEAM], TOP, P) + k.segment([SIDE, SEAM, TOP], [SIDE, SEAM, PLINTH_H], P), { tone: "lo" }));
  const rowOf = (from, to) => Array.from({ length: Math.floor((to - from) / 3.2 + 1e-9) + 1 }, (_, i) => from + i * 3.2);
  out.push(L(rowOf(CASE.y + 10, CASE.y + 52).map((y) => sideSlot(y, TOP - 48, TOP - 14)).join(""), { tone: "faint" }));
  out.push(L(rowOf(CASE.y + 10, CASE.y + 40).map((y) => sideSlot(y, 20, 30)).join(""), { tone: "faint" }));
  out.push(`<g transform="${planeOf(FRONT)}"><path class="iso-line" data-tone="faint" d="${flat(CASE.x + 4, PLINTH_H + 4, SIDE - 4, TOP - 4, 5)}"/></g>`);
  out.push(screen());
  out.push(recess(SLOT, FRONT, `<path class="iso-line" data-tone="lo" d="M${SLOT.x0} ${-(SLOT.z0 + 1.6)}H${SLOT.x1}"/>`, "pc-dark"));
  out.push(D([at([SLOT.x1 + 4, FRONT, SLOT.z0 - 1])], { size: 0.5, tone: "mid" }));
  out.push(`<g transform="${planeOf(FRONT)}">${L(Array.from({ length: 9 }, (_, i) => flat(-46.7 + i * 3, 42, -45.3 + i * 3, 54, 0.7, 4)).join(""), { tone: "lo" })}</g>`);
  out.push(`<g data-part="led">${D([at([-46, FRONT, 36])], { size: 0.8, tone: "hi" })}</g>`);
  out.push(rocker());
  out.push(port());
  return `<g class="pc-computer" data-part="computer">${out.join("")}</g>`;
}

function rocker() {
  const y = CASE.y + 8;
  const out = [S(k.slabOf({ x: SIDE, y, w: 1.2, d: 12, r: 1 }, 12, 15, P, 3), { tone: "mid" })];
  const half = (z, proud) => S(k.slabOf({ x: SIDE + 1.2, y: y + 1.5, w: proud ? 2.4 : 0.8, d: 9, r: 0.6 }, z, 5.6, P, 2), { tone: "mid" });
  out.push(`<g data-rocker="on">${half(13, true)}${half(20.4, false)}</g>`);
  out.push(`<g data-rocker="off" style="display:none">${half(20.4, true)}${half(13, false)}</g>`);
  return out.join("");
}

function port() {
  const out = [];
  out.push(S(k.slabOf({ x: SIDE - 0.4, y: PORT.y - 1, w: 1.4, d: 10, r: 1 }, PORT.z - 1, 9, P, 3), { tone: "lo" }));
  out.push(S(k.slabOf({ x: SIDE + 1, y: PORT.y, w: 4.4, d: 8, r: 1 }, PORT.z, 7, P, 3, 0.4), { tone: "mid" }));
  out.push(S(k.slabOf({ x: SIDE + 5.4, y: PORT.y + 2, w: 5, d: 4, r: 1.6 }, PORT.z + 1.5, 4, P, 4), { tone: "mid" }));
  out.push(D([at([SIDE + 3.2, PORT.y + 1.6, PORT.z + 7]), at([SIDE + 3.2, PORT.y + 6.4, PORT.z + 7])], { size: 0.4 }));
  return out.join("");
}

const keyList = [];
function keyboard() {
  const out = [`<path class="iso-halo" d="${k.haloOf(KB, 0, 4, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(KB, 8))) out.push(S(k.cylinder(x, y, 2.8, 0, KB_Z, P, 16), { tone: "lo" }));
  out.push(S(k.slabOf(KB, KB_Z, KB_TOP - KB_Z, P, 6, 1), { tone: "mid" }));
  const well = { x: KEYS_X - 1.4, y: KEYS_Y - 1.4, w: U * 15 + 2.8, d: U * 5 + 2.8, r: 2 };
  out.push(L(k.planOutline(well, KB_TOP, P, 4), { tone: "lo" }));
  out.push(D([at([KB.x + 4, KB.y + 2.4, KB_TOP]), at([KB.x + KB.w - 4, KB.y + 2.4, KB_TOP])], { size: 0.45 }));
  ROWS.forEach((row, r) => {
    let x = KEYS_X;
    for (const [code, width] of row) {
      const plan = { x: x + 0.7, y: KEYS_Y + r * U + 0.7, w: width * U - 1.4, d: U - 1.4, r: 1.4 };
      const h = ROW_H[r];
      const index = keyList.length;
      keyList.push(code);
      const dish = code === " " ? k.planOutline(k.insetPlan(plan, 1.8), KB_TOP + h, P, 3) : k.planOutline(k.insetPlan(plan, 1.6), KB_TOP + h, P, 3);
      out.push(`<g class="pc-key" data-key="${index}">${S(k.slabOf(plan, KB_TOP, h, P, 3, 0.4), { tone: "mid", crease: "faint" })}${L(dish, { tone: "faint" })}</g>`);
      x += width * U;
    }
  });
  out.push(S(k.slabOf({ x: KB.x + KB.w, y: 90, w: 4, d: 4, r: 1.5 }, 2.5, 4, P, 4), { tone: "mid" }));
  return out.join("");
}

function cable() {
  const out = [];
  const curve = (points) => k.pathOf(points.map((point) => at(point)));
  const start = [COIL.x + COIL.r, COIL.from, COIL.z];
  const end = [COIL.x + COIL.r, COIL.to, COIL.z];
  out.push(`<path class="iso-line pc-cord" data-tone="mid" d="${curve([[SIDE + 10.4, PORT.y + 4, PORT.z + 3.5], [SIDE + 14, PORT.y + 6, PORT.z + 2.4], [SIDE + 17, PORT.y + 9.5, PORT.z - 1], [SIDE + 19.6, PORT.y + 13, COIL.z + 1.6], start])}"/>`);
  const spring = k.coil(COIL.from, COIL.to, [COIL.x, COIL.z], COIL.r, COIL.turns, "y", P);
  out.push(L(spring.back, { tone: "lo" }), L(spring.front, { tone: "mid" }));
  out.push(`<path class="iso-line pc-cord" data-tone="mid" d="${curve([end, [COIL.x + 2.6, COIL.to + 3, COIL.z + 0.2], [KB.x + KB.w + 6.4, 91.4, 4.4], [KB.x + KB.w + 4, 92, 4.5]])}"/>`);
  return out.join("");
}

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "An all-in-one desk computer in the spirit of 1984 on a bench plate: a tall case with a CRT set into its front showing the Anthropic mark and a typing prompt, a floppy slot and speaker grille below, vents and a rocker switch on the side, and a keyboard joined to a side port by a coiled cord.",
  body: [plate(), computer(), keyboard(), cable()],
});

const PHRASES = ["hello, claude", "what is a crt?", "draw it isometric"];

const live = `
const P = ${JSON.stringify(P)};
const KEYS = ${JSON.stringify(keyList)};
const PHRASES = ${JSON.stringify(PHRASES)};
const MAX_CHARS = 20, CRT_MID = ${CRT_MID}, TEXT_X = ${CRT.x0 + 8};
const SHIFTED = { "~": "\`", "!": "1", "@": "2", "#": "3", "$": "4", "%": "5", "^": "6", "&": "7", "*": "8", "(": "9", ")": "0", "_": "-", "+": "=", "{": "[", "}": "]", "|": "\\\\", ":": ";", '"': "'", "<": ",", ">": ".", "?": "/" };
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const keyEls = KEYS.map((_, i) => svg.querySelector('[data-key="' + i + '"]'));
const textEl = svg.querySelector('[data-part="text"]');
const cursor = svg.querySelector('[data-part="cursor"]');
const crt = svg.querySelector('[data-part="crt"]');
const beam = svg.querySelector('[data-part="beam"]');
const dot = svg.querySelector('[data-part="dot"]');
const glass = svg.querySelector(".pc-glass");
const led = svg.querySelector('[data-part="led"]');
const rockerOn = svg.querySelector('[data-rocker="on"]');
const rockerOff = svg.querySelector('[data-rocker="off"]');
const readout = document.querySelector("[data-readout]");
const status = document.querySelector("[data-status]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const DOWN = 2.2;
const down = axisVector(P, [0, 0, -1]);

const keyState = KEYS.map(() => ({ at: 0, held: 0 }));
const active = new Set();
let line = "", lastKey = "", power = 1, powerClock = 9, keysTyped = 0;
let frame = 0, previous = 0, visible = false, touring = !still.matches, idleTimer = 0;
let tour = { phrase: 0, step: "type", index: 0, wait: 1.4 };

const indexOf = (code) => KEYS.indexOf(code);
function press(code, hold = 0.09) {
  const i = indexOf(code);
  if (i < 0) return;
  keyState[i].held = hold;
  active.add(i);
  run();
}
function type(char) {
  if (!power) return;
  const lower = char.toLowerCase();
  const code = SHIFTED[char] || lower;
  if (indexOf(code) < 0) return;
  if (SHIFTED[char] || char !== lower) press("Shift", 0.14);
  press(code);
  keysTyped++;
  lastKey = char === " " ? "space" : char;
  if (line.length < MAX_CHARS) line += char;
  write();
}
function erase() { if (!power) return; press("Backspace"); lastKey = "backspace"; line = line.slice(0, -1); write(); }
function enter() { if (!power) return; press("Enter"); lastKey = "return"; line = ""; write(); }
function write() {
  textEl.textContent = "> " + line;
  cursor.setAttribute("x", String(TEXT_X + textEl.getComputedTextLength() + 0.4));
  const text = power ? "on · " + line.length + " chars" + (lastKey ? " · key " + lastKey : "") : "off";
  if (readout.textContent !== text) readout.textContent = text;
}
function setPower(next) {
  if (next === power) return;
  power = next;
  powerClock = still.matches ? 9 : 0;
  rockerOn.style.display = power ? "" : "none";
  rockerOff.style.display = power ? "none" : "";
  led.style.opacity = power ? "" : "0.15";
  status.textContent = power ? "Computer on." : "Computer off.";
  write();
  run();
}
const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
function crtFrame() {
  const t = powerClock;
  let sx = 1, sy = 1, beamAt = 0, dotAt = 0, lit = power;
  if (power) {
    if (t < 0.14) { sx = ease(t / 0.14); sy = 0.012; beamAt = 1; }
    else if (t < 0.36) { sy = 0.012 + 0.988 * ease((t - 0.14) / 0.22); beamAt = 1 - ease((t - 0.14) / 0.22); }
  } else {
    if (t < 0.1) { sy = 1 - 0.988 * ease(t / 0.1); beamAt = ease(t / 0.1); lit = 1; }
    else if (t < 0.26) { sy = 0.012; sx = 1 - ease((t - 0.1) / 0.16); beamAt = 1; lit = 1; }
    else { sx = 0; sy = 0; dotAt = Math.max(0, 1 - (t - 0.26) / 0.5); }
  }
  crt.setAttribute("transform", "translate(0 " + -CRT_MID + ") scale(" + sx.toFixed(3) + " " + sy.toFixed(3) + ") translate(0 " + CRT_MID + ")");
  beam.setAttribute("transform", "translate(0 " + -CRT_MID + ") scale(" + Math.max(sx, 0.001).toFixed(3) + " 1) translate(0 " + CRT_MID + ")");
  beam.style.opacity = beamAt.toFixed(2);
  dot.style.opacity = dotAt.toFixed(2);
  glass.toggleAttribute("data-on", !!lit);
  return t > 0.8;
}
function tourStep(dt) {
  tour.wait -= dt;
  if (tour.wait > 0) return;
  const phrase = PHRASES[tour.phrase];
  if (tour.step === "type") {
    if (tour.index < phrase.length) { type(phrase[tour.index++]); tour.wait = 0.09 + Math.random() * 0.11 + (phrase[tour.index - 1] === " " ? 0.08 : 0); }
    else { tour.step = "erase"; tour.wait = 2.4; }
  } else if (tour.step === "erase") {
    if (line.length) { erase(); tour.wait = 0.055; }
    else if (tour.phrase === PHRASES.length - 1) { tour.step = "off"; tour.wait = 0.9; }
    else { tour.phrase++; tour.index = 0; tour.step = "type"; tour.wait = 0.7; }
  } else if (tour.step === "off") { setPower(0); tour.step = "on"; tour.wait = 1.6; }
  else if (tour.step === "on") { setPower(1); tour = { phrase: 0, step: "type", index: 0, wait: 1.4 }; }
}
function tick(now) {
  const dt = previous ? Math.min((now - previous) / 1000, 1 / 30) : 1 / 60;
  previous = now;
  const calm = still.matches;
  if (touring) tourStep(dt);
  powerClock += dt;
  const settledCrt = crtFrame();
  for (const i of active) {
    const s = keyState[i];
    s.held = Math.max(0, s.held - dt);
    const want = s.held > 0 ? DOWN : 0;
    s.at = calm ? want : s.at + (want - s.at) * (1 - Math.exp(-dt / (want ? 0.025 : 0.07)));
    if (Math.abs(want - s.at) < 0.01) s.at = want;
    keyEls[i].setAttribute("transform", "translate(" + (down[0] * s.at).toFixed(2) + " " + (down[1] * s.at).toFixed(2) + ")");
    keyEls[i].toggleAttribute("data-down", s.at > 0.6);
    if (!s.held && s.at === 0) active.delete(i);
  }
  const busy = touring || active.size || !settledCrt;
  frame = visible && busy ? requestAnimationFrame(tick) : 0;
}
function run() { if (!frame && visible) { previous = 0; frame = requestAnimationFrame(tick); } }
function takeOver(switching = false) {
  if (touring) { touring = false; tour = { phrase: 0, step: "type", index: 0, wait: 1.4 }; line = ""; if (!switching) setPower(1); write(); }
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => { if (still.matches) return; touring = true; line = ""; setPower(1); write(); run(); }, 9000);
}
new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
stage.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key;
  if (key === "Tab") return;
  takeOver(key === "Escape");
  if (key === "Escape") { event.preventDefault(); setPower(power ? 0 : 1); return; }
  if (key === "Backspace") { event.preventDefault(); erase(); return; }
  if (key === "Enter") { event.preventDefault(); enter(); return; }
  if (key === "Shift") { press(event.code === "ShiftRight" ? "ShiftRight" : "Shift", 0.14); return; }
  if (key.length === 1) { event.preventDefault(); type(key); }
});
svg.addEventListener("click", (event) => {
  const key = event.target.closest("[data-key]");
  if (key) {
    takeOver();
    const code = KEYS[Number(key.dataset.key)];
    if (code.length === 1) type(code);
    else if (code === "Backspace") erase();
    else if (code === "Enter" || code === "NumpadEnter") enter();
    else press(code);
    stage.focus({ preventScroll: true });
    return;
  }
  if (event.target.closest('[data-part="computer"]')) { takeOver(true); setPower(power ? 0 : 1); stage.focus({ preventScroll: true }); }
});
write();
crtFrame();
`;

const css = `<style>
.pc-well{fill:var(--anatomy-shade-1)}
.pc-bezel{fill:var(--anatomy-top)}
.pc-dark{fill:var(--anatomy-shade-0)}
.pc-glass{fill:var(--anatomy-shade-0);transition:fill .5s var(--anatomy-ease)}
.pc-glass[data-on]{fill:var(--anatomy-lit-shade)}
.pc-glow{fill:var(--anatomy-lit);opacity:.07;filter:blur(6px)}
.pc-scan{fill:none;stroke:var(--anatomy-faint);stroke-width:.5px;vector-effect:non-scaling-stroke;opacity:.7}
.pc-logo{fill:var(--anatomy-lit);fill-rule:evenodd}
.pc-text{fill:var(--anatomy-lit);font-family:var(--anatomy-mono);letter-spacing:.02em}
.pc-cursor{fill:var(--anatomy-lit);animation:pc-blink 1.06s steps(1,end) infinite}
.pc-beam{fill:none;stroke:var(--anatomy-lit);stroke-width:1.4px;vector-effect:non-scaling-stroke;stroke-linecap:round}
.pc-dot{fill:var(--anatomy-lit)}
.pc-cord{stroke-width:1.1px}
.pc-key,.pc-computer{cursor:pointer}
.pc-key[data-down] .iso-edge{stroke:var(--anatomy-hi)}
[data-part="led"]{transition:opacity .4s var(--anatomy-ease)}
@keyframes pc-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.pc-cursor{animation:none}}
.pc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.iso-stage{touch-action:pan-y}
.iso-stage:focus{outline:none}
.iso-stage:focus-visible{outline:1px solid var(--anatomy-muted);outline-offset:6px}
</style>`;

const body =
  css +
  k.plateHtml({
    fig: "Fig 2",
    title: "Desk computer",
    hint: "Type on it · click it to switch",
    readout: "on · 0 chars",
    keys: [
      { mark: "lit", label: "The screen: the Anthropic mark and what you type" },
      { mark: "raised", label: "Fifty-eight keys; each one goes down as it is typed" },
      { mark: "edge", label: "A coiled cord from the keyboard to the side port" },
    ],
    caption:
      "An all-in-one desk computer in the spirit of 1984: a CRT set into a tall case, a floppy slot and speaker grille under it, vents and a rocker switch on the side. Focus it and type: each key you press goes down on the keyboard and the character lands on the screen beneath the Anthropic mark. Backspace and Return work, Escape or a click on the case switches it off and the picture collapses to a line and a dot, as a CRT does.",
    body: `<div class="iso-stage" tabindex="0" role="group" aria-label="Desk computer. Type to write on its screen; Escape switches the power.">${svg}<span class="pc-sr" role="status" aria-live="polite" data-status></span></div>`,
  });

const name = theme === "light" ? "desk-computer-light.html" : "desk-computer.html";
writeFileSync(join(HERE, name), k.pageHtml({ title: "Desk computer", theme, body, script: kitScript() + live }));
console.log("wrote", name);
```

### examples/dial-indicator/build.mjs

```js
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import { kitScript } from "../../scripts/inline-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";

const WIDTH = 600;
const HEIGHT = 380;

const PLATE = { x: -128, y: -64, w: 262, d: 128, r: 8 };
const PLATE_H = 12;
const FOOT_H = 5;

const MAG = { x: -112, y: -20, w: 44, d: 40, r: 3 };
const MAG_H = 24;
const POST = [-98, 0];
const POST_TOP = 122;
const CLAMP_Z = 100;

const DIAL = [58, 0];
const DIAL_R = 20;
const DIAL_Z = 82;
const DIAL_H = 10;
const DIAL_TOP = DIAL_Z + DIAL_H;
const PER_TURN = 20;

const RAIL_FROM = 2;
const RAIL_TO = 124;
const CARRIAGE = { x: -28, y: -24, w: 56, d: 48, r: 3 };
const CARRIAGE_Z = 3;
const CARRIAGE_TOP = 8;
const BLOCKS = [18, 14, 10];
const BLOCK_W = 15.6;
const STEP = 16;
const TIP_R = 2.6;
const CENTRE = -24 + BLOCK_W / 2;
const STOPS = BLOCKS.map((_, index) => DIAL[0] - CENTRE - STEP * index);
const REACH = [STOPS[STOPS.length - 1] - 6, STOPS[0] + 6];

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [POST[0], POST[1], POST_TOP + 2], [DIAL[0] + DIAL_R, 0, DIAL_TOP]],
  WIDTH,
  HEIGHT,
  { pad: 30, azimuth: 42 },
);

const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
    out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  const strip = { x: -110, y: PLATE.y + PLATE.d - 15, w: 230, d: 7, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.8, 0.6, [2, 3.6], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(D([at([strip.x + 2, strip.y + 3.5, 0.6]), at([strip.x + strip.w - 2, strip.y + 3.5, 0.6])], { size: 0.45 }));
  return out.join("");
}

function rails() {
  const out = [];
  for (const y of [-20, 15]) {
    out.push(S(k.slabOf({ x: RAIL_FROM, y, w: RAIL_TO - RAIL_FROM, d: 5, r: 1 }, 0, 3, P, 3, 0.4), { tone: "mid" }));
    out.push(D([RAIL_FROM + 6, RAIL_TO - 6].map((x) => at([x, y + 2.5, 3])), { size: 0.4 }));
  }
  for (const x of [RAIL_FROM - 5, RAIL_TO]) {
    out.push(S(k.slabOf({ x, y: -23, w: 5, d: 46, r: 1.2 }, 0, 7, P, 3, 0.5), { tone: "mid" }));
    out.push(D([at([x + 2.5, -18, 7]), at([x + 2.5, 18, 7])], { size: 0.45 }));
  }
  return out.join("");
}

function fixture() {
  const out = [];
  out.push(S(k.slabOf(MAG, 0, 11, P, 6, 0.8), { tone: "mid" }));
  out.push(S(k.slabOf(k.insetPlan(MAG, 0.8), 11, MAG_H - 11, P, 6, 0.8), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(MAG, 3), MAG_H, P), { tone: "faint" }));
  out.push(D([at([MAG.x + 5, MAG.y + 5, MAG_H]), at([MAG.x + 5, MAG.y + MAG.d - 5, MAG_H]), at([MAG.x + MAG.w - 5, MAG.y + 5, MAG_H])], { size: 0.45 }));
  const knob = [MAG.x + 32, MAG.y + 28];
  out.push(S(k.cylinder(knob[0], knob[1], 6, MAG_H, 4, P, 32), { tone: "mid" }));
  out.push(L(k.knurl(knob[0], knob[1], 6, MAG_H, MAG_H + 4, 36, P), { tone: "lo" }));
  out.push(L(k.lineOnTop([knob[0], knob[1]], [knob[0] + 6, knob[1]], MAG_H + 4, P), { tone: "hi" }));
  out.push(D([at([knob[0], knob[1], MAG_H + 4])], { size: 0.5, tone: "hi" }));
  out.push(S(k.cylinder(POST[0], POST[1], 5, MAG_H, 4, P, 28), { tone: "mid" }));
  const clamp = { x: POST[0] - 7, y: POST[1] - 7, w: 14, d: 14, r: 2.5 };
  out.push(S(k.cylinder(POST[0], POST[1], 3.2, MAG_H + 4, CLAMP_Z - 4 - MAG_H - 4, P, 28), { tone: "mid", crease: "none" }));
  out.push(L([60, 80].map((z) => k.sideArc(POST[0], POST[1], 3.2, z, P, 16)).join(""), { tone: "faint" }));
  out.push(S(k.slabOf(clamp, CLAMP_Z - 4, 12, P, 4, 0.6), { tone: "mid" }));
  out.push(S(k.cylinder(POST[0], POST[1], 3.2, CLAMP_Z + 8, POST_TOP - CLAMP_Z - 8, P, 28), { tone: "mid", crease: "none" }));
  out.push(S(k.cylinder(POST[0], POST[1], 3.8, POST_TOP, 2, P, 28), { tone: "mid" }));
  const arm = { x: POST[0] + 7, y: -3, w: DIAL[0] - DIAL_R - POST[0] - 7 + 2, d: 6, r: 2 };
  out.push(S(k.slabOf(arm, CLAMP_Z, 4, P, 4, 0.5), { tone: "mid" }));
  out.push(D([at([arm.x + 4, 0, CLAMP_Z + 4]), at([arm.x + arm.w - 5, 0, CLAMP_Z + 4])], { size: 0.45 }));
  const thumb = [clamp.x + 7, clamp.y + clamp.d + 3];
  out.push(S(k.slabOf({ x: thumb[0] - 1.4, y: clamp.y + clamp.d, w: 2.8, d: 3, r: 0.8 }, CLAMP_Z + 1, 4, P, 2), { tone: "mid", crease: "none" }));
  out.push(S(k.cylinder(thumb[0], thumb[1] + 1.4, 2.6, CLAMP_Z, 6, P, 20), { tone: "mid" }));
  out.push(L(k.knurl(thumb[0], thumb[1] + 1.4, 2.6, CLAMP_Z, CLAMP_Z + 6, 18, P), { tone: "lo" }));
  return out.join("");
}

function carriage() {
  const out = [`<path class="iso-halo" d="${k.haloOf(k.insetPlan(CARRIAGE, 3), CARRIAGE_Z, 0.1, P)}" style="filter:blur(4px)"/>`];
  out.push(S(k.slabOf(CARRIAGE, CARRIAGE_Z, CARRIAGE_TOP - CARRIAGE_Z, P, 5, 0.6), { tone: "mid" }));
  out.push(D([-22, -8, 8, 22].map((x) => at([x, CARRIAGE.y + CARRIAGE.d - 2.6, CARRIAGE_TOP])), { size: 0.4, tone: "lo" }));
  out.push(L(k.lineOnTop([CARRIAGE.x, -15.5], [CARRIAGE.x + CARRIAGE.w, -15.5], CARRIAGE_TOP, P), { tone: "faint" }));
  out.push(L(k.lineOnTop([CARRIAGE.x, 15.5], [CARRIAGE.x + CARRIAGE.w, 15.5], CARRIAGE_TOP, P), { tone: "faint" }));
  BLOCKS.forEach((height, index) => {
    const plan = { x: -24 + STEP * index, y: -12, w: BLOCK_W, d: 24, r: 1 };
    out.push(S(k.slabOf(plan, CARRIAGE_TOP, height, P, 3, 0.5), { tone: "hi", crease: "lo" }));
    out.push(L(k.planOutline(k.insetPlan(plan, 2), CARRIAGE_TOP + height, P, 3), { tone: "faint" }));
  });
  const handle = [CARRIAGE.x + CARRIAGE.w - 8, CARRIAGE.y + CARRIAGE.d + 3];
  out.push(S(k.slabOf({ x: handle[0] - 2, y: CARRIAGE.y + CARRIAGE.d - 1, w: 4, d: 4, r: 1 }, CARRIAGE_Z + 1, 3, P, 2), { tone: "mid", crease: "none" }));
  out.push(S(k.cylinder(handle[0], handle[1] + 1, 3, CARRIAGE_Z, 5, P, 20), { tone: "mid" }));
  out.push(L(k.knurl(handle[0], handle[1] + 1, 3, CARRIAGE_Z, CARRIAGE_Z + 5, 18, P), { tone: "lo" }));
  return out.join("");
}

function plunger() {
  const out = [];
  out.push(S(k.cylinder(DIAL[0], DIAL[1], TIP_R, 0, 2.4, P, 20), { tone: "hi", lit: true }));
  out.push(S(k.cylinder(DIAL[0], DIAL[1], 1.4, 2.4, 50, P, 16), { tone: "hi", crease: "none", lit: true }));
  return out.join("");
}

function dial() {
  const out = [];
  const [x, y] = DIAL;
  out.push(S(k.cylinder(x, y, 2.9, 54, DIAL_Z - 54, P, 20), { tone: "mid" }));
  out.push(L(k.sideArc(x, y, 2.9, 60, P, 12), { tone: "lo" }));
  out.push(S(k.slabOf({ x: x - DIAL_R - 6, y: -4, w: 8, d: 8, r: 1.5 }, DIAL_Z + 2, CLAMP_Z - DIAL_Z - 2, P, 3, 0.4), { tone: "mid" }));
  out.push(S(k.cylinder(x, y, DIAL_R, DIAL_Z, DIAL_H, P, 64, 0.8), { tone: "hi", crease: "lo" }));
  out.push(L(k.knurl(x, y, DIAL_R, DIAL_TOP - 3.4, DIAL_TOP, 84, P, 0.3), { tone: "lo" }));
  out.push(L(k.sideArc(x, y, DIAL_R, DIAL_TOP - 3.4, P, 40), { tone: "faint" }));
  out.push(L(k.ring(x, y, DIAL_R - 2.2, DIAL_TOP, P, 64), { tone: "lo" }));
  const ticks = k.radialTicks(x, y, DIAL_R - 3, 50, 5, DIAL_TOP, [1.3, 2.8], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(S(k.slabOf({ x: x + DIAL_R - 1, y: -2.4, w: 5, d: 4.8, r: 1.2 }, DIAL_Z + 2, 5, P, 3), { tone: "mid" }));
  out.push(S(k.slabOf({ x: x + DIAL_R + 3.6, y: -3.2, w: 2.6, d: 6.4, r: 1.2 }, DIAL_Z + 1.2, 6.6, P, 3), { tone: "mid" }));
  out.push(L(k.ring(x, y, 1.6, DIAL_TOP, P, 16), { tone: "mid" }));
  out.push(k.faceTextSvg(k.topMatrix([x, y + 9], DIAL_TOP, P, "x"), "0.01", { size: 2.4, tone: "lo", anchor: "middle" }));
  return out.join("");
}

const needleAt = (turn) => {
  const angle = turn * Math.PI * 2;
  const [x, y] = DIAL;
  return k.lineOnTop([x - Math.sin(angle) * 3.4, y + Math.cos(angle) * 3.4], [x + Math.sin(angle) * (DIAL_R - 4), y - Math.cos(angle) * (DIAL_R - 4)], DIAL_TOP + 0.2, P);
};

const startX = STOPS[0];
const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "A dial indicator on a surface plate. A magnetic base holds a post and an arm; the arm carries a dial whose plunger rests on three gauge blocks, 18, 14 and 10 tall, on a carriage that slides along two rails. Wherever the carriage stops, the plunger rises to the block under it and the needle turns by the same amount.",
  body: [
    plate(),
    rails(),
    fixture(),
    `<g data-part="carriage" transform="${k.translateAlong(P, [startX, 0, 0])}">${carriage()}</g>`,
    `<g data-part="plunger" transform="${k.translateAlong(P, [0, 0, CARRIAGE_TOP + BLOCKS[0]])}">${plunger()}</g>`,
    dial(),
    `<path data-part="needle" class="iso-line" data-tone="lit" data-free="start" d="${needleAt(BLOCKS[0] / PER_TURN)}" style="stroke-width:1.1"/>`,
  ],
});

const live = `
const P = ${JSON.stringify(P)};
const BLOCKS = ${JSON.stringify(BLOCKS)};
const DIAL = ${JSON.stringify(DIAL)};
const DIAL_R = ${DIAL_R}, DIAL_TOP = ${DIAL_TOP}, PER_TURN = ${PER_TURN}, STEP = ${STEP}, BLOCK_W = ${BLOCK_W}, TIP_R = ${TIP_R}, BASE = ${CARRIAGE_TOP};
const REACH = ${JSON.stringify(REACH)};
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const carriage = svg.querySelector('[data-part="carriage"]');
const plunger = svg.querySelector('[data-part="plunger"]');
const needle = svg.querySelector('[data-part="needle"]');
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const stops = ${JSON.stringify(STOPS)};
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const heightUnder = (cx) => {
  let top = BASE;
  BLOCKS.forEach((height, index) => {
    const from = cx - 24 + STEP * index, to = from + BLOCK_W;
    if (to > DIAL[0] - TIP_R && from < DIAL[0] + TIP_R) top = Math.max(top, BASE + height);
  });
  return top;
};
const blockUnder = (cx) => BLOCKS.findIndex((_, index) => { const from = cx - 24 + STEP * index; return DIAL[0] >= from && DIAL[0] <= from + BLOCK_W; });
const needleAt = ${needleAt.toString().replace("k.lineOnTop", "lineOnTop")};
let x = ${startX}, target = x, tip = { at: BASE + BLOCKS[0], rate: 0 };
let frame = 0, last = 0, clock = 0, touring = true, visible = false, idleTimer = 0;
const tourAt = (t) => stops[Math.floor(t / 2.2) % stops.length];
function draw() {
  carriage.setAttribute("transform", translateAlong(P, [x, 0, 0]));
  plunger.setAttribute("transform", translateAlong(P, [0, 0, tip.at]));
  needle.setAttribute("d", needleAt((tip.at - BASE) / PER_TURN));
  const index = blockUnder(x);
  const text = (index < 0 ? "between blocks" : "block " + (index + 1)) + " · reads " + (tip.at - BASE).toFixed(1) + " px";
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute("aria-valuenow", String(Math.round(tip.at - BASE)));
  stage.setAttribute("aria-valuetext", text);
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  const calm = still.matches;
  if (touring) { clock += dt; target = tourAt(clock); }
  x = calm ? target : x + (target - x) * (1 - Math.exp(-dt / 0.28));
  if (Math.abs(target - x) < 0.01) x = target;
  const want = heightUnder(x);
  const stiff = 420, drag = calm ? 2 * Math.sqrt(420) : 26;
  for (let i = 0; i < 4; i++) { tip.rate += ((want - tip.at) * stiff - tip.rate * drag) * dt / 4; tip.at += tip.rate * dt / 4; }
  if (Math.abs(want - tip.at) < 0.005 && Math.abs(tip.rate) < 0.005) { tip.at = want; tip.rate = 0; }
  draw();
  const settled = !touring && x === target && tip.rate === 0 && tip.at === want;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const steer = (next) => { touring = false; target = clamp(next, REACH[0], REACH[1]); clearTimeout(idleTimer); idleTimer = setTimeout(() => { touring = !still.matches; clock = 0; run(); }, 3600); run(); };
new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
if (still.matches) touring = false;
stage.addEventListener("pointermove", (event) => {
  const box = svg.getBoundingClientRect();
  const share = clamp(((event.clientX - box.left) / box.width - 0.25) / 0.5, 0, 1);
  steer(REACH[0] + share * (REACH[1] - REACH[0]));
});
stage.addEventListener("pointerleave", () => steer(target));
stage.addEventListener("keydown", (event) => {
  const here = stops.reduce((best, stop, index) => (Math.abs(stop - target) < Math.abs(stops[best] - target) ? index : best), 0);
  let to = null;
  if (event.key === "ArrowRight" || event.key === "ArrowUp") to = Math.max(0, here - 1);
  if (event.key === "ArrowLeft" || event.key === "ArrowDown") to = Math.min(stops.length - 1, here + 1);
  if (event.key === "Home") to = 0;
  if (event.key === "End") to = stops.length - 1;
  if (to === null) return;
  event.preventDefault();
  steer(stops[to]);
});
draw();
`;

const body = k.plateHtml({
  fig: "Fig 1",
  title: "Dial indicator",
  hint: "Hover to slide the carriage",
  readout: `block 1 · reads ${BLOCKS[0].toFixed(1)} px`,
  keys: [
    { mark: "lit", label: "Plunger and needle: what moves when the height changes" },
    { mark: "raised", label: "Three gauge blocks, 18, 14 and 10 tall" },
  ],
  caption:
    "A dial indicator on a surface plate. Slide the carriage and the plunger rides up or down onto the block beneath it; one turn of the needle is 20 px of travel, so every block reads its own height.",
  body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="Dial indicator: arrow keys move the carriage from block to block" aria-valuemin="0" aria-valuemax="18" aria-valuenow="18">${svg}</div>`,
});

writeFileSync(join(HERE, theme === "light" ? "dial-indicator-light.html" : "dial-indicator.html"), k.pageHtml({ title: "Dial indicator", theme, body, script: kitScript() + live }));
console.log("wrote", theme === "light" ? "dial-indicator-light.html" : "dial-indicator.html");
```

### examples/push-button/build.mjs

```js
import { existsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import { kitScript } from "../../scripts/inline-kit.mjs";
import { pdfButton } from "../../kit/pdf-button.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";

const WIDTH = 600;
const HEIGHT = 380;

const PLATE = { x: -120, y: -62, w: 240, d: 124, r: 8 };
const PLATE_H = 10;
const FOOT_H = 5;

const BASE = { x: -80, y: -20, w: 64, d: 40, r: 3 };
const BASE_H = 8;
const POSTS = [[-70, 0], [-26, 0]];
const POST_TOP = 24;
const STEM = [-48, 0];
const GAP = 7;
const BRIDGE = { x: -73, y: -5, w: 50, d: 10, r: 1.5 };
const BRIDGE_H = 2.5;
const BRIDGE_UP = POST_TOP + GAP;
const FRAME_TOP = 60;
const TOP_PLATE = { x: -82, y: -8, w: 68, d: 16, r: 2 };
const TOP_H = 4;
const CAP_UP = 76;
const CAP_R = 9;
const CAP_H = 6;
const SPRING_R = 4.6;
const SPRING_TURNS = 6;

const HOLDER = { x: 40, y: -44, w: 36, d: 28, r: 3 };
const CELL = [58, -30];
const CELL_R = 11;
const CELL_Z = 4;
const CELL_H = 44;

const SOCKET_BASE = { x: 52, y: 20, w: 28, d: 24, r: 3 };
const SOCKET = [66, 32];
const SOCKET_Z = 6;
const SOCKET_H = 9;
const GLOBE_R = 10;
const GLOBE_Z = SOCKET_Z + SOCKET_H + GLOBE_R - 1;

const VOLTS = 1.5;
const AMPS = 0.3;

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [STEM[0], STEM[1], CAP_UP + CAP_H + 2], [SOCKET[0], SOCKET[1], GLOBE_Z + GLOBE_R]],
  WIDTH,
  HEIGHT,
  { pad: 30, azimuth: 42 },
);

const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const piece = (id, html) => `<g data-piece="${id}">${html}</g>`;
const depth = (x, y, z = 0) => k.depthOf([x, y, z], P);

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of k.corners(PLATE, 22).sort((a, b) => depth(...a) - depth(...b))) {
    out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  const strip = { x: -112, y: PLATE.y + PLATE.d - 13, w: 150, d: 6, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.8, 0.6, [1.8, 3.4], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  const label = { x: 50, y: PLATE.y + PLATE.d - 15, w: 58, d: 9, r: 1.2 };
  out.push(S(k.slabOf(label, 0, 0.8, P, 3), { tone: "mid", crease: "none" }));
  out.push(k.faceTextSvg(k.topMatrix([label.x + 4, label.y + 6], 0.8, P, "x"), `${VOLTS} V · ${AMPS.toFixed(1)} A`, { size: 3.4, tone: "lo" }));
  out.push(D([at([label.x + 2, label.y + 4.5, 0.8]), at([label.x + label.w - 2, label.y + 4.5, 0.8])], { size: 0.4 }));
  return out.join("");
}

const WIRES = [
  [[74, -20, 4], [80, -12, 0.4], [96, -12, 0.4], [96, 52, 0.4], [76, 52, 0.4], [76, 44, 6]],
  [[56, 44, 6], [56, 52, 0.4], [-26, 52, 0.4], [-26, 28, 0.4], [-26, 20, BASE_H]],
  [[-70, 20, BASE_H], [-70, 30, 0.4], [-100, 30, 0.4], [-100, -42, 0.4], [30, -42, 0.4], [30, -20, 0.4], [42, -20, 4]],
];

function wires() {
  return WIRES.map((route, index) => {
    const points = route.map(at);
    return `<g class="pb-wire" data-wire="${index}">${k.wireSvg(points[0], points[points.length - 1], { via: points.slice(1, -1), tone: "lo", size: 1.1 })}</g>`;
  }).join("");
}

function holder() {
  const out = [];
  out.push(S(k.slabOf(HOLDER, 0, 4, P, 4, 0.6), { tone: "lo" }));
  out.push(S(k.cylinder(CELL[0], CELL[1], CELL_R + 2, 4, 2, P, 40), { tone: "lo" }));
  for (const [x, y] of [[42, -20], [74, -20]]) {
    out.push(L(k.ring(x, y, 2.4, 4, P, 16), { tone: "mid" }));
    out.push(D([at([x, y, 4])], { size: 0.55 }));
  }
  return out.join("");
}

function cell() {
  const out = [];
  const [x, y] = CELL;
  out.push(S(k.cylinder(x, y, CELL_R, CELL_Z, CELL_H, P, 48, 0.8), { tone: "mid" }));
  out.push(L([CELL_Z + 9, CELL_Z + CELL_H - 8].map((z) => k.sideArc(x, y, CELL_R, z, P, 32)).join(""), { tone: "faint" }));
  out.push(S(k.cylinder(x, y, 4, CELL_Z + CELL_H, 3, P, 24), { tone: "hi" }));
  out.push(k.faceTextSvg(k.topMatrix([x - 3, y + 8], CELL_Z + CELL_H, P, "x"), `${VOLTS} V`, { size: 2.6, tone: "lo" }));
  out.push(S(k.slabOf({ x: x + CELL_R - 0.5, y: y + 6, w: 2, d: 4, r: 0.5 }, 4, CELL_H + 2, P, 2), { tone: "hi", crease: "none" }));
  out.push(S(k.slabOf({ x: x + 4, y: y + 6.5, w: CELL_R - 3.5, d: 3, r: 0.5 }, CELL_Z + CELL_H + 1.4, 1.2, P, 2), { tone: "hi", crease: "none" }));
  return out.join("");
}

function socket() {
  const out = [];
  const [x, y] = SOCKET;
  out.push(S(k.slabOf(SOCKET_BASE, 0, SOCKET_Z, P, 4, 0.6), { tone: "mid" }));
  for (const [tx, ty] of [[56, 41], [76, 41]]) {
    out.push(L(k.ring(tx, ty, 2.2, SOCKET_Z, P, 16), { tone: "mid" }));
    out.push(D([at([tx, ty, SOCKET_Z])], { size: 0.55 }));
  }
  out.push(S(k.cylinder(x, y, 6.5, SOCKET_Z, SOCKET_H, P, 36, 0.6), { tone: "mid" }));
  out.push(L([2, 4, 6].map((dz) => k.sideArc(x, y, 6.5, SOCKET_Z + dz, P, 24)).join(""), { tone: "lo" }));
  return out.join("");
}

function globe() {
  const c = at([SOCKET[0], SOCKET[1], GLOBE_Z]);
  const r = P.scale * GLOBE_R;
  const neck = at([SOCKET[0], SOCKET[1], SOCKET_Z + SOCKET_H]);
  const f0 = [c[0] - r * 0.32, c[1] + r * 0.05];
  const f1 = [c[0] + r * 0.32, c[1] + r * 0.05];
  const zig = Array.from({ length: 9 }, (_, i) => [f0[0] + ((f1[0] - f0[0]) * i) / 8, f0[1] + (i % 2 ? -1.6 : 1.6)]);
  const supports = `M${(neck[0] - 2.4).toFixed(1)} ${neck[1].toFixed(1)}L${f0[0].toFixed(1)} ${f0[1].toFixed(1)}M${(neck[0] + 2.4).toFixed(1)} ${neck[1].toFixed(1)}L${f1[0].toFixed(1)} ${f1[1].toFixed(1)}`;
  return `<g class="pb-globe"><circle class="pb-glass" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r.toFixed(1)}"/><path class="iso-line" data-tone="lo" d="${supports}"/><path class="iso-line pb-filament" data-tone="mid" data-free="both" d="${k.pathOf(zig)}"/><path class="iso-line" data-tone="faint" data-free="both" d="M${(c[0] - r * 0.55).toFixed(1)} ${(c[1] - r * 0.35).toFixed(1)}Q${(c[0] - r * 0.4).toFixed(1)} ${(c[1] - r * 0.7).toFixed(1)} ${(c[0] - r * 0.05).toFixed(1)} ${(c[1] - r * 0.72).toFixed(1)}"/></g>`;
}

function glow() {
  const c = at([SOCKET[0], SOCKET[1], GLOBE_Z]);
  return `<defs><radialGradient id="pb-glow-g"><stop offset="0" class="pb-stop-0"/><stop offset=".35" class="pb-stop-1"/><stop offset="1" class="pb-stop-2"/></radialGradient></defs><circle class="pb-glow" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${(P.scale * 34).toFixed(1)}" fill="url(#pb-glow-g)"/>`;
}

function switchBase() {
  const out = [];
  out.push(S(k.slabOf(BASE, 0, BASE_H, P, 4, 0.8), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(BASE, 3), BASE_H, P, 4), { tone: "faint" }));
  for (const [x] of POSTS) {
    out.push(L(k.ring(x, 20 - 3, 2.4, BASE_H, P, 16), { tone: "mid" }));
    out.push(D([at([x, 17, BASE_H])], { size: 0.55 }));
  }
  return out.join("");
}

function posts() {
  return POSTS.map(([x, y]) => S(k.cylinder(x, y, 4.5, BASE_H, POST_TOP - 2 - BASE_H, P, 28), { tone: "mid" }) + S(k.cylinder(x, y, 5, POST_TOP - 2, 2, P, 28), { tone: "hi" })).join("");
}

const column = (x0) => S(k.slabOf({ x: x0, y: -6, w: 6, d: 12, r: 1.2 }, BASE_H, FRAME_TOP - BASE_H, P, 3, 0.5), { tone: "mid" });
const COLUMNS = [-80, -22].map((x0) => ({ x0, depth: depth(x0 + 3, 0, 30) })).sort((a, b) => a.depth - b.depth);

function lower() {
  const out = [];
  out.push(S(k.slabOf(BRIDGE, BRIDGE_UP, BRIDGE_H, P, 3, 0.5), { tone: "hi", lit: true }));
  out.push(D([at([BRIDGE.x + 4, 0, BRIDGE_UP + BRIDGE_H]), at([BRIDGE.x + BRIDGE.w - 4, 0, BRIDGE_UP + BRIDGE_H])], { size: 0.5, tone: "lo" }));
  out.push(S(k.cylinder(STEM[0], STEM[1], 2.2, BRIDGE_UP + BRIDGE_H, CAP_UP - BRIDGE_UP - BRIDGE_H, P, 18), { tone: "hi", crease: "none" }));
  return out.join("");
}

function topPlate() {
  const out = [S(k.slabOf(TOP_PLATE, FRAME_TOP, TOP_H, P, 3, 0.5), { tone: "mid" })];
  out.push(L(k.ring(STEM[0], STEM[1], 3.2, FRAME_TOP + TOP_H, P, 20), { tone: "lo" }));
  out.push(D([at([TOP_PLATE.x + 3, 0, FRAME_TOP + TOP_H]), at([TOP_PLATE.x + TOP_PLATE.w - 3, 0, FRAME_TOP + TOP_H])], { size: 0.5 }));
  return out.join("");
}

function springPath(capBottom) {
  const from = FRAME_TOP + TOP_H + 0.6;
  const to = capBottom - 0.6;
  return Array.from({ length: SPRING_TURNS }, (_, i) => k.ring(STEM[0], STEM[1], SPRING_R, from + ((to - from) * (i + 0.5)) / SPRING_TURNS, P, 24)).join("");
}

function cap() {
  const out = [];
  out.push(S(k.cylinder(STEM[0], STEM[1], CAP_R, CAP_UP, CAP_H, P, 48, 1), { tone: "hi", lit: true }));
  out.push(L(k.knurl(STEM[0], STEM[1], CAP_R, CAP_UP + 0.6, CAP_UP + CAP_H - 1, 54, P, 0.3), { tone: "lo" }));
  out.push(L(k.ring(STEM[0], STEM[1], CAP_R - 2.6, CAP_UP + CAP_H, P, 40), { tone: "faint" }));
  return out.join("");
}

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "A push button on a bench plate, wired in a loop with a 1.5 volt cell in a holder and a small bulb in a socket. Inside the button's open frame, a spring holds a plunger and a copper bridge 7 units above two contact posts. Press the cap and the bridge comes down onto both posts, closing the loop, and the bulb lights.",
  body: [
    plate(),
    glow(),
    piece("wires", wires()),
    piece("cell", holder() + cell()),
    piece("frame", switchBase() + column(COLUMNS[0].x0)),
    piece("contacts", posts()),
    `<g data-piece="bridge" data-move>${lower()}</g>`,
    piece("frame", column(COLUMNS[1].x0) + topPlate()),
    `<g data-piece="spring"><path class="iso-line pb-spring" data-tone="mid" d="${springPath(CAP_UP)}"/></g>`,
    `<g data-piece="cap" data-move>${cap()}</g>`,
    piece("bulb", socket() + globe()),
  ],
});

const CSS = `
.pb-glass{fill:var(--anatomy-paper);fill-opacity:.55;stroke:var(--anatomy-hi);stroke-width:var(--anatomy-weight);vector-effect:non-scaling-stroke;transition:fill .25s var(--anatomy-ease)}
.pb-glow{opacity:var(--pb-on,0);pointer-events:none;mix-blend-mode:var(--pb-blend,screen)}
.pb-stop-0{stop-color:var(--pb-glow-0)}.pb-stop-1{stop-color:var(--pb-glow-1)}.pb-stop-2{stop-color:var(--pb-glow-2)}
.iso{--pb-glow-0:#ffd98a;--pb-glow-1:#ffb84a55;--pb-glow-2:#ff9d2a00;--pb-hot:#ffd98a}
.iso[data-theme="light"]{--pb-glow-0:#ffcf6a;--pb-glow-1:#ffb84a40;--pb-glow-2:#ff9d2a00;--pb-hot:#e08a12;--pb-blend:multiply}
.pb-filament{transition:stroke .15s}
.iso-stage[data-on] .pb-filament{stroke:var(--pb-hot);stroke-width:1.2}
.iso-stage[data-on] .pb-glass{fill:var(--pb-glow-0);fill-opacity:.35}
.iso-stage[data-on] .pb-wire .iso-line{stroke:var(--anatomy-lit)}
.iso-stage{cursor:pointer;touch-action:manipulation}
`;

const live = `
const P = ${JSON.stringify(P)};
const TRAVEL = ${GAP};
const STEM = ${JSON.stringify(STEM)};
const FRAME_TOP = ${FRAME_TOP}, TOP_H = ${TOP_H}, CAP_UP = ${CAP_UP}, SPRING_R = ${SPRING_R}, TURNS = ${SPRING_TURNS};
const VOLTS = ${VOLTS}, AMPS = ${AMPS};
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const movers = [...svg.querySelectorAll("[data-move]")];
const spring = svg.querySelector(".pb-spring");
const flows = [...svg.querySelectorAll(".pb-wire .iso-line")];
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let target = 0, pos = 0, rate = 0, glowAt = 0, on = false;
let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idleTimer = 0, held = false;
const springPath = (capBottom) => {
  const from = FRAME_TOP + TOP_H + 0.6, to = capBottom - 0.6;
  let d = "";
  for (let i = 0; i < TURNS; i++) d += ring(STEM[0], STEM[1], SPRING_R, from + ((to - from) * (i + 0.5)) / TURNS, P, 24);
  return d;
};
function draw() {
  const dz = -TRAVEL * pos;
  const t = translateAlong(P, [0, 0, dz]);
  for (const g of movers) g.setAttribute("transform", t);
  spring.setAttribute("d", springPath(CAP_UP + dz));
  stage.style.setProperty("--pb-on", glowAt.toFixed(3));
  if (on) stage.setAttribute("data-on", ""); else stage.removeAttribute("data-on");
  for (const line of flows) { if (on) line.setAttribute("data-flow", ""); else line.removeAttribute("data-flow"); }
  const text = on ? "closed · " + VOLTS + " V · " + AMPS.toFixed(2) + " A" : pos > 0.02 ? "pressing · " + (TRAVEL * (1 - pos)).toFixed(1) + " px to contact" : "open · 0 A";
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute("aria-pressed", on ? "true" : "false");
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  const calm = still.matches;
  if (touring) { clock += dt; target = clock % 2.8 > 1.6 && clock % 2.8 < 2.5 ? 1 : 0; }
  if (calm) { pos = target; rate = 0; }
  else {
    const stiff = 520, drag = 30;
    for (let i = 0; i < 4; i++) { rate += ((target - pos) * stiff - rate * drag) * dt / 4; pos += rate * dt / 4; }
    if (pos > 1) { pos = 1; rate = -rate * 0.18; }
    if (pos < 0) { pos = 0; rate = -rate * 0.3; }
  }
  on = pos > 0.985;
  const want = on ? 1 : 0;
  glowAt = calm ? want : glowAt + (want - glowAt) * (1 - Math.exp(-dt / (want ? 0.06 : 0.22)));
  if (Math.abs(want - glowAt) < 0.002) glowAt = want;
  draw();
  const settled = !touring && Math.abs(target - pos) < 1e-3 && Math.abs(rate) < 1e-3 && glowAt === want;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const press = (down) => { touring = false; target = down ? 1 : 0; clearTimeout(idleTimer); if (!down) idleTimer = setTimeout(() => { touring = !still.matches; clock = 0; run(); }, 4000); run(); };
new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
stage.addEventListener("pointerdown", (event) => { held = true; stage.setPointerCapture?.(event.pointerId); press(true); });
stage.addEventListener("pointerup", () => { held = false; press(false); });
stage.addEventListener("pointercancel", () => { held = false; press(false); });
stage.addEventListener("keydown", (event) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); if (!event.repeat) press(true); } });
stage.addEventListener("keyup", (event) => { if (event.key === " " || event.key === "Enter") press(false); });
draw();
`;

const PDF = "push-button-poster-a4.pdf";
const body = k.plateHtml({
  fig: "Fig 1",
  title: "Push button",
  hint: "Press and hold",
  readout: "open · 0 A",
  keys: [
    { mark: "lit", label: "Cap and copper bridge: what moves when you press" },
    { mark: "raised", label: "Two contact posts: the gap the bridge closes" },
  ],
  caption: `A push button wired in a loop with a ${VOLTS} V cell and a small bulb. A spring holds the copper bridge ${GAP} px above two contact posts, so no current can flow. Press the cap and the bridge lands on both posts, the loop closes, and about ${AMPS} A lights the bulb. Let go and the spring lifts the bridge off again.`,
  body: `${existsSync(join(HERE, PDF)) ? pdfButton(PDF) : ""}<div class="iso-stage" tabindex="0" role="button" aria-pressed="false" aria-label="Push button: press and hold the figure, or hold Space, to close the circuit and light the bulb">${svg}</div>`,
});

const name = theme === "light" ? "push-button-light.html" : "push-button.html";
writeFileSync(join(HERE, name), k.pageHtml({ title: "Push button", theme, body: `<style>${CSS}</style>${body}`, script: kitScript() + live }));
console.log("wrote", name);
```

### examples/push-button/sheet.mjs

```js
const piece = (id) => `[data-piece="${id}"]`;
const press = `document.querySelector(".iso-stage").dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1 }))`;
const release = `document.querySelector(".iso-stage").dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }))`;

export default {
  page: "push-button-light.html",
  out: "push-button",
  views: {
    off: {},
    on: { actions: [["eval", press], ["wait", 400]], reset: [["eval", release], ["wait", 400]] },
  },

  name: "Push button",
  title: "Push button: how a switch closes a circuit",
  number: "AN-003",
  tagline: "A loop, a gap and a spring",
  question: "How does a button turn a light on?",
  lead: "A battery can only push current round a closed loop. The button is a gap in that loop: a spring holds a copper bridge just above two contact posts. Press the cap and the bridge lands on both posts, the loop closes and the bulb lights. Let go and the spring opens the gap again.",
  quote: "No loop, no current",
  numbers: [
    ["1.5", "V", "from the cell"],
    ["0.30", "A", "round the closed loop"],
    ["0.45", "W", "in the bulb"],
    ["7", "px", "gap the bridge closes"],
  ],
  spec: [
    ["Cell", "1.5 V"],
    ["Current", "0.30 A when closed"],
    ["Power", "0.45 W"],
    ["Travel", "7 px to contact"],
    ["Action", "Momentary, spring return"],
  ],
  why: {
    title: "Why a spring?",
    text: "The spring keeps the button open until you press it, and opens it again the moment you let go. That is a momentary switch, the kind in a doorbell. A light switch adds a latch so it stays where you leave it.",
  },

  parts: [
    { id: "cap", name: "Cap", say: "Where your finger pushes; it carries the plunger.", select: piece("cap") },
    { id: "spring", name: "Return spring", say: "Holds the button open and lifts it when you let go.", select: piece("spring") },
    { id: "bridge", name: "Copper bridge", say: "Rides on the plunger and closes the gap between the posts.", select: piece("bridge") },
    { id: "contacts", name: "Contact posts", say: "Two brass posts, one for each end of the gap.", select: piece("contacts") },
    { id: "frame", name: "Frame and base", say: "An insulating block and a frame that guides the plunger.", select: piece("frame") },
    { id: "cell", name: "1.5 V cell", say: "Pushes current round the loop once it is closed.", select: piece("cell") },
    { id: "bulb", name: "Bulb", say: "Glows when current runs through its thin filament.", select: piece("bulb") },
    { id: "wires", name: "Wires", say: "Carry current from the cell, through the button, to the bulb and back.", select: piece("wires") },
  ],

  main: { view: "on" },
  inset: { label: "Released", view: "off" },
  steps: [
    { view: "off", title: "The loop is open", text: "The spring holds the bridge 7 px above the posts, so there is a gap in the loop and no current flows.", focus: ["spring", "bridge", "contacts"] },
    { view: "on", title: "Press the cap", text: "The cap pushes the plunger down and squeezes the spring.", focus: ["cap", "spring"] },
    { view: "on", title: "The bridge lands", text: "The copper bridge comes down onto both posts and closes the gap.", focus: ["bridge", "contacts"] },
    { view: "on", title: "Current goes round", text: "With the loop closed, 1.5 V pushes about 0.3 A from the cell, through the button and the bulb, and back.", focus: ["wires", "cell", "bulb"] },
    { view: "on", title: "The bulb lights", text: "The current heats the bulb's thin filament until it glows: about 0.45 W.", focus: ["bulb"] },
  ],
  details: [
    { view: "on", title: "The gap, closed", text: "The bridge sits on both posts while you hold the cap down.", around: ["bridge", "contacts"], focus: ["bridge", "contacts"] },
    { view: "on", title: "The bulb", text: "A thin filament in a glass globe, in a threaded socket.", around: ["bulb"], focus: ["bulb"] },
    { view: "on", title: "The cell", text: "A 1.5 V cell in a holder; a strap carries the top terminal down.", around: ["cell"], focus: ["cell"] },
  ],
};
```

### examples/raptor-engine/build.mjs

```js
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import * as G from "../../kit/lathe.mjs";
import { tubePieces, tubeSvg, crossingsOf } from "../../kit/tube.mjs";
import * as A from "../../kit/audit.mjs";
import { glCamera } from "../../kit/gl.mjs";
import { glScript } from "../../scripts/inline-kit.mjs";
import { pdfButton } from "../../kit/pdf-button.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";
const DEG = Math.PI / 180;

const W = 932;
const H = 900;
const AZIMUTH = 38;
const ELEVATION = 27;
const Z_EXIT = 172;
const TOP = 310;
const BEAM_Z = Z_EXIT + TOP + 23;
const BEAM_H = 28;
const DECK = { x: -150, y: -150, w: 300, d: 300, r: 10 };
const DECK_H = 15;
const FOOT_H = 8;
const COLUMN = 24;
const COLUMN_AT = [
  [-124, 124],
  [124, -124],
];
const CONE_TIP = 32;
const CHAMBER_BAR = 300;
const SEA_LEVEL_TF = 230;
const EXIT_M = 1.3;
const BACK_TF = (101325 * Math.PI * (EXIT_M / 2) ** 2) / 9806.65;

const P = k.fitProjection(
  [
    ...k.boxCorners(DECK, -DECK_H - FOOT_H, 0),
    [COLUMN_AT[0][0] - COLUMN, COLUMN_AT[0][1] + COLUMN, BEAM_Z + BEAM_H],
    [COLUMN_AT[1][0] + COLUMN, COLUMN_AT[1][1] - COLUMN, BEAM_Z + BEAM_H],
    [-190 / Math.SQRT2, 190 / Math.SQRT2, BEAM_Z + BEAM_H],
    [190 / Math.SQRT2, -190 / Math.SQRT2, BEAM_Z + BEAM_H],
  ],
  W,
  H,
  { pad: 26, azimuth: AZIMUTH, elevation: ELEVATION },
);
const V = G.viewOf(P);
const KS = G.scaleOf(P);
const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const FADE = [0.04, 0.42];
const Faded = (list, style) => k.fadedSvg(list, style);

const polar = (deg, r, s, centre = [0, 0]) => [centre[0] + r * Math.cos(deg * DEG), centre[1] + r * Math.sin(deg * DEG), Z_EXIT + s];
const dir = (deg) => [Math.cos(deg * DEG), Math.sin(deg * DEG), 0];
const ENGINE = G.frameOf([0, 0, Z_EXIT], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const FTP_DEG = -20;
const FTP_AT = [72 * Math.cos(FTP_DEG * DEG), 72 * Math.sin(FTP_DEG * DEG)];
const FTP = G.frameOf([FTP_AT[0], FTP_AT[1], Z_EXIT], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const ftp = (deg, r, s) => G.pointOf(FTP, s, r, deg * DEG);
const DECKF = G.frameOf([0, 0, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const out = (deg, r, z) => [r * Math.cos(deg * DEG), r * Math.sin(deg * DEG), z];
const LUGS = [
  [135, 185],
  [-45, -45],
];

const PIECES = {
  gimbal: { name: "Gimbal and thrust puck", say: "gimbal · carries 230 tf into the stand", move: [0, 0, 0] },
  otp: { name: "Oxygen turbopump", say: "oxygen turbopump · spun by oxygen-rich gas", move: [0, 0, -26] },
  orpb: { name: "Oxygen-rich preburner", say: "oxygen-rich preburner · all the oxygen", move: [0, 0, -52] },
  lox: { name: "Oxygen duct and main valve", say: "oxygen duct · pump to preburner", move: out(166, 52, -12) },
  chamber: { name: "Injector and main chamber", say: "main chamber · 300 bar · no igniter", move: [0, 0, -80] },
  nozzle: { name: "Nozzle", say: "nozzle · 1.3 m exit · methane cooled", move: [0, 0, -120] },
  ftp: { name: "Methane turbopump and fuel-rich preburner", say: "methane turbopump · spun by fuel-rich gas", move: out(FTP_DEG, 70, -46) },
  hotgas: { name: "Hot-gas manifold", say: "hot-gas manifold · fuel-rich gas to the injector", move: out(FTP_DEG, 36, -62) },
  downcomer: { name: "Downcomer and main fuel valve", say: "downcomer · methane to the cooling jacket", move: out(40, 66, -84) },
  plumbing: { name: "Plumbing", say: "plumbing", move: [0, 0, 0] },
  controller: { name: "Engine controller and harness", say: "engine controller", move: out(70, 70, -28) },
  stand: { name: "Stand", say: "", move: [0, 0, 0] },
};

const STAGGER = ["nozzle", "downcomer", "controller", "plumbing", "lox", "ftp", "hotgas", "chamber", "orpb", "otp", "gimbal", "stand"];
const SPRING = { stagger: 0.035, stiffness: 64, damping: 14.2, substeps: 4 };
const R = A.recorder(P, { order: STAGGER, spring: SPRING });
const { items, nameFor } = R;
const record = R.solid;
const rideOf = (piece, move) => (move ? Object.keys(PIECES).find((id) => PIECES[id].move === move) ?? piece : piece);
function put(piece, ref, svg, { bias = 0, move, ride, shapes = [], name, route, chunk } = {}) {
  R.put({ piece, ride: ride ?? rideOf(piece, move), at: ref, bias, svg, move: move ?? PIECES[piece].move, shapes, name: name ?? nameFor(`${piece}.item`), route, chunk });
}
function tubeItems(piece, route, r, { name, tone = "hi", bias = 0, move, maxLength, spacing, closed = false, owner, touch, bundle, limp = false, breaks = [], gaps = [], caps = true, ends = [true, true], rims, free = [false, false] } = {}) {
  const id = nameFor(name ?? `${piece}.tube`);
  R.route(id, route, r, { owner: owner ?? id, touch, bundle, limp, gaps, closed, ends, rims, free, piece, move: move ?? PIECES[piece].move, ride: rideOf(piece, move) });
  tubePieces(route, r, P, { maxLength, spacing, closed, breaks, gaps, caps }).forEach((part, index) =>
    put(piece, part.mid, tubeSvg(part, { tone }), { bias, move, name: `${id}:${index}`, route: id, chunk: index, shapes: [A.tube(part.points, part.radii)] }),
  );
  return id;
}

const ex = (F, s) => [F.o[0], F.o[1], F.o[2] + s];

function turned(piece, F, profile, style = {}, { extra = "", inner = "", bias = 0, move, rims, bevel = 0, steps, name, owner, smooth = profile.some((point) => point[2]) } = {}) {
  const paths = G.solidOf(profile, F, P, { bevel, smooth: smooth === true ? { rows: Math.max(...profile.map(([, r]) => r)) < 20 ? 3 : 5 } : smooth, ...(rims ? { rims } : {}), ...(steps ? { steps } : {}) });
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const id = nameFor(name ?? `${piece}.turned${Math.round(profile[0][0])}`);
  const shape = record(A.solid(F, profile, { name: id, owner, curve: smooth && !smooth.slope ? profile : undefined }));
  put(piece, G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone: "hi", ...style, inner: inner ? Ln(inner, { tone: "faint" }) : "" }) + extra, { bias, move, name: id, shapes: [shape] });
  return shape;
}

function band(piece, F, s0, s1, r, style = {}, options = {}) {
  return turned(piece, F, [
    [s0, r],
    [s1, r],
  ], style, options);
}

function flangeAt(piece, centre, axis, r, thick, { bolts = 8, tone = "hi", move, bias = 0, boltR, name, owner } = {}) {
  const F = G.frameAlong(centre, axis);
  const id = nameFor(name ?? `${piece}.flange`);
  const paths = G.disc(-thick / 2, thick / 2, r, F, P);
  const faces = [];
  const towards = G.dot3(F.a, V) > 0 ? thick / 2 : -thick / 2;
  if (Math.abs(G.dot3(F.a, V)) > 0.12 && bolts) faces.push(Dots(G.dotsOf(F, towards, boltR ?? r * 0.74, bolts, P, { all: true }), { size: 0.42, tone: "mid" }));
  put(piece, centre, S(paths, { tone }) + faces.join(""), { bias, move, name: id, shapes: [record(A.disc(F, -thick / 2, thick / 2, r, { name: id, owner }))] });
}

function pipe(piece, control, r, { bend = 2.6, tone = "hi", flanges = [true, true], flangeR = 1.55, coupling = false, bands = [], bellows = null, valve = null, move, bias = 0, maxLength = 26, spacing, name, touch, breaks = [], gaps: extra = [], free } = {}) {
  const flangeRs = [flangeR].flat().length > 1 ? [flangeR].flat() : [flangeR, flangeR].flat();
  if (coupling) flanges = [flanges[0], false];
  const line = G.fillet(control, Math.max(r * bend, 3), r > 3 ? 24 : 12, { P, tube: r });
  const total = G.pathLength(line);
  const collars = [];
  [[0, -1], [total, 1]].forEach(([along, sign], index) => {
    if (!flanges[index]) return;
    const thick = Math.max(0.9, r * 0.55);
    const tangent = G.tangentAlong(line, along);
    collars.push({ kind: "flange", centre: G.add3(G.pointAlong(line, along), G.mul3(tangent, (-sign * thick) / 2)), tangent, radius: r * flangeRs[index], thick, gap: sign < 0 ? [0, thick] : [total - thick, total] });
  });
  if (coupling) {
    const thick = Math.max(1.6, r * 1.4);
    collars.push({ kind: "coupling", centre: G.pointAlong(line, total - thick / 2), tangent: G.tangentAlong(line, total), radius: r * 1.5, thick, gap: [total - thick, total] });
  }
  const ring = (along, radius, thick, kind) => collars.push({ kind, centre: G.pointAlong(line, along), tangent: G.tangentAlong(line, along), radius, thick, gap: [along - thick / 2, along + thick / 2] });
  for (const share of bands) ring(total * share, r * 1.18, Math.max(0.8, r * 0.7), "band");
  if (bellows) {
    const [from, to, count] = bellows;
    for (let index = 0; index < count; index++) ring(total * (from + ((to - from) * index) / (count - 1)), r * 1.26, Math.max(0.6, r * 0.3), "bellows");
  }
  const gaps = [...collars.map(({ gap }) => gap), ...extra];
  if (valve) {
    const along = valve[0] > 1 ? valve[0] : total * valve[0];
    gaps.push([along - valve[1] * 2.4, along + valve[1] * 2.4]);
  }
  const owner = tubeItems(piece, line, r, { name: name ?? `${piece}.pipe`, tone, bias, move, maxLength, spacing: spacing ?? Math.max(0.8, Math.min(2.4, r * 0.18)), touch, gaps, breaks, free, rims: flanges.map((flanged, index) => (flanged ? r * flangeRs[index] : index && coupling ? r * 1.5 : r)) });
  for (const { kind, centre, tangent, radius, thick } of collars)
    flangeAt(piece, centre, tangent, radius, thick, { bolts: kind === "flange" && r > 3 ? 8 : 0, tone: kind === "flange" || kind === "coupling" ? tone : "mid", move, bias, name: `${owner}.${kind}`, owner });
  line.owner = owner;
  return line;
}

function boxAt(piece, plan, z, h, style = {}, { extra = "", bias = 0, move, bevel = 0.5, steps = 3, name, owner } = {}) {
  const centre = [plan.x + plan.w / 2, plan.y + plan.d / 2, z + h / 2];
  const id = nameFor(name ?? `${piece}.box`);
  put(piece, centre, S(k.slabOf(plan, z, h, P, steps, bevel), { tone: "hi", ...style }) + extra, { bias, move, name: id, shapes: [record(A.box([plan.x, plan.y, z], [plan.x + plan.w, plan.y + plan.d, z + h], { name: id, owner }))] });
}

function valveOn(piece, line, share, r, { move, tone = "hi", name, side = [0, 0, 1] } = {}) {
  const total = G.pathLength(line);
  const along = share > 1 ? share : total * share;
  const centre = G.pointAlong(line, along);
  const tangent = G.tangentAlong(line, along);
  const F = G.frameAlong(centre, tangent);
  const body = r * 1.85;
  const id = nameFor(name ?? `${line.owner}.valve`);
  const owner = line.owner;
  const crown = body * 1.08;
  const bulge = (x) => r * 1.45 + (crown - r * 1.45) * Math.sqrt(Math.max(0, 1 - (x / (r * 1.6)) ** 2));
  const bulgeSlope = (x) => {
    if (Math.abs(x) >= r * 1.6 - 1e-9) return 0;
    const t = Math.max(-0.995, Math.min(0.995, x / (r * 1.6)));
    return (-(crown - r * 1.45) * t) / (r * 1.6 * Math.sqrt(1 - t * t));
  };
  const meridian = [
    [-r * 2.4, 0],
    [-r * 2.4, r * 1.45],
    ...Array.from({ length: 17 }, (_, index) => {
      const x = r * 1.6 * Math.sin(((index - 8) / 8) * (Math.PI / 2));
      return [x, bulge(x), index && index < 16 ? 1 : 0];
    }),
    [r * 2.4, r * 1.45],
    [r * 2.4, 0],
  ];
  put(
    piece,
    centre,
    S(G.lathe(meridian, F, P, { steps: 36, smooth: { slope: bulgeSlope, rows: 3 } }), { tone }) + Dots([...G.dotsOf(F, -r * 2.4, r * 1.2, 8, P, { all: true }), ...G.dotsOf(F, r * 2.4, r * 1.2, 8, P, { all: true })].filter((_, index) => index % 2 === 0), { size: 0.4, tone: "mid" }),
    { move, name: id, shapes: [record(A.body(F, meridian, { name: id, owner }))] },
  );
  const up = G.unit3(side);
  const NF = G.frameAlong(centre, up);
  const s0 = body * 1.08 - 0.25;
  const s1 = body * 1.08 + body * 0.45;
  put(piece, G.add3(centre, G.mul3(up, (s0 + s1) / 2)), S(G.disc(s0, s1, r * 0.5, NF, P), { tone }), { move, bias: 0.2, name: `${id}.neck`, shapes: [record(A.disc(NF, s0, s1, r * 0.5, { name: `${id}.neck`, owner }))] });
  if (up[2] > 0.99) {
    const top = G.add3(centre, [0, 0, s1]);
    const plan = { x: top[0] - r * 1.5, y: top[1] - r * 1.5, w: r * 3, d: r * 3, r: 0.8 };
    const lid = top[2] + r * 2.2;
    boxAt(piece, plan, top[2], r * 2.2, { tone }, {
      move,
      bias: 0.3,
      name: `${id}.actuator`,
      owner,
      extra: Ln(k.planOutline(k.insetPlan(plan, 0.8), lid, P, 2), { tone: "faint" }) + Dots([at([plan.x + 1.2, plan.y + 1.2, lid]), at([plan.x + plan.w - 1.2, plan.y + plan.d - 1.2, lid])], { size: 0.4 }),
    });
    const port = [top[0], top[1], lid];
    return { port, approach: G.add3(port, [0, 0, 5]), lid };
  }
  const can = [[s1, 0], [s1, r * 1.5], [s1 + r * 2.2, r * 1.5], [s1 + r * 2.2, 0]];
  const end = s1 + r * 2.2;
  put(piece, G.add3(centre, G.mul3(up, (s1 + end) / 2)), S(G.lathe(can, NF, P, { steps: 32, bevel: 0.6 }), { tone }) + Ln(G.circleOf(NF, end, r * 1.1, P, 24), { tone: "faint" }) + Dots(G.dotsOf(NF, end, r * 1.25, 4, P, { all: true, phase: Math.PI / 4 }), { size: 0.4 }), { move, bias: 0.3, name: `${id}.actuator`, shapes: [record(A.body(NF, can, { name: `${id}.actuator`, owner }))] });
  const port = G.add3(centre, G.mul3(up, end));
  return { port, approach: G.add3(port, G.mul3(up, 5)) };
}

function ballAt(piece, centre, r, { move, tone = "mid", bias = 0, name, owner } = {}) {
  const F = G.frameAlong(centre, [0, 0, 1]);
  const id = nameFor(name ?? `${piece}.ball`);
  put(piece, centre, S(G.sphereOf(centre, r, P, { steps: G.stepsFor(r, 32) }), { tone }), { move, bias, name: id, shapes: [record(A.ball(centre, r, { name: id, owner }))] });
}

function elbow(piece, face, normal, faceR, toward, ball, rim, { name, owner } = {}) {
  const centre = G.add3(face, G.mul3(normal, Math.sqrt(ball ** 2 - faceR ** 2)));
  ballAt(piece, centre, ball, { tone: "hi", name, owner });
  const axis = G.unit3(G.sub3(toward, centre));
  return G.add3(centre, G.mul3(axis, Math.sqrt(ball ** 2 - rim ** 2)));
}

const sideOn = (d) => G.unit3(G.cross3(G.unit3(G.sub3(V, G.mul3(d, G.dot3(V, d)))), d));

function boss(piece, centre, outward, r, length, { move, tone = "hi", bias = 0.1, name, host, ring = true, owner } = {}) {
  if (host) return padOn(piece, host, centre, outward, r, length, { move, tone, bias, name: name ?? `${piece}.boss`, ring, owner });
  const F = G.frameAlong(centre, outward);
  const id = nameFor(name ?? `${piece}.boss`);
  put(piece, G.add3(centre, G.mul3(F.a, length / 2)), S(G.disc(0, length, r, F, P), { tone }) + (ring && G.dot3(F.a, V) > 0.15 ? Ln(G.circleOf(F, length, r * 0.55, P, 16), { tone: "faint" }) : ""), { bias, move, name: id, shapes: [record(A.disc(F, 0, length, r, { name: id, owner }))] });
  return G.add3(centre, G.mul3(F.a, length));
}

function padOn(piece, host, point, outward, a, h, { move, name, tone = "hi", bias = 0.1, owner, ring = false } = {}) {
  const hosts = [host].flat();
  const inside = (p) => hosts.some((shape) => A.sdf(shape, p) < 0);
  const axis = G.unit3(outward);
  const F = G.frameAlong(point, axis);
  const start = (angle) => {
    let lo = -2.5 * a;
    let hi = h;
    if (!inside(G.pointOf(F, lo, a, angle))) return 0;
    for (let step = 0; step < 40; step++) {
      const mid = (lo + hi) / 2;
      if (inside(G.pointOf(F, mid, a, angle))) lo = mid;
      else hi = mid;
    }
    return hi;
  };
  const low = Math.min(...Array.from({ length: 48 }, (_, index) => start((index / 48) * Math.PI * 2)));
  const id = nameFor(name ?? `${piece}.pad`);
  const face = ring && G.dot3(axis, V) > 0.15 ? Ln(G.circleOf(F, h, a * 0.55, P, 16), { tone: "faint" }) : "";
  put(piece, G.add3(point, G.mul3(axis, h / 2)), S(G.saddleOf(F, a, start, h, P), { tone }) + face, { bias, move, name: id, shapes: [record(A.disc(F, low - 0.05, h, a, { name: id, owner, seated: true, cut: hosts }))] });
  return G.add3(point, G.mul3(axis, h));
}

const CABLES = [];
function cable(piece, points, { move, bias = 0.2, r = 0.62, bend = 6, name, bundle, touch, clamps = [], shells = [false, false], free } = {}) {
  const route = G.fillet(points, bend, 12, { P, tube: r });
  CABLES.push({ piece, route });
  const total = G.pathLength(route);
  const SHELL = 2.2;
  const gaps = [...clamps.flatMap(({ centre, axis, radius }) => crossingsOf(route, centre, axis, radius).map((at) => [at - CLAMP_HALF - 0.05, at + CLAMP_HALF + 0.05])), ...(shells[0] ? [[0, SHELL]] : []), ...(shells[1] ? [[total - SHELL, total]] : [])];
  const id = tubeItems(piece, route, r, { name: name ?? `${piece}.cable`, tone: "mid", bias, move, maxLength: 14, spacing: 1, bundle, touch, gaps, free, limp: true, rims: shells.map((on) => (on ? r * 2 : r)) });
  [0, 1].forEach((index) => {
    const end = index ? route[route.length - 1] : route[0];
    if (!shells[index]) {
      put(piece, end, Dots([at(end)], { size: 0.5, tone: "hi" }), { bias: bias + 0.15, move, name: `${id}.end`, shapes: [A.ball(end, 0.5 / KS)] });
      return;
    }
    const tangent = G.tangentAlong(route, index ? total : 0);
    const F = G.frameAlong(end, tangent);
    const [s0, s1] = index ? [-SHELL, 0] : [0, SHELL];
    const outer = index ? s0 : s1;
    put(piece, G.add3(end, G.mul3(tangent, (s0 + s1) / 2)), S(G.disc(s0, s1, r * 2, F, P, { bevel: 0.25 }), { tone: "mid" }) + (G.dot3(G.mul3(F.a, index ? -1 : 1), V) > 0.2 ? Ln(G.circleOf(F, outer, r * 1.1, P, 12), { tone: "faint" }) : ""), { bias: bias + 0.1, move, name: `${id}.shell`, shapes: [record(A.disc(F, s0, s1, r * 2, { name: `${id}.shell`, owner: id }))] });
  });
  return route;
}

const CLAMP_HALF = 0.9;
function clampAt(piece, centre, axis, r, { move, bias = 0.3, name = `${piece}.clamp`, bundle } = {}) {
  const F = G.frameAlong(centre, axis);
  const id = nameFor(name);
  put(piece, centre, S(G.disc(-CLAMP_HALF, CLAMP_HALF, r, F, P), { tone: "mid" }), { bias, move, name: id, shapes: [record(A.disc(F, -CLAMP_HALF, CLAMP_HALF, r, { name: id, anchor: false, bundle, fitting: true }))] });
}


const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(DECK, -DECK_H - FOOT_H, DECK_H, P)}"/>`);
const FEET = [
  [-132, -132],
  [132, -132],
  [-132, 132],
  [132, 132],
  [0, -132],
  [0, 132],
  [-132, 0],
  [132, 0],
].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of FEET) {
  back.push(S(k.cylinder(x, y, 10, -DECK_H - FOOT_H, 2, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 7.5, -DECK_H - FOOT_H + 2, FOOT_H - 2, P, 28), { tone: "mid" }));
}
back.push(S(k.slabOf(DECK, -DECK_H, DECK_H, P, 8, 1.6), { tone: "mid" }));
const FRAME = { owner: "stand.frame" };
record(A.box([DECK.x, DECK.y, -DECK_H], [DECK.x + DECK.w, DECK.y + DECK.d, 0], { name: "stand.deck", ...FRAME }));
back.push(Ln(k.planOutline(k.insetPlan(DECK, 7), 0, P), { tone: "lo" }));
const DECK_SCREWS = k.corners(DECK, 15);
back.push(Ln(DECK_SCREWS.map(([x, y]) => k.ring(x, y, 3, 0, P, 18)).join(""), { tone: "lo" }));
back.push(Dots(DECK_SCREWS.map(([x, y]) => at([x, y, 0])), { size: 0.55 }));
back.push(Ln(k.sideTicks(DECK.x + 20, DECK.x + DECK.w - 20, 10, 5, DECK.x + DECK.w, 0, [2.4, 4.6], P, "y").minor, { tone: "lo" }));
back.push(Ln(k.sideTicks(DECK.x + 20, DECK.x + DECK.w - 20, 10, 5, DECK.x + DECK.w, 0, [2.4, 4.6], P, "y").major, { tone: "mid" }));

const GRATE = { x: -98, y: -98, w: 196, d: 196, r: 6 };
back.push(Ln(k.planOutline(GRATE, 0, P), { tone: "lo" }));
for (let x = GRATE.x + 14; x < GRATE.x + GRATE.w - 4; x += 14) back.push(Ln(k.lineOnTop([x, GRATE.y], [x, GRATE.y + GRATE.d], 0, P), { tone: "faint" }));

const STRIP = { x: -128, y: DECK.y + DECK.d - 15, w: 196, d: 8, r: 1 };
back.push(S(k.slabOf(STRIP, 0, 0.8, P, 3), { tone: "lo", crease: "none" }));
const TICKS = k.topTicks(STRIP.x + 4, STRIP.x + STRIP.w - 4, 4, 5, STRIP.y + 1, 0.8, [2.2, 4.4], P);
back.push(Ln(TICKS.minor, { tone: "lo" }), Ln(TICKS.major, { tone: "mid" }));
back.push(Dots([at([STRIP.x + 2.2, STRIP.y + 4, 0.8]), at([STRIP.x + STRIP.w - 2.2, STRIP.y + 4, 0.8])], { size: 0.45 }));

const LABEL = { x: DECK.x + DECK.w - 21, y: -94, w: 12, d: 60, r: 1.5 };
back.push(S(k.slabOf(LABEL, 0, 1, P, 3), { tone: "mid" }));
back.push(Ln(k.planOutline(k.insetPlan(LABEL, 1.8), 1, P), { tone: "faint" }));
back.push(k.faceTextSvg(k.topMatrix([LABEL.x + 7.4, LABEL.y + LABEL.d - 5], 1, P, "y"), "RAPTOR 2", { size: 4.2, tone: "lo" }));
back.push(Ln([0, 1].map((row) => k.onTop([[LABEL.x + 3 + row * 2.2, LABEL.y + 5], [LABEL.x + 3 + row * 2.2, LABEL.y + (row ? 16 : 21)]], 1, P)).join(""), { tone: "lo", free: true }));
back.push(Dots([at([LABEL.x + LABEL.w / 2, LABEL.y + 2.6, 1]), at([LABEL.x + LABEL.w / 2, LABEL.y + LABEL.d - 2.6, 1])], { size: 0.45 }));

const deckTop = k.slabOf(k.insetPlan(DECK, 1), 0, 0.01, P, 8).fill;
const deckCentre = at([0, 0, 0]);
back.push(`<defs><radialGradient id="rp-deck" gradientUnits="userSpaceOnUse" cx="${deckCentre[0].toFixed(1)}" cy="${deckCentre[1].toFixed(1)}" r="${(150 * KS).toFixed(1)}" gradientTransform="translate(${deckCentre[0].toFixed(1)} ${deckCentre[1].toFixed(1)}) scale(1 ${k.cameraOf(P).sinE.toFixed(3)}) translate(${(-deckCentre[0]).toFixed(1)} ${(-deckCentre[1]).toFixed(1)})"><stop offset="0" class="rp-stop-0"/><stop offset=".28" class="rp-stop-1"/><stop offset=".7" class="rp-stop-2"/><stop offset="1" class="rp-stop-3"/></radialGradient></defs><path class="rp-deckglow" fill="url(#rp-deck)" d="${deckTop}"/>`);
back.push(`<path class="iso-halo rp-shadow" d="${k.haloOf({ x: -56, y: -56, w: 112, d: 112, r: 56 }, 0, 0.1, P)}"/>`);
back.push(S(G.disc(0, 4, 56, DECKF, P, { bevel: 1.2 }), { tone: "mid" }));
record(A.disc(DECKF, 0, 4, 56, { name: "stand.cone-plate", ...FRAME }));
back.push(Dots(G.dotsOf(DECKF, 4, 52, 28, P, { all: true }), { size: 0.45, tone: "mid" }));
const CONE_Q = 0.8;
const coneShare = (s) => Math.max(1e-4, 1 - (s - 4) / (CONE_TIP - 4));
const cone = (s) => 48 * coneShare(s) ** CONE_Q;
const coneSlope = (s) => ((-48 * CONE_Q) / (CONE_TIP - 4)) * coneShare(s) ** (CONE_Q - 1);
const CONE = Array.from({ length: 33 }, (_, index) => {
  const s = 4 + (CONE_TIP - 4) * (1 - (1 - index / 32) ** 2);
  return index === 32 ? [CONE_TIP, 0] : [s, cone(s), index ? 1 : 0];
});
back.push(S(G.solidOf(CONE, DECKF, P, { smooth: { slope: coneSlope, rows: 5 } }), { tone: "hi", inner: Ln([13, 22].map((s) => G.arcOf(DECKF, s, cone(s), P, { slope: coneSlope(s) })).join(""), { tone: "faint" }) }));
record(A.solid(DECKF, CONE, { name: "stand.cone", ...FRAME }));

const DELUGE = G.arcPoints(DECKF, 6.4, 68, 0, Math.PI * 2, 72);
for (const part of tubePieces(DELUGE, 2.1, P, { maxLength: 400, spacing: 2, closed: true })) back.push(tubeSvg(part, { tone: "mid" }));
back.push(Dots(G.dotsOf(DECKF, 8.6, 68, 36, P, { all: true }), { size: 0.5, tone: "hi" }));
record(A.tube(DELUGE, 2.1, { name: "stand.deluge", ...FRAME }));
const TEE_DEG = -12;
const TEE_R = 2.9;
const TEE_F = G.frameAlong(G.pointOf(DECKF, 6.4, 68, TEE_DEG * DEG), G.tangentOf(DECKF, TEE_DEG * DEG));
back.push(S(G.disc(-2.4, 2.4, TEE_R, TEE_F, P, { bevel: 0.3 }), { tone: "mid" }));
record(A.disc(TEE_F, -2.4, 2.4, TEE_R, { name: "stand.deluge-tee", ...FRAME }));
const FEED = G.fillet([G.pointOf(DECKF, 6.4, 68 + TEE_R - 0.2, TEE_DEG * DEG), [100, -14, 6.4], [139, -14, 6.4], [139, -14, 1.5]], 6);
for (const part of tubePieces(FEED, 2.1, P, { maxLength: 400, caps: [false, true] })) back.push(tubeSvg(part, { tone: "mid" }));
record(A.tube(FEED, 2.1, { name: "stand.deluge-feed", ...FRAME }));
back.push(S(k.slabOf({ x: 132, y: -22, w: 13, d: 16, r: 2 }, 0, 4, P, 3, 0.6), { tone: "mid" }));
back.push(Dots([at([135, -19, 4]), at([142, -9, 4])], { size: 0.45 }));

for (const [cx, cy] of COLUMN_AT) {
  const base = { x: cx - 23, y: cy - 23, w: 46, d: 46, r: 3 };
  back.push(S(k.slabOf(base, 0, 5, P, 3, 0.8), { tone: "mid" }));
  record(A.box([base.x, base.y, 0], [base.x + base.w, base.y + base.d, 5], { name: "stand.column-base", ...FRAME }));
  back.push(Dots(k.corners(base, 6).map(([x, y]) => at([x, y, 5])), { size: 0.55 }));
  back.push(Ln(k.corners(base, 6).map(([x, y]) => k.ring(x, y, 2.4, 5, P, 14)).join(""), { tone: "lo" }));
  const column = { x: cx - COLUMN / 2, y: cy - COLUMN / 2, w: COLUMN, d: COLUMN, r: 1.5 };
  back.push(S(k.slabOf(column, 5, BEAM_Z - 5, P, 3, 0.8), { tone: "mid" }));
  record(A.box([column.x, column.y, 5], [column.x + column.w, column.y + column.d, BEAM_Z], { name: "stand.column", ...FRAME }));
  const edge = [cx + COLUMN / 2 - 1.5 + 1.5 * Math.SQRT1_2, cy + COLUMN / 2 - 1.5 + 1.5 * Math.SQRT1_2];
  back.push(Ln(k.segment([...edge, 5], [...edge, BEAM_Z], P), { tone: "faint" }));
  for (const z of [124, 248, 372]) {
    const splice = k.insetPlan(column, -2.2);
    back.push(S(k.slabOf(splice, z, 13, P, 3, 0.5), { tone: "mid" }));
    record(A.box([splice.x, splice.y, z], [splice.x + splice.w, splice.y + splice.d, z + 13], { name: "stand.splice", ...FRAME }));
    back.push(Dots([at([splice.x + splice.w, cy - 6, z + 4]), at([splice.x + splice.w, cy + 6, z + 4]), at([splice.x + splice.w, cy - 6, z + 9]), at([splice.x + splice.w, cy + 6, z + 9]), at([cx - 6, splice.y + splice.d, z + 4]), at([cx + 6, splice.y + splice.d, z + 4]), at([cx - 6, splice.y + splice.d, z + 9]), at([cx + 6, splice.y + splice.d, z + 9])], { size: 0.42 }));
  }
}
const TRAY_X = COLUMN_AT[1][0] - COLUMN / 2 - 6;
back.push(S(k.slabOf({ x: TRAY_X, y: COLUMN_AT[1][1] + 2, w: 6, d: 9, r: 0.6 }, 28, BEAM_Z - 36, P, 2), { tone: "mid" }));
for (let z = 52; z < BEAM_Z - 20; z += 40) back.push(S(k.slabOf({ x: TRAY_X - 0.8, y: COLUMN_AT[1][1] + 1, w: 7.6, d: 11, r: 0.6 }, z, 3, P, 2), { tone: "mid" }));
const LADDER_Y = COLUMN_AT[0][1] + COLUMN / 2;
for (const x of [COLUMN_AT[0][0] - 9, COLUMN_AT[0][0] + 9]) back.push(S(k.slabOf({ x: x - 1.3, y: LADDER_Y + 8, w: 2.6, d: 2.6, r: 0.6 }, 18, BEAM_Z - 52, P, 2), { tone: "mid", crease: "none" }));
for (let z = 40; z < BEAM_Z - 38; z += 28) back.push(Ln(k.segment([COLUMN_AT[0][0] - 9, LADDER_Y + 10.6, z], [COLUMN_AT[0][0] + 9, LADDER_Y + 10.6, z], P), { tone: "mid" }));
for (const z of [52, BEAM_Z - 56]) for (const x of [COLUMN_AT[0][0] - 9, COLUMN_AT[0][0] + 9]) back.push(S(k.slabOf({ x: x - 1, y: LADDER_Y, w: 2, d: 9, r: 0.4 }, z, 2, P, 2), { tone: "mid", crease: "none" }));


const bell = (s) => 36 + 29 * (1 - Math.pow(s / 120, 1.6));
const bellSlope = (s) => (-29 * 1.6 * Math.pow(s / 120, 0.6)) / 120;
const BELL_AT = [3.2, 14, 28, 44, 60, 76, 92, 106, 116];
const BELL_STEPS = 96;
const BELL_SKIRT = BELL_AT.length - 2;
turned("nozzle", ENGINE, [[0, 66.4], [3.2, 66.4]], {}, { bevel: 0.6, steps: BELL_STEPS });
const BELL = G.bandsOf([[BELL_AT[0], bell(BELL_AT[0])], [BELL_AT[BELL_AT.length - 1], bell(BELL_AT[BELL_AT.length - 1])]], BELL_AT.slice(1, -1), ENGINE, P, { radius: bell, slope: bellSlope, steps: BELL_STEPS, rows: 8 });
BELL.bands.forEach((band, index) => {
  const seam = index === 2 || index === 5 ? Ln(band.seam, { tone: "faint" }) : "";
  put("nozzle", ex(ENGINE, (band.s0 + band.s1) / 2), S(index < BELL_SKIRT ? band.paths : { ...band.paths, outline: band.outline }, { tone: "hi", inner: seam }), { name: `nozzle.bell${index}`, shapes: [record(A.solid(ENGINE, band.profile, { radius: bell, name: `nozzle.bell${index}` }))] });
});
const BELL_SIDES = BELL.sidesOf(BELL_AT[0], BELL_AT[BELL_SKIRT], { ends: "first", count: 72 });
put("nozzle", ex(ENGINE, BELL_AT[BELL_SKIRT] - 1), Ln(BELL_SIDES.d, { tone: "hi" }), { bias: 0.2, name: "nozzle.sides", shapes: BELL_SIDES.points.map((points) => A.tube(points, 0.4 / KS)) });
put(
  "nozzle",
  ex(ENGINE, 118),
  S(G.ringBand(116, 120, 30.5, 38, ENGINE, P), { tone: "hi" }) +
    `<path class="rp-void" d="${G.circleOf(ENGINE, 120, 30.5, P)}"/>` +
    Ln(G.arcOf(ENGINE, 120, 30.5, P, { inward: true, least: -1 }), { tone: "lo" }) +
    Dots(G.dotsOf(ENGINE, 120, 36.4, 40, P, { all: true }), { size: 0.38, tone: "mid" }),
  { name: "nozzle.lip", shapes: [record(A.ring(ENGINE, 116, 120, 30.5, 38, { name: "nozzle.lip" }))] },
);
const MANIFOLD_S = 109;
const MANIFOLD_TUBE = 4.6;
const TEE = 6.6;
const DOWN_R = 4.6;
const bellGap = (r) => Math.min(...Array.from({ length: 241 }, (_, index) => Math.hypot(index / 2 - MANIFOLD_S, bell(index / 2) - r)));
let MANIFOLD_R = 40;
while (bellGap(MANIFOLD_R) < TEE + 0.3) MANIFOLD_R += 0.05;
const PORTS = [12, 132, 252];
const MANIFOLD = G.arcPoints(ENGINE, MANIFOLD_S, MANIFOLD_R, PORTS[0] * DEG, (PORTS[0] + 360) * DEG, 120);
const MANIFOLD_LENGTH = G.pathLength(MANIFOLD);
const teeGap = Math.sqrt(TEE ** 2 - MANIFOLD_TUBE ** 2);
const portAt = (deg) => ((deg - PORTS[0]) / 360) * MANIFOLD_LENGTH;
tubeItems("nozzle", MANIFOLD, MANIFOLD_TUBE, { name: "nozzle.manifold", maxLength: 22, spacing: 1.2, closed: true, touch: ["nozzle.bell*"], gaps: [[0, teeGap], [MANIFOLD_LENGTH - teeGap, MANIFOLD_LENGTH], ...PORTS.slice(1).map((deg) => [portAt(deg) - teeGap, portAt(deg) + teeGap])] });
for (const deg of PORTS) ballAt("nozzle", polar(deg, MANIFOLD_R, MANIFOLD_S), TEE, { tone: "hi", name: "nozzle.tee", owner: "nozzle.manifold" });
for (const deg of PORTS.slice(1)) {
  const F = G.frameAlong(polar(deg, MANIFOLD_R, MANIFOLD_S), dir(deg));
  const s0 = Math.sqrt(TEE ** 2 - 2.6 ** 2);
  put("nozzle", G.pointOf(F, 7, 0, 0), S(G.disc(s0, 7.6, 2.6, F, P), { tone: "hi" }), { name: "nozzle.stub", shapes: [record(A.disc(F, s0, 7.6, 2.6, { name: "nozzle.stub", owner: "nozzle.manifold" }))] });
  put("nozzle", G.pointOf(F, 8.5, 0, 0), S(G.disc(7.6, 9.4, 4.4, F, P), { tone: "hi" }) + Dots(G.dotsOf(F, 9.4, 3.4, 6, P, { all: true }), { size: 0.38, tone: "mid" }), { name: "nozzle.blind", shapes: [record(A.disc(F, 7.6, 9.4, 4.4, { name: "nozzle.blind" }))] });
}
for (const deg of [72, 192, 312]) {
  const base = polar(deg, bell(MANIFOLD_S) - 0.1, MANIFOLD_S);
  const F = G.frameAlong(base, dir(deg));
  const reach = MANIFOLD_R - MANIFOLD_TUBE + 0.12 - (bell(MANIFOLD_S) - 0.1);
  put("nozzle", G.pointOf(F, reach / 2, 0, 0), S(G.disc(0, reach, 0.9, F, P), { tone: "mid" }), { name: "nozzle.pad", shapes: [record(A.disc(F, 0, reach, 0.9, { name: "nozzle.pad", owner: "nozzle.manifold" }))] });
}
for (const deg of [60, 200]) boss("nozzle", polar(deg, bell(40), 40), dir(deg), 1.8, 2.6);
boss("nozzle", polar(30, bell(70), 70), dir(30), 1.6, 2.2);
const LIP = G.arcOf(ENGINE, 0, 66.4, P, { least: -0.05 });
for (const deg of [96, 156]) boss("nozzle", polar(deg, bell(88) - 0.15, 88), G.unit3(G.sub3(dir(deg), [0, 0, bellSlope(88)])), 2.4, 3.2, { name: "nozzle.pad" });


const OTP_REACH = 7;
const OTP_FLANGE_R = 9.4;
const FTP_REACH = 7.5;
const FTP_FLANGE_R = 8.6;
const radiusOn = (profile, s) => {
  let index = 1;
  while (index < profile.length - 1 && profile[index][0] < s) index++;
  const [s0, r0] = profile[index - 1];
  const [s1, r1] = profile[index];
  return r0 + ((r1 - r0) * (s - s0)) / (s1 - s0 || 1);
};
const slopeOn = (profile, s) => (radiusOn(profile, s + 0.01) - radiusOn(profile, s - 0.01)) / 0.02;
const onBody = (F, profile, deg, s) => ({ at: G.pointOf(F, s, radiusOn(profile, s), deg * DEG), normal: G.unit3(G.sub3(G.radialOf(F, deg * DEG), G.mul3(F.a, slopeOn(profile, s)))) });

turned("chamber", ENGINE, [[120, 38], [123.5, 38]], {}, { extra: Dots(G.dotsOf(ENGINE, 123.5, 36.4, 40, P, { all: true }), { size: 0.38, tone: "mid" }), bevel: 0.5 });
const throat = (s) => Math.sqrt(24.2 ** 2 + ((s < 146 ? 0.997 : 0.95) * (s - 146)) ** 2);
const throatSlope = (s) => ((s < 146 ? 0.994 : 0.9025) * (s - 146)) / throat(s);
const THROAT = [...Array.from({ length: 15 }, (_, index) => 123.5 + (22.5 * index) / 15), ...Array.from({ length: 11 }, (_, index) => 146 + (16 * index) / 10)].map((s, index, all) => [s, throat(s), index && index < all.length - 1 ? 1 : 0]);
turned("chamber", ENGINE, THROAT, {}, { smooth: { slope: throatSlope, rows: 5 }, inner: G.arcOf(ENGINE, 146, throat(146), P) });
const JACKETS = [[162, 171, 167], [174.2, 186, 180], [189.2, 194, 191.6]].map(([s0, s1, seam]) => band("chamber", ENGINE, s0, s1, 29.4, {}, { name: "chamber.jacket", inner: G.arcOf(ENGINE, seam, 29.4, P) }));
const RINGS = [171, 186].map((s) => band("chamber", ENGINE, s, s + 3.2, 31.6, {}, { name: "chamber.ring", extra: Dots(G.dotsOf(ENGINE, s + 3.2, 30.4, 24, P, { all: true, least: 0 }), { size: 0.34, tone: "lo" }) }));
const HEAD = band("chamber", ENGINE, 194, 205, 33.4, {}, { bias: 0.4, extra: Dots(G.dotsOf(ENGINE, 200.5, 33.4, 30, P, { fade: FADE }), { size: 0.4, tone: "mid" }) });
const INJECTOR = turned("chamber", ENGINE, [[205, 37.5], [210, 37.5]], {}, { bevel: 0.6, extra: Dots(G.dotsOf(ENGINE, 210, 35.6, 36, P, { all: true }), { size: 0.42, tone: "mid" }) });
const DOME_PROFILE = [[210, 34.4], [214, 34, 1], [218, 32, 1], [222, 27.5]];
const DOME = turned("chamber", ENGINE, DOME_PROFILE, {}, { extra: Ln(G.circleOf(ENGINE, 222, 23.5, P), { tone: "faint" }) });
const domeAt = (deg, s) => onBody(ENGINE, DOME_PROFILE, deg, s);
const JACKET_BOSS = Object.fromEntries([70, 110, 250].map((deg) => [deg, boss("chamber", polar(deg, 29.4, 180), dir(deg), 1.7, 3, { host: JACKETS[1] })]));
boss("chamber", polar(-150, 33.4, 200), dir(-150), 2.4, 3.6, { host: HEAD });
const DOME_BOSS = Object.fromEntries([-100, 175].map((deg) => {
  const { at: point, normal } = domeAt(deg, 216);
  return [deg, { face: boss("chamber", point, normal, 1.5, 2.6, { host: DOME }), normal }];
}));
boss("chamber", domeAt(28, 219).at, domeAt(28, 219).normal, 1.5, 2.4, { host: DOME });


turned("orpb", ENGINE, [[222, 25.5], [225.5, 25.5]], {}, { extra: Dots(G.dotsOf(ENGINE, 225.5, 24, 24, P, { all: true }), { size: 0.4, tone: "mid" }) });
const ORPB_BODY = band("orpb", ENGINE, 225.5, 242, 22.2, {}, { inner: [230, 236].map((s) => G.arcOf(ENGINE, s, 22.2, P)).join("") });
turned("orpb", ENGINE, [[242, 25.5], [246, 25.5]], {}, { extra: Dots(G.dotsOf(ENGINE, 246, 24, 24, P, { all: true }), { size: 0.4, tone: "mid" }) });
const IGNITER_DEG = 200;
const ORPB_IGNITER = boss("orpb", polar(IGNITER_DEG, 22.2, 233), dir(IGNITER_DEG), 2.6, 4.4, { host: ORPB_BODY, ring: false });
const ORPB_PLUG = boss("orpb", ORPB_IGNITER, dir(IGNITER_DEG), 2, 4);
const ORPB_EXCITER = boss("orpb", polar(100, 22.2, 228.5), dir(100), 1.3, 2.4, { host: ORPB_BODY, name: "orpb.exciter" });
const ORPB_SENSE = boss("orpb", polar(20, 22.2, 236), dir(20), 2, 3.2, { host: ORPB_BODY, name: "orpb.sense-boss" });
boss("orpb", polar(70, 22.2, 238), dir(70), 1.5, 2.6, { host: ORPB_BODY });


const OTP_RING = turned("otp", ENGINE, [[246, 25], [248, 27.4], [257, 27.4], [259, 24.5]], {}, {
  extra: Dots(G.dotsOf(ENGINE, 257, 27.4, 36, P, { fade: FADE }), { size: 0.4, tone: "mid" }),
  inner: G.arcOf(ENGINE, 252.5, 27.4, P),
});
band("otp", ENGINE, 259, 283, 20.6, {}, { name: "otp.housing", inner: [263, 279].map((s) => G.arcOf(ENGINE, s, 20.6, P)).join("") });
const VOLUTE = G.spiral(ENGINE, 271, 20.6 + 2.4 + 0.3, 20.6 + 6.6 + 0.3, -160 * DEG, 112 * DEG, 64);
const VOLUTE_END = VOLUTE[VOLUTE.length - 1];
const voluteTan = G.unit3(G.sub3(VOLUTE_END, VOLUTE[VOLUTE.length - 2]));
const OTP_OUTLET = G.add3(VOLUTE_END, G.mul3(voluteTan, OTP_REACH));
tubeItems("otp", [...VOLUTE, OTP_OUTLET], (t) => 2.4 + 4.2 * t, { name: "otp.volute", maxLength: 18, spacing: 1, bias: 0.3, touch: ["otp.housing"], ends: [false, true] });
const OTP_FLANGE_T = 2.6;
flangeAt("otp", G.add3(OTP_OUTLET, G.mul3(voluteTan, OTP_FLANGE_T / 2)), voluteTan, OTP_FLANGE_R, OTP_FLANGE_T, { bolts: 8, bias: 0.4, name: "otp.outlet" });
const LOX_START = G.add3(OTP_OUTLET, G.mul3(voluteTan, OTP_FLANGE_T));
turned("otp", ENGINE, [[283, 16.5], [286, 16.5]], {}, { extra: Dots(G.dotsOf(ENGINE, 286, 15, 16, P, { all: true }), { size: 0.38, tone: "mid" }) });
band("otp", ENGINE, 286, 292, 12.6);
const LUG_BALL = 3.6;
const lugBall = (foot) => polar(foot, 29.6 + LUG_BALL, 252.5);
for (const [, deg] of LUGS) {
  const F = G.frameAlong(polar(deg, 0, 252.5), dir(deg));
  const start = Math.sqrt(27.4 ** 2 - 2 ** 2);
  put("otp", polar(deg, 28.5, 252.5), S(G.disc(start, 29.6, 2, F, P), { tone: "mid" }), { bias: 0.1, name: "otp.lug", shapes: [record(A.disc(F, start, 29.6, 2, { name: "otp.lug", seated: true, cut: OTP_RING }))] });
}
const OTP_SENSE = boss("otp", polar(80, 27.4, 252.5), dir(80), 1.7, 2.4, { host: OTP_RING });
const PURGE_C = boss("otp", polar(-120, 27.4, 252.5), dir(-120), 2.2, 3, { host: OTP_RING });
const PRESS_LOX = boss("otp", polar(200, 27.4, 252.5), dir(200), 2.7, 2, { host: OTP_RING });
const PURGE_F = boss("otp", polar(-100, 27.4, 252.5), dir(-100), 2, 2.4, { host: OTP_RING });


const puck = (s) => 18.4 - (s < 297.5 ? 5 : 3.4) * (Math.abs(s - 297.5) / 5.5) ** 4;
const puckSlope = (s) => ((s < 297.5 ? 5 : -3.4) * 4 * Math.abs(s - 297.5) ** 3) / 5.5 ** 4;
const PUCK = Array.from({ length: 23 }, (_, index) => {
  const s = 292 + (11 * index) / 22;
  return [s, puck(s), index && index < 22 ? 1 : 0];
});
const GIMBAL = turned("gimbal", ENGINE, PUCK, {}, { smooth: { slope: puckSlope, rows: 3 }, inner: G.arcOf(ENGINE, 297.5, 18.4, P) });
for (const deg of [AZIMUTH - 45, AZIMUTH + 45, AZIMUTH + 135, AZIMUTH - 135]) boss("gimbal", polar(deg, 18.4, 297.5), dir(deg), 1.9, 2.8, { bias: 0.3, host: GIMBAL });
turned("gimbal", ENGINE, [[303, 24], [310, 24]], {}, { bevel: 0.8, extra: Dots(G.dotsOf(ENGINE, 310, 21.2, 18, P, { all: true }), { size: 0.45, tone: "mid" }) + Ln(G.circleOf(ENGINE, 310, 15, P), { tone: "faint" }) });


const FTP_LOW_PROFILE = [[166, 3.5], [168, 8, 1], [171, 10.6, 1], [175, 11.6], [194, 11.6]];
const FTP_LOW = turned("ftp", FTP, FTP_LOW_PROFILE, {}, { inner: [180, 188].map((s) => G.arcOf(FTP, s, 11.6, P)).join("") });
const FTP_RING = turned("ftp", FTP, [[194, 15], [198, 15]], {}, { extra: Dots(G.dotsOf(FTP, 198, 13.6, 18, P, { all: true }), { size: 0.4, tone: "mid" }) });
const FTP_TURBINE = turned("ftp", FTP, [[198, 16], [200, 18.4], [214, 18.4], [216, 16]], {}, { extra: Dots(G.dotsOf(FTP, 200, 18.4, 28, P, { fade: FADE }), { size: 0.4, tone: "mid" }), inner: G.arcOf(FTP, 207, 18.4, P) });
const FTP_NECK = band("ftp", FTP, 216, 226, 11.6, {}, { extra: Faded(G.ribsOf(FTP, 216, 226, 11.6, 18, P, { fade: [0.1, 0.55] }), { tone: "faint" }) });
const FTP_HOUSING = band("ftp", FTP, 226, 250, 15.2, {}, { name: "ftp.housing", inner: [230, 246].map((s) => G.arcOf(FTP, s, 15.2, P)).join("") });
const FVOLUTE = G.spiral(FTP, 238, 15.2 + 2 + 0.3, 15.2 + 5.6 + 0.3, -140 * DEG, 36 * DEG, 48);
const FVOLUTE_END = FVOLUTE[FVOLUTE.length - 1];
const fvTan = G.unit3(G.sub3(FVOLUTE_END, FVOLUTE[FVOLUTE.length - 2]));
const FTP_OUTLET = G.add3(FVOLUTE_END, G.mul3(fvTan, FTP_REACH));
tubeItems("ftp", [...FVOLUTE, FTP_OUTLET], (t) => 2 + 3.6 * t, { name: "ftp.volute", maxLength: 16, spacing: 1, bias: 0.3, touch: ["ftp.housing"], ends: [false, true] });
const FTP_FLANGE_T = 2.4;
flangeAt("ftp", G.add3(FTP_OUTLET, G.mul3(fvTan, FTP_FLANGE_T / 2)), fvTan, FTP_FLANGE_R, FTP_FLANGE_T, { bolts: 8, bias: 0.4, name: "ftp.outlet" });
const FUEL_START = G.add3(FTP_OUTLET, G.mul3(fvTan, FTP_FLANGE_T));
band("ftp", FTP, 250, 262, 10.2, {}, { inner: G.arcOf(FTP, 256, 10.2, P) });
turned("ftp", FTP, [[262, 13.6], [265, 13.6]], {}, { bevel: 0.5, extra: Dots(G.dotsOf(FTP, 265, 12, 12, P, { all: true }), { size: 0.4, tone: "mid" }) });
const FRPB_IGNITER = boss("ftp", ftp(70, 11.6, 182), dir(70), 2.4, 4, { host: FTP_LOW, ring: false });
const FRPB_PLUG = boss("ftp", FRPB_IGNITER, dir(70), 1.9, 3.6, { name: "ftp.igniter-plug" });
const FRPB_EXCITER_AT = onBody(FTP, FTP_LOW_PROFILE, 40, 173);
const FRPB_EXCITER = boss("ftp", FRPB_EXCITER_AT.at, FRPB_EXCITER_AT.normal, 1.3, 2.4, { host: FTP_LOW, name: "ftp.exciter" });
const FTP_SENSE = boss("ftp", ftp(100, 18.4, 207), dir(100), 1.7, 2.6, { host: FTP_TURBINE });
const FTP_PUMP_SENSE = boss("ftp", ftp(110, 15.2, 233), dir(110), 1.7, 2.4, { host: FTP_HOUSING });
const PICKUP_DEG = 60;
const FTP_PICKUP = boss("ftp", ftp(PICKUP_DEG, 11.6, 221), dir(PICKUP_DEG), 1.4, 2.4, { name: "ftp.pickup", host: FTP_NECK });
const balance = [ftp(250, 15.2, 229), ftp(250, 19, 229), ftp(250, 21, 221), ftp(250, 22, 212), ftp(250, 18.4, 212)];
pipe("ftp", balance, 1.2, { flangeR: 1.6, bend: 3, name: "ftp.balance" });

function strut(piece, [hostA, a, na], [hostB, b, nb], { move, r = 1.1, ball = 2.2, stem = 1.3, lift = 1.2 } = {}) {
  const id = nameFor(`${piece}.strut`);
  const reach = Math.sqrt(ball ** 2 - stem ** 2);
  const [ca, cb] = [[hostA, a, na], [hostB, b, nb]].map(([host, point, normal]) => {
    const own = host.piece ?? piece;
    const face = boss(own, point, normal, stem, lift, { host, move: own === piece ? move : undefined, name: `${own}.ball-stud`, owner: `${id}.stud`, ring: false });
    const centre = G.add3(face, G.mul3(normal, reach));
    ballAt(own, centre, ball, { move: own === piece ? move : undefined, tone: "hi", name: `${own}.ball-stud`, owner: `${id}.stud` });
    return centre;
  });
  const axis = G.unit3(G.sub3(cb, ca));
  const length = G.len3(G.sub3(cb, ca));
  const F = G.frameAlong(ca, axis);
  const end = Math.sqrt(ball ** 2 - r ** 2);
  put(piece, G.lerp3(ca, cb, 0.5), S(G.disc(end, length - end, r, F, P), { tone: "hi", inner: Ln(G.arcOf(F, length * 0.5, r, P), { tone: "faint" }) }), { move, name: id, shapes: [record(A.disc(F, end, length - end, r, { name: id, owner: id }))] });
}
const STRUT_LOW = onBody(FTP, FTP_LOW_PROFILE, 214, 172.4);
strut("ftp", [FTP_HOUSING, ftp(196, 15.2, 244), dir(196)], [OTP_RING, polar(-24, 27.4, 250.6), dir(-24)]);
strut("ftp", [FTP_TURBINE, ftp(116, 18.4, 205), dir(116)], [INJECTOR, polar(8, 37.5, 207.5), dir(8)]);
strut("ftp", [FTP_LOW, STRUT_LOW.at, STRUT_LOW.normal], [RINGS[0], polar(-56, 31.6, 172.6), dir(-56)]);


const HOT_S = 199.4;
const HOT_R = 3.6;
const HOT_PAD = 5.2;
const HOT_A = boss("ftp", ftp(160, 18.4, HOT_S), dir(160), HOT_PAD, 1, { host: [FTP_TURBINE, FTP_RING], ring: false, name: "ftp.hot-pad" });
const HOT_B = boss("chamber", polar(FTP_DEG, 33.4, HOT_S), dir(FTP_DEG), HOT_PAD, 1, { host: HEAD, ring: false, name: "chamber.hot-pad" });
pipe("hotgas", [HOT_A, HOT_B], HOT_R, { flangeR: 1.3, bands: [0.5], maxLength: 12, name: "hotgas.duct", free: [true, true] });


const DOWN_ELBOW = G.add3(FUEL_START, G.mul3(fvTan, 30));
const DOWN_STUB = [MANIFOLD_S + Math.sqrt(TEE ** 2 - DOWN_R ** 2), MANIFOLD_S + 7.6, MANIFOLD_S + 8.8];
{
  const F = G.frameAlong(polar(PORTS[0], MANIFOLD_R, 0), [0, 0, 1]);
  put("nozzle", polar(PORTS[0], MANIFOLD_R, (DOWN_STUB[0] + DOWN_STUB[1]) / 2), S(G.disc(DOWN_STUB[0], DOWN_STUB[1], DOWN_R, F, P), { tone: "hi" }), { name: "nozzle.stub", shapes: [record(A.disc(F, DOWN_STUB[0], DOWN_STUB[1], DOWN_R, { name: "nozzle.stub", owner: "nozzle.manifold" }))] });
  put("nozzle", polar(PORTS[0], MANIFOLD_R, (DOWN_STUB[1] + DOWN_STUB[2]) / 2), S(G.disc(DOWN_STUB[1], DOWN_STUB[2], DOWN_R * 1.4, F, P), { tone: "hi" }) + Dots(G.dotsOf(F, DOWN_STUB[2], DOWN_R * 1.2, 8, P, { all: true }), { size: 0.38, tone: "mid" }), { name: "nozzle.port-flange", shapes: [record(A.disc(F, DOWN_STUB[1], DOWN_STUB[2], DOWN_R * 1.4, { name: "nozzle.port-flange", owner: "nozzle.manifold" }))] });
}
const DOWN_ROUTE = [FUEL_START, DOWN_ELBOW, [DOWN_ELBOW[0], DOWN_ELBOW[1], Z_EXIT + 196], polar(12, 60, 152), polar(12, MANIFOLD_R, 130), polar(12, MANIFOLD_R, DOWN_STUB[2])];
const DOWN = pipe("downcomer", DOWN_ROUTE, DOWN_R, { bend: 1.6, flangeR: [FTP_FLANGE_R / DOWN_R, 1.4], bands: [0.5, 0.58, 0.66], bellows: [0.24, 0.3, 5], valve: [12.4, 3.6], maxLength: 18, name: "downcomer.duct", free: [true, true] });
const MFV = valveOn("downcomer", DOWN, 12.4, 3.6);


const LOX_S = 233.75;
const LOX_DEG = 150;
const LOX_FACE = boss("orpb", polar(LOX_DEG, 22.2, LOX_S), dir(LOX_DEG), 7, 1.2, { host: ORPB_BODY, ring: false, name: "orpb.lox-pad" });
const LOX = pipe("lox", [LOX_START, G.add3(LOX_START, G.mul3(voluteTan, 6)), polar(140, 52, 270), polar(140, 52, LOX_S), polar(LOX_DEG, 40, LOX_S), LOX_FACE], 5.6, {
  bend: 1.5,
  flangeR: [OTP_FLANGE_R / 5.6, 1.2],
  valve: [0.5, 4.2],
  maxLength: 14,
  name: "lox.duct",
  free: [true, true],
});
const LOX_RUN = R.tubes.filter((tube) => tube.owner === LOX.owner);
const MOV = valveOn("lox", LOX, 0.5, 4.2, { side: dir(110) });


const LINES = [];
function line(points, r, move, options = {}) {
  LINES.push(points);
  return pipe("plumbing", points, r, { move, flangeR: 1.7, maxLength: 16, name: "plumbing.line", ...options });
}
const ringAt = (s, r, from, to, steps = 0) => {
  const count = steps || Math.max(2, Math.ceil(Math.abs(to - from) / 12));
  return Array.from({ length: count + 1 }, (_, index) => polar(from + ((to - from) * index) / count, r, s));
};
const tubeAt = (runs, point) => runs.reduce((best, run) => {
  const d = A.sdf(run, point);
  return Math.abs(d) < Math.abs(best.d) ? { run, d } : best;
}, { run: null, d: Infinity }).run;

const JACKET_MOVE = out(-120, 50, -10);
const JACKET_S = 199;
const JACKET_FROM = boss("chamber", polar(-48, 33.4, JACKET_S), dir(-48), 4.4, 1, { host: HEAD, ring: false, name: "chamber.jacket-pad" });
const JACKET_TO = boss("ftp", ftp(168, 11.6, 181), dir(168), 4.4, 1, { host: FTP_LOW, ring: false, name: "ftp.jacket-pad" });
const JACKET_TEE = polar(-48, 41, JACKET_S);
const JACKET_BALL = 4.2;
const jacketLine = line([JACKET_FROM, polar(-48, 50, JACKET_S), G.add3(JACKET_TO, G.mul3(dir(168), 13)), JACKET_TO], 3, JACKET_MOVE, { name: "plumbing.jacket-to-frpb", bands: [0.55], flangeR: [1.3, 1.4], free: [true, true], gaps: [[G.len3(G.sub3(JACKET_TEE, JACKET_FROM)) - Math.sqrt(JACKET_BALL ** 2 - 9), G.len3(G.sub3(JACKET_TEE, JACKET_FROM)) + Math.sqrt(JACKET_BALL ** 2 - 9)]] });
ballAt("plumbing", JACKET_TEE, JACKET_BALL, { move: JACKET_MOVE, tone: "hi", name: "plumbing.jacket-tee", owner: jacketLine.owner });
const ORPB_FEED = boss("orpb", polar(-96, 22.2, 236), dir(-96), 3.2, 0.8, { host: ORPB_BODY, ring: false, name: "orpb.jacket-pad" });
line([G.add3(JACKET_TEE, [0, 0, Math.sqrt(JACKET_BALL ** 2 - 2.1 ** 2)]), G.add3(JACKET_TEE, [0, 0, 6]), polar(-52, 41, 209), polar(-70, 42, 216), polar(-92, 36, 230), polar(-96, 31, 236), ORPB_FEED], 2.1, JACKET_MOVE, { name: "plumbing.jacket-to-orpb", bands: [0.5], flanges: [false, true], flangeR: 1.4, free: [false, true] });

const TAP_S = 199.5;
const TAP_R = 41.5;
const TAP_AT = polar(LOX_DEG, 34, LOX_S - 5.6);
const LOX_FRPB_MOVE = out(86, 50, -16);
const LOX_TAP = boss("lox", TAP_AT, [0, 0, -1], 3.1, 1, { host: tubeAt(LOX_RUN, TAP_AT), ring: false, name: "lox.tap-pad" });
const FRPB_FEED_AT = onBody(FTP, FTP_LOW_PROFILE, 112, 172.6);
const FRPB_FEED = boss("ftp", FRPB_FEED_AT.at, FRPB_FEED_AT.normal, 3.1, 0.8, { host: FTP_LOW, ring: false, name: "ftp.feed-pad" });
line([LOX_TAP, polar(LOX_DEG, 34, 222), polar(LOX_DEG - 4, TAP_R, 210.5), ...ringAt(TAP_S, TAP_R, LOX_DEG - 8, 2), polar(-6, 50, 192), G.add3(FRPB_FEED, G.mul3(FRPB_FEED_AT.normal, 11)), FRPB_FEED], 2.1, LOX_FRPB_MOVE, { name: "plumbing.lox-to-frpb", bands: [0.18, 0.4, 0.62, 0.84], flangeR: 1.4, free: [true, true] });

const PRESS_LOX_MOVE = out(205, 30, -8);
line([PRESS_LOX, polar(200, 33, 252.5), polar(198, 36, 262), polar(188, 37, 285), polar(150, 46, 310), polar(135, 50, TOP + 13), polar(135, 50, TOP + 21)], 1.5, PRESS_LOX_MOVE, { name: "plumbing.press-lox", bands: [0.25, 0.5, 0.75], coupling: true, free: [true, true] });
line([polar(-62, 29.4, 182.5), polar(-62, 49.5, 182.5), polar(-58, 49.5, 222), polar(-52, 50, 270), polar(-46, 49, 300), polar(-45, 46, TOP + 13), polar(-45, 46, TOP + 21)], 1.5, out(-70, 46, -30), { name: "plumbing.press-ch4", bands: [0.3, 0.6], coupling: true, flangeR: [1.5, 1.7], free: [true, true] });
line([PURGE_C, polar(-120, 34, 252.5), polar(-120, 38, 250), polar(-140, 40, 228), G.add3(domeAt(-150, 212).at, G.mul3(domeAt(-150, 212).normal, 4)), domeAt(-150, 212).at], 1.1, out(-140, 45, -10), { name: "plumbing.purge-chamber", bands: [0.5], free: [true, true] });
line([PURGE_F, polar(-100, 40, 252.5), polar(-72, 44, 238), polar(-52, 44.5, 229), polar(-40, 52, 222), G.add3(ftp(200, 18.4, 210), G.mul3(dir(200), 8)), ftp(200, 18.4, 210)], 1.1, out(-80, 35, -15), { name: "plumbing.purge-ftp", bands: [0.35, 0.7], free: [true, true] });
const INLET_AT = G.add3(polar(LOX_DEG, 30, LOX_S), G.mul3(dir(LOX_DEG + 90), 5.6));
const LOX_INLET = boss("lox", INLET_AT, dir(LOX_DEG + 90), 2, 0.8, { host: tubeAt(LOX_RUN, INLET_AT), ring: false, name: "lox.inlet-pad" });
line([ORPB_PLUG, G.add3(ORPB_PLUG, G.mul3(dir(IGNITER_DEG), 3)), G.add3(LOX_INLET, G.mul3(dir(LOX_DEG + 90), 3)), LOX_INLET], 0.9, out(160, 40, -40), { name: "plumbing.igniter-orpb", flangeR: 2, bend: 3, free: [true, true] });
const IGNITER_FRPB_TURN = ftp(62, 26.5, 189);
const IGNITER_FRPB_TIP = elbow("ftp", FRPB_PLUG, dir(70), 1.9, IGNITER_FRPB_TURN, 2.3, 0.9 * 1.3, { name: "ftp.igniter-elbow", owner: "ftp.igniter-plug" });
line([IGNITER_FRPB_TIP, IGNITER_FRPB_TURN, ftp(52, 24, 196), ftp(52, 15, 196)], 0.9, PIECES.ftp.move, { name: "plumbing.igniter-frpb", flangeR: [1.3, 2], bend: 4 });

const BLOCK_C = polar(52, 45, 228);
const BLOCK = { x: BLOCK_C[0] - 6, y: BLOCK_C[1] - 4, w: 12, d: 8, r: 1 };
const BLOCK_MOVE = PIECES.controller.move;
boxAt("plumbing", BLOCK, BLOCK_C[2] - 6, 12, {}, {
  name: "plumbing.block",
  move: BLOCK_MOVE,
  bias: 0.5,
  extra: Ln(k.planOutline(k.insetPlan(BLOCK, 1.2), BLOCK_C[2] + 6, P, 2), { tone: "faint" }) + Dots([0, 1, 2, 3].map((index) => at([BLOCK.x + 2 + index * 2.6, BLOCK.y + BLOCK.d, BLOCK_C[2] + 2])), { size: 0.5, tone: "hi" }),
});
const BLOCK_LOW = BLOCK_C[2] - 6;
const BLOCK_TOP = BLOCK_C[2] + 6;
const below = (x) => [[x, BLOCK.y + 10.5, BLOCK_LOW - 15], [x, BLOCK.y + 6, BLOCK_LOW - 7], [x, BLOCK.y + 6, BLOCK_LOW]];
const above = (x) => [[x, BLOCK.y + 4, BLOCK_TOP + 6], [x, BLOCK.y + 4, BLOCK_TOP]];
const SENSE_DEG = 40;
const SENSE_BOSS = boss("chamber", domeAt(SENSE_DEG, 219).at, domeAt(SENSE_DEG, 219).normal, 1.7, 1.2, { name: "chamber.sense-boss", host: DOME });
const MANIFOLD_RUNS = R.tubes.filter((tube) => tube.owner === "nozzle.manifold");
const MANIFOLD_TOP = polar(64, MANIFOLD_R, MANIFOLD_S + MANIFOLD_TUBE);
const MANIFOLD_SENSE = boss("nozzle", MANIFOLD_TOP, [0, 0, 1], 1.8, 0.8, { host: tubeAt(MANIFOLD_RUNS, MANIFOLD_TOP), ring: false, name: "nozzle.sense-pad" });
const SENSE0_FACE = boss("chamber", polar(56, 29.4, 180), dir(56), 1.3, 1.4, { host: JACKETS[1], name: "chamber.sense-port" });
const SENSE0_TEE = G.add3(SENSE0_FACE, G.mul3(dir(56), Math.sqrt(1.7 ** 2 - 1.3 ** 2)));
ballAt("chamber", SENSE0_TEE, 1.7, { tone: "hi", name: "chamber.sense-tee", owner: "chamber.sense-port" });
const SENSE0_OUT = G.unit3(G.add3(dir(56), [0, 0, 1]));
const SENSE0_TIP = G.add3(SENSE0_TEE, G.mul3(SENSE0_OUT, Math.sqrt(1.7 ** 2 - (0.75 * 1.3) ** 2)));
const senses = [
  [SENSE0_TIP, G.add3(SENSE0_TIP, G.mul3(SENSE0_OUT, 20)), ...below(BLOCK.x + 4)],
  [MANIFOLD_SENSE, polar(64, MANIFOLD_R, 124), polar(64, 50, 150), polar(62, 50, 190), ...below(BLOCK.x + 1.5)],
  [elbow("chamber", SENSE_BOSS, domeAt(SENSE_DEG, 219).normal, 1.7, [BLOCK.x + 6, BLOCK.y - 6, BLOCK_LOW + 5], 2.1, 0.75 * 1.3, { name: "chamber.sense-elbow", owner: "chamber.sense-boss" }), [BLOCK.x + 6, BLOCK.y - 6, BLOCK_LOW + 5], [BLOCK.x + 6, BLOCK.y, BLOCK_LOW + 5]],
  [FTP_SENSE, G.add3(FTP_SENSE, G.mul3(dir(100), 6)), polar(20, 62, 205), ...below(BLOCK.x + 9)],
  [OTP_SENSE, G.add3(OTP_SENSE, G.mul3(dir(80), 3)), polar(78, 44, 258), ...above(BLOCK.x + 2.5)],
  [elbow("orpb", ORPB_SENSE, dir(20), 2, polar(34, 36, 239), 2.4, 0.75 * 1.3, { name: "orpb.sense-elbow", owner: "orpb.sense-boss" }), polar(34, 36, 239), ...above(BLOCK.x + 6)],
  [FTP_PUMP_SENSE, G.add3(FTP_PUMP_SENSE, G.mul3(dir(110), 4)), polar(-5, 58, 258), polar(40, 44, 256), ...above(BLOCK.x + 9.5)],
];
senses.forEach((points, index) => {
  line(points, 0.75, BLOCK_MOVE, { name: `plumbing.sense${index}`, flangeR: [0, 2, 5].includes(index) ? [1.3, 2.2] : 2.2, bend: 4, flanges: [true, false], free: [true, false] });
  const end = points[points.length - 1];
  if (end[2] > BLOCK_C[2]) put("plumbing", end, Dots([at(end)], { size: 0.5, tone: "hi" }), { move: BLOCK_MOVE, bias: 0.4, name: `plumbing.port${index}`, shapes: [A.ball(end, 0.5 / KS)] });
});

const TRANSDUCERS = [
  { face: JACKET_BOSS[110], axis: dir(110), to: { host: RINGS[0], deg: 110, s: 172.6, r: 31.6 } },
  { face: JACKET_BOSS[250], axis: dir(250), to: { host: RINGS[0], deg: 250, s: 172.6, r: 31.6 } },
  { face: DOME_BOSS[-100].face, axis: DOME_BOSS[-100].normal, to: { host: INJECTOR, deg: -100, s: 207.5, r: 37.5 } },
];
TRANSDUCERS.forEach(({ face, axis, to }) => {
  const F = G.frameAlong(face, axis);
  const meridian = [[0, 0], [0, 1.9], [1.2, 2.2], [5.2, 2.2], [6, 1.5], [6, 0]];
  const id = nameFor("plumbing.transducer");
  put("plumbing", G.add3(face, G.mul3(axis, 3)), S(G.lathe(meridian, F, P, { steps: 20, smooth: { rows: 3 } }), { tone: "hi" }), { move: PIECES.chamber.move, bias: 0.3, name: id, shapes: [record(A.body(F, meridian, { name: id }))] });
  const tip = G.add3(face, G.mul3(axis, 6));
  const socket = boss("plumbing", polar(to.deg, to.r, to.s), dir(to.deg), 1.2, 2, { host: to.host, move: PIECES.chamber.move, name: "plumbing.socket" });
  const out1 = G.add3(tip, G.mul3(axis, 3));
  const near = G.add3(socket, G.mul3(dir(to.deg), 3));
  const reach = Math.max(Math.hypot(out1[0], out1[1]), Math.hypot(near[0], near[1])) + 2;
  cable("plumbing", [tip, out1, polar(to.deg, reach, out1[2] - Z_EXIT), polar(to.deg, reach, to.s), near, socket], { move: PIECES.chamber.move, r: 0.5, bend: 1.6, name: `plumbing.pigtail`, shells: [true, false] });
});


const BOX = { x: -24, y: 46, w: 26, d: 12, r: 1.6 };
const BOX_Z = Z_EXIT + 230;
const BOX_H = 28;
const CTRL = PIECES.controller.move;
boxAt("controller", BOX, BOX_Z, BOX_H, { inner: Ln(k.sideSeam(BOX, BOX_Z + BOX_H - 6, P, 3), { tone: "faint" }) }, {
  name: "controller.box",
  bevel: 0.8,
  extra:
    Ln(k.planOutline(k.insetPlan(BOX, 2), BOX_Z + BOX_H, P, 3), { tone: "faint" }) +
    Ln([0, 1, 2].map((row) => k.onTop([[BOX.x + 4, BOX.y + 3.4 + row * 2.4], [BOX.x + (row === 1 ? 14 : 19), BOX.y + 3.4 + row * 2.4]], BOX_Z + BOX_H, P)).join(""), { tone: "lo", free: true }) +
    Dots(k.corners(BOX, 2.2).map(([x, y]) => at([x, y, BOX_Z + BOX_H])), { size: 0.45 }),
});
const ARM = { x: -2, w: 4, z: Z_EXIT + 242.5, h: 3 };
const ARM_Y = Math.sqrt(25.5 ** 2 - (ARM.w / 2) ** 2);
boxAt("controller", { x: ARM.x, y: ARM_Y, w: ARM.w, d: BOX.y - ARM_Y, r: 0.4 }, ARM.z, ARM.h, {}, { bias: -1, bevel: 0.3, name: "controller.bracket" });
const JBOX = { x: -38, y: 46, w: 10, d: 10, r: 1.2 };
boxAt("controller", JBOX, Z_EXIT + 244, 12, {}, { name: "controller.jbox", extra: Ln(k.planOutline(k.insetPlan(JBOX, 1.4), Z_EXIT + 256, P, 2), { tone: "faint" }) + Dots(k.corners(JBOX, 1.8).map(([x, y]) => at([x, y, Z_EXIT + 256])), { size: 0.4 }) });
boxAt("controller", { x: JBOX.x + JBOX.w, y: JBOX.y + 3, w: BOX.x - JBOX.x - JBOX.w, d: 4, r: 0.3 }, Z_EXIT + 248, 4, {}, { bias: -0.5, bevel: 0.2, name: "controller.jbox-bracket" });
const CONNECTORS = [
  [BOX.x + 4, BOX_Z + 6],
  [BOX.x + 10, BOX_Z + 6],
  [BOX.x + 16, BOX_Z + 6],
  [BOX.x + 22, BOX_Z + 6],
  [BOX.x + 8, BOX_Z + 17],
  [BOX.x + 18, BOX_Z + 17],
];
const CONNECT_Y = BOX.y + BOX.d;
for (const [x, z] of CONNECTORS) {
  const F = G.frameOf([x, CONNECT_Y, z], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  const id = nameFor("controller.connector");
  put("controller", [x, CONNECT_Y + 2, z], S(G.disc(0, 4, 2.4, F, P), { tone: "hi" }) + Ln(G.circleOf(F, 4, 1.2, P, 14), { tone: "faint" }), { bias: 0.4, name: id, shapes: [record(A.disc(F, 0, 4, 2.4, { name: id }))] });
}
const plug = (index) => [CONNECTORS[index][0], CONNECT_Y + 4, CONNECTORS[index][1]];
const HARNESS_S = 214.6;
const UNDER = Z_EXIT + 222;
const DROP_Y = CONNECT_Y + 8.5;
const laneR = (lane) => 37.6 + lane * 1.4;
const laneS = (lane) => HARNESS_S + lane * 0.2;
const harnessRoute = (index, lane, to) => {
  const start = plug(index);
  const x = start[0];
  const entry = Math.acos(x / laneR(lane)) / DEG;
  const ring = ringAt(laneS(lane), laneR(lane), entry - 5, to.end, Math.max(2, Math.round((entry - 5 - to.end) / 10)));
  return [start, [x, DROP_Y, start[2]], [x, DROP_Y, UNDER], [x, Math.sqrt(laneR(lane) ** 2 - x * x), UNDER], ...ring, ...to.points];
};
const DROP_IN = G.unit3([-DOWN_ELBOW[0], -DOWN_ELBOW[1], 0]);
const besideDrop = (s) => [DOWN_ELBOW[0] + DROP_IN[0] * (DOWN_R * 1.26 + 1.1), DOWN_ELBOW[1] + DROP_IN[1] * (DOWN_R * 1.26 + 1.1), Z_EXIT + s];
const PICKUP_ROUTE = [polar(0, 58, 228), G.add3(FTP_PICKUP, G.add3(G.mul3(dir(PICKUP_DEG), 8), G.mul3(sideOn(dir(PICKUP_DEG)), 9))), G.add3(FTP_PICKUP, G.mul3(dir(PICKUP_DEG), 8)), FTP_PICKUP];
const HARNESS = [
  { name: "harness-frpb", index: 3, lane: 0, to: { end: 8, points: [polar(5, 50, 212), polar(2, 66, 196), ftp(96, 28, 186), ftp(56, 22, 174), G.add3(FRPB_EXCITER, G.mul3(FRPB_EXCITER_AT.normal, 7)), FRPB_EXCITER] } },
  { name: "harness-pickup", index: 2, lane: 1, to: { end: 12, points: PICKUP_ROUTE } },
  { name: "harness-mfv", index: 1, lane: 2, to: { end: 16, points: [polar(16, laneR(2), 268), [MFV.approach[0], MFV.approach[1], Z_EXIT + 268], MFV.approach, MFV.port] } },
  { name: "cable-block", index: 0, lane: 3, to: { end: 55, points: [[BLOCK.x + 2, BLOCK.y + 2.5, BLOCK_LOW]] } },
];
const CLAMPS = [88, 70, 34, 24].map((deg) => {
  const lanes = deg > 55 ? 4 : 3;
  return { deg, centre: polar(deg, (laneR(0) + laneR(lanes - 1)) / 2, (laneS(0) + laneS(lanes - 1)) / 2), axis: G.unit3(G.cross3(dir(deg), [0, 0, 1])), radius: (laneR(lanes - 1) - laneR(0)) / 2 + 1.25 };
});
for (const { name, index, lane, to } of HARNESS) cable("controller", harnessRoute(index, lane, to), { move: CTRL, bend: 4, name: `controller.${name}`, bundle: "harness", touch: ["controller.clamp*"], clamps: CLAMPS, shells: [false, true], free: [false, name !== "cable-block"] });
for (const { deg, centre, axis, radius } of CLAMPS) {
  clampAt("controller", centre, axis, radius, { move: CTRL, bundle: "harness" });
  const s = centre[2] - Z_EXIT;
  const inner = Math.hypot(centre[0], centre[1]) - radius;
  const root = polar(deg, radiusOn(DOME_PROFILE, s), s);
  boss("chamber", root, dir(deg), 0.9, inner - radiusOn(DOME_PROFILE, s), { host: DOME, ring: false, name: "chamber.clamp-stud" });
}
const OVER = BOX_Z + BOX_H + 4;
cable("controller", [plug(5), [plug(5)[0], DROP_Y, plug(5)[2]], [plug(5)[0], DROP_Y, OVER], [plug(5)[0], BOX.y - 4, OVER], polar(104, 36, 240), polar(100, 30, 228.5), ORPB_EXCITER], { move: CTRL, name: "controller.cable-orpb", shells: [false, true], free: [false, true] });
const MOV_IN = G.add3(MOV.port, G.mul3(dir(110), 9));
cable("controller", [plug(4), [plug(4)[0], DROP_Y, plug(4)[2]], [MOV_IN[0], DROP_Y, MOV_IN[2]], MOV_IN, MOV.port], { move: CTRL, name: "controller.cable-mov", shells: [false, true], free: [false, true] });
cable("controller", [[JBOX.x + JBOX.w / 2, JBOX.y + JBOX.d / 2, Z_EXIT + 256], [JBOX.x + JBOX.w / 2, JBOX.y + JBOX.d / 2, Z_EXIT + 265], [BOX.x + 3, BOX.y + BOX.d / 2, Z_EXIT + 265], [BOX.x + 3, BOX.y + BOX.d / 2, BOX_Z + BOX_H]], { move: CTRL, name: "controller.cable-jbox", bend: 3 });
cable("stand", [[JBOX.x + 3, JBOX.y + 3, Z_EXIT + 256], [JBOX.x + 3, JBOX.y + 3, BEAM_Z]], { name: "stand.cable-press", shells: [true, true], free: [true, false] });


const FEED_TOP = BEAM_Z - 6;
pipe("stand", [ex(FTP, 265), ex(FTP, 290), [FTP_AT[0], FTP_AT[1], FEED_TOP]], 7.2, { bend: 2, bellows: [0.12, 0.32, 7], bands: [0.62], maxLength: 14, name: "stand.feed", free: [true, false] });
const BRACKET = { x: FTP_AT[0] - 13, y: FTP_AT[1] - 13, w: 26, d: 26, r: 2 };
boxAt("stand", BRACKET, FEED_TOP, 6, {}, { bias: 2, name: "stand.feed-bracket", extra: Dots(k.corners(BRACKET, 3).map(([x, y]) => at([x, y, FEED_TOP + 6])), { size: 0.45 }) });
for (const [deg, reach] of [[135, 50], [-45, 46]]) {
  const quick = polar(deg, reach, TOP + 21);
  boxAt("stand", { x: quick[0] - 4, y: quick[1] - 4, w: 8, d: 8, r: 1 }, quick[2], BEAM_Z - quick[2], {}, { bias: 1, name: "stand.quick-disconnect" });
}

const CLEVIS_BALL = 4.6;
for (const [deg, foot] of LUGS) {
  const lug = lugBall(foot);
  const top = [Math.cos(deg * DEG) * 92, Math.sin(deg * DEG) * 92, BEAM_Z];
  const id = nameFor("stand.actuator");
  boxAt("stand", { x: top[0] - 5, y: top[1] - 5, w: 10, d: 10, r: 1 }, BEAM_Z - 3, 3, {}, { name: `${id}.mount`, bevel: 0.4 });
  const pivot = G.add3(top, [0, 0, -3 - CLEVIS_BALL]);
  ballAt("stand", pivot, CLEVIS_BALL, { tone: "hi", name: `${id}.pivot`, owner: id });
  const axis = G.unit3(G.sub3(lug, pivot));
  const span = G.len3(G.sub3(lug, pivot));
  const F = G.frameAlong(pivot, axis);
  const clevisFrom = Math.sqrt(CLEVIS_BALL ** 2 - 3 ** 2);
  put("stand", G.add3(pivot, G.mul3(axis, 5)), S(G.disc(clevisFrom, 9, 3, F, P), { tone: "mid" }), { name: `${id}.clevis`, shapes: [record(A.disc(F, clevisFrom, 9, 3, { name: `${id}.clevis`, owner: id }))] });
  const side = G.unit3(G.cross3(axis, [0, 0, 1]));
  const SF = { o: pivot, a: axis, u: side, v: G.cross3(axis, side) };
  const head = [[9, 0], [9, 6.2], [11, 6.6], [13, 6.6], [13, 0]];
  const barrel = [[15, 0], [15, 6.6], [35, 6.6], [37, 6.2], [39, 4], [39, 0]];
  put("stand", G.add3(pivot, G.mul3(axis, 11)), S(G.lathe(head, F, P, { steps: 40 }), { tone: "hi" }), { name: `${id}.head`, shapes: [record(A.body(F, head, { name: `${id}.head`, owner: id }))] });
  put("stand", G.add3(pivot, G.mul3(axis, 14)), S(G.prismOf(SF, G.stadium(7.4, 5, 10.9), 13, 15, P), { tone: "mid" }) + Dots([G.pointOf(SF, 15, 0, 0), G.add3(G.pointOf(SF, 15, 0, 0), G.mul3(side, 10.9))].map((p) => at(p)), { size: 0.42 }), { name: `${id}.gearbox`, shapes: [record(A.disc(F, 13, 15, 7.4, { name: `${id}.gearbox`, owner: id })), record(A.disc(G.frameAlong(G.add3(pivot, G.mul3(side, 10.9)), axis), 13, 15, 5, { name: `${id}.gearbox`, owner: id })), record(A.orientedBox(G.add3(G.add3(pivot, G.mul3(axis, 14)), G.mul3(side, 5.45)), [side, SF.v, axis], [5.45, 5, 1], { name: `${id}.gearbox`, owner: id }))] });
  put("stand", G.add3(pivot, G.mul3(axis, 25)), S(G.lathe(barrel, F, P, { steps: 40 }), { tone: "hi", inner: Ln([21, 27, 32].map((s) => G.arcOf(F, s, 6.6, P)).join(""), { tone: "faint" }) }), { name: `${id}.barrel`, shapes: [record(A.body(F, barrel, { name: `${id}.barrel`, owner: id }))] });
  const MF = G.frameAlong(G.add3(pivot, G.mul3(side, 10.9)), axis);
  put("stand", G.pointOf(MF, 22, 0, 0), S(G.disc(15, 29, 4.2, MF, P), { tone: "mid" }) + Faded(G.ribsOf(MF, 15, 29, 4.2, 14, P, { fade: [0.1, 0.55] }), { tone: "lo" }), { bias: -0.5, name: `${id}.motor`, shapes: [record(A.disc(MF, 15, 29, 4.2, { name: `${id}.motor`, owner: id }))] });
  const rodEnd = span - Math.sqrt(LUG_BALL ** 2 - 2.1 ** 2);
  put("stand", G.add3(pivot, G.mul3(axis, (39 + rodEnd) / 2)), S(G.disc(39, rodEnd, 2.1, F, P), { tone: "hi" }), { name: `${id}.rod`, shapes: [record(A.disc(F, 39, rodEnd, 2.1, { name: `${id}.rod`, owner: id }))] });
  ballAt("stand", lug, LUG_BALL, { name: `${id}.eye`, owner: id });
}

const BEAM_HALF = 14;
const along = G.unit3([1, -1, 0]);
const across = G.unit3([1, 1, 0]);
const beamEnd = 196;
const beamRing = [
  G.add3(G.mul3(along, -beamEnd), G.mul3(across, -BEAM_HALF)),
  G.add3(G.mul3(along, beamEnd), G.mul3(across, -BEAM_HALF)),
  G.add3(G.mul3(along, beamEnd), G.mul3(across, BEAM_HALF)),
  G.add3(G.mul3(along, -beamEnd), G.mul3(across, BEAM_HALF)),
].map(([x, y]) => [x, y]);
const beamTop = BEAM_Z + BEAM_H;
const beamLine = (offset, z) => k.onTop([G.add3(G.mul3(along, -beamEnd), G.mul3(across, offset)), G.add3(G.mul3(along, beamEnd), G.mul3(across, offset))].map(([x, y]) => [x, y]), z, P);
const beamBolts = [];
for (let t = -176; t <= 176; t += 32) for (const side of [-1, 1]) beamBolts.push(at([...G.add3(G.mul3(along, t), G.mul3(across, side * 8.5)).slice(0, 2), beamTop]));
const beamFace = [];
for (let t = -168; t <= 168; t += 56) {
  const p = G.add3(G.mul3(along, t), G.mul3(across, BEAM_HALF));
  beamFace.push(k.segment([p[0], p[1], BEAM_Z], [p[0], p[1], beamTop], P));
}
put("stand", [0, 0, BEAM_Z - 13], S(k.cylinder(0, 0, 12.6, Z_EXIT + TOP, BEAM_Z - 8 - Z_EXIT - TOP, P, 40), { tone: "mid" }) + Ln(k.knurl(0, 0, 12.6, Z_EXIT + TOP + 4, Z_EXIT + TOP + 10, 40, P), { tone: "lo" }) + Ln(k.sideArc(0, 0, 12.6, Z_EXIT + TOP + 11.5, P, 24), { tone: "faint" }), { bias: 50, name: "stand.loadcell", shapes: [record(A.disc(DECKF, Z_EXIT + TOP, BEAM_Z - 8, 12.6, { name: "stand.loadcell" }))] });
put("stand", [0, 0, BEAM_Z - 4], S(k.cylinder(0, 0, 34, BEAM_Z - 8, 8, P, 72, 0.8), { tone: "mid" }) + Dots(G.dotsOf(DECKF, BEAM_Z, 29.5, 16, P, { fade: FADE }), { size: 0.4 }), { bias: 60, name: "stand.crosshead", shapes: [record(A.disc(DECKF, BEAM_Z - 8, BEAM_Z, 34, { name: "stand.crosshead" }))] });
const GLAND_DEG = AZIMUTH - 90;
const gland = [Math.cos(GLAND_DEG * DEG) * 12.6, Math.sin(GLAND_DEG * DEG) * 12.6, Z_EXIT + TOP + 7];
put("stand", gland, S(G.disc(0, 4, 2, G.frameAlong(gland, dir(GLAND_DEG)), P), { tone: "mid" }), { bias: 61, name: "stand.gland", shapes: [record(A.disc(G.frameAlong(gland, dir(GLAND_DEG)), 0, 4, 2, { name: "stand.gland" }))] });
tubeItems("stand", G.fillet([G.add3(gland, G.mul3(dir(GLAND_DEG), 4)), G.add3(gland, G.mul3(dir(GLAND_DEG), 11)), [...G.add3(gland, G.mul3(dir(GLAND_DEG), 11)).slice(0, 2), BEAM_Z - 8]], 4), 0.62, { name: "stand.loadcell-cable", tone: "mid", bias: 61, maxLength: 60, spacing: 1 });
put("stand", [0, 0, BEAM_Z + BEAM_H / 2], S(k.extrude(beamRing, BEAM_Z, BEAM_H, P, { bevel: 0.9 }), { tone: "mid" }) + Ln(beamLine(-BEAM_HALF + 5, beamTop) + beamLine(BEAM_HALF - 5, beamTop), { tone: "lo" }) + Ln(beamFace.join(""), { tone: "faint" }) + Dots(beamBolts, { size: 0.45 }), { bias: 200, name: "stand.beam", shapes: [record(A.orientedBox([0, 0, BEAM_Z + BEAM_H / 2], [along, across, [0, 0, 1]], [beamEnd, BEAM_HALF, BEAM_H / 2], { name: "stand.beam" }))] });


PIECES.plumbing.say = `plumbing · ${senses.length} sense lines into a block · ${LINES.length - senses.length} feed, purge and igniter lines`;
PIECES.controller.say = `engine controller · ${CABLES.filter((entry) => entry.piece === "controller").length} cables`;

const CROWD_OK = [["plumbing.lox-to-frpb", "controller.cable-block"], ["plumbing.lox-to-frpb", "controller.harness-frpb"]];
A.settle(R, P);
items.sort((a, b) => a.key - b.key);
const groups = items.map((item, index) => {
  const [mx, my, mz] = item.move;
  return `<g class="it" data-piece="${item.piece}"${item.ride !== item.piece ? ` data-ride="${item.ride}"` : ""} data-k="${item.key.toFixed(2)}" data-m="${mx.toFixed(1)},${my.toFixed(1)},${mz.toFixed(1)}" data-i="${index}">${item.svg}</g>`;
});

const LABEL_TEXT =
  "SpaceX Raptor 2 hanging from a vertical test stand: a deck on feet with a flame cone and deluge ring, two columns, and a crosshead with a load cell and two gimbal actuators. Below the gimbal sit the oxygen turbopump, the oxygen-rich preburner, the injector and main chamber, and the bell nozzle with its cooling manifold; the methane turbopump and fuel-rich preburner hang on the right, joined by the hot-gas manifold, a downcomer, ducts, sense lines and the engine controller's harness.";

const backSvg = k.figureSvg({ width: W, height: H, label: LABEL_TEXT, body: back, className: "rp-back" });
const frontSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg rp-front" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="rp-engine">${groups.join("")}</g></svg>`;

const unit = (vector) => {
  const o = at([0, 0, 0]);
  const p = at(vector);
  return [p[0] - o[0], p[1] - o[1]];
};
const DATA = {
  W,
  H,
  V,
  EX: unit([1, 0, 0]),
  EY: unit([0, 1, 0]),
  EZ: unit([0, 0, 1]),
  camera: glCamera(P),
  exit: at([0, 0, Z_EXIT]),
  zExit: Z_EXIT,
  exitR: 64.6,
  coneTip: CONE_TIP,
  plumeLength: Z_EXIT - CONE_TIP,
  chamberBar: CHAMBER_BAR,
  vacuumTf: SEA_LEVEL_TF + BACK_TF,
  backTf: BACK_TF,
  columns: COLUMN_AT,
  columnHalf: COLUMN / 2 + 0.4,
  columnTop: BEAM_Z + BEAM_H,
  pieces: Object.fromEntries(Object.entries(PIECES).map(([id, piece]) => [id, { name: piece.name, say: piece.say }])),
  stagger: STAGGER,
  spring: SPRING,
  order: ["gimbal", "otp", "orpb", "lox", "controller", "chamber", "hotgas", "ftp", "downcomer", "plumbing", "nozzle"],
};

const PARTS = DATA.order.map((id, index) => `<button type="button" class="rp-part" data-part="${id}"><span class="rp-num">${String(index + 1).padStart(2, "0")}</span>${PIECES[id].name}</button>`).join("");
const corners = `<div class="iso-plate-corners" aria-hidden="true"><span class="iso-plate-corner" data-corner="fig">Fig 1</span><span class="iso-plate-corner" data-corner="title">Raptor 2 · test stand</span><span class="iso-plate-corner" data-corner="readout" data-readout>1,630 kg · cold</span></div>`;
const controls = `<div class="rp-controls"><button type="button" class="rp-fire" data-fire><span class="rp-lamp" aria-hidden="true"></span><span data-fire-label>Ignite</span></button><span class="rp-hint">Hover the engine to take it apart</span><span class="rp-live" aria-live="polite" data-live></span></div>`;
const glowSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg rp-glow" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="rp-glow-g"><path class="rp-rim rp-rim-soft" d="${LIP}"/><path class="rp-rim" d="${LIP}"/></g></svg>`;
const stage = `<div class="rp-stage" tabindex="0" role="slider" aria-label="Raptor 2 on a test stand. Hover or use the arrow keys to take the engine apart part by part; press I or the Ignite button to fire it, Escape to put it back together." aria-valuemin="0" aria-valuemax="${DATA.order.length}" aria-valuenow="0" aria-valuetext="Assembled, cold">${backSvg}<canvas class="rp-plume" aria-hidden="true"></canvas>${frontSvg}${glowSvg}<canvas class="rp-veil" aria-hidden="true"></canvas><div class="rp-flash" aria-hidden="true"></div></div>`;
const caption =
  "Raptor 2 is SpaceX's full-flow staged-combustion engine: liquid oxygen and methane at a mixture ratio of 3.6, 300 bar in the main chamber, 230 tf at sea level, 1,630 kg dry. Every drop of oxygen passes through an oxygen-rich preburner that spins the oxygen pump, and every drop of methane through a fuel-rich preburner that spins the methane pump; the two hot gases meet in the main chamber, which has no igniter of its own. The load cell above the gimbal reads the thrust while it burns.";
const body = `<figure class="iso-figure rp"><div class="iso-plate">${existsSync(join(HERE, "raptor-engine-poster-a4.pdf")) ? pdfButton("raptor-engine-poster-a4.pdf") : ""}${corners}${stage}${controls}</div><figcaption class="iso-legend"><span class="rp-parts">${PARTS}</span><span class="iso-caption">${caption}</span></figcaption></figure>`;

const CSS = readFileSync(join(HERE, "raptor.css"), "utf8");
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", JSON.stringify(DATA));
const page = k.pageHtml({ title: "Raptor 2", theme: THEME, body: `<style>${CSS}</style>${body}`, script: glScript() + LIVE, width: 980 });
const name = THEME === "light" ? "raptor-engine-light.html" : "raptor-engine.html";
writeFileSync(join(HERE, name), page);
console.log("wrote", name, `${(page.length / 1024).toFixed(0)} KB`, `${items.length} items`);

A.auditOrExit(R, P, { crowd: CROWD_OK });
```

### examples/raptor-engine/live.js

```js
const D = __DATA__;
const root = document.querySelector(".rp");
const stage = root.querySelector(".rp-stage");
const front = stage.querySelector(".rp-front");
const engine = front.querySelector(".rp-engine");
const canvas = stage.querySelector(".rp-plume");
const veilCanvas = stage.querySelector(".rp-veil");
const glowGroup = stage.querySelector(".rp-glow-g");
const flashVeil = stage.querySelector(".rp-flash");
const live = root.querySelector("[data-live]");
const readout = root.querySelector("[data-readout]");
const fireButton = root.querySelector("[data-fire]");
const fireLabel = root.querySelector("[data-fire-label]");
const partButtons = [...root.querySelectorAll(".rp-part")];
const still = matchMedia("(prefers-reduced-motion: reduce)");

const nodes = [...engine.querySelectorAll(".it")].map((el) => ({
  el,
  piece: el.dataset.piece,
  ride: el.dataset.ride || el.dataset.piece,
  key: Number(el.dataset.k),
  m: el.dataset.m.split(",").map(Number),
  index: Number(el.dataset.i),
  shown: "",
}));
for (const node of nodes) node.lift = node.m[0] * D.V[0] + node.m[1] * D.V[1] + node.m[2] * D.V[2];
let order = nodes.map((_, index) => index);

const IDS = Object.keys(D.pieces);
const STAGGER = D.stagger;
const SPRING = D.spring;
const piece = Object.fromEntries(IDS.map((id) => [id, { x: 0, v: 0, target: 0, pending: null }]));
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const fmt = (value) => Math.round(value).toLocaleString("en-US");

const pct = (value) => `${(value * 100).toFixed(2)}%`;
stage.style.setProperty("--gx", pct(D.exit[0] / D.W));
stage.style.setProperty("--gy", pct((D.exit[1] + 6) / D.H));

let clock = 0;
let apart = false;
let selected = null;
let inside = false;
let leaveTimer = 0;
let touring = !still.matches;
let tourClock = -1;
let idleTimer = 0;
let visible = false;
let frame = 0;
let last = 0;
let jitter = [0, 0];

const VENT = 0.7;
const MAIN = 1.25;
const STEADY = 9;
const PREBURNER_PC = 0.13;
const LONGEST = D.plumeLength + 60;

const glide = () => ({ x: 0, v: 0 });
const burn = {
  on: false,
  armed: false,
  tour: false,
  t: -1,
  stopAt: Infinity,
  stopping: -1,
  pc: 0,
  pcRate: 0,
  hue: glide(),
  glowStop: null,
  lastGlow: 0,
  popped: false,
  phase: "",
  pre: glide(),
  vent: glide(),
  smoke: glide(),
  reach: glide(),
  splash: glide(),
  mainAt: -99,
  popAt: -99,
};


function say(text) {
  if (readout.textContent !== text) readout.textContent = text;
}

function describe() {
  const text = selected ? D.pieces[selected].say : burn.on ? "firing" : apart ? "apart · 11 assemblies" : "Assembled, cold";
  if (stage.getAttribute("aria-valuetext") !== text) stage.setAttribute("aria-valuetext", text);
}

function setApart(on) {
  if (apart === on) return;
  apart = on;
  const goal = on ? 1 : 0;
  let index = 0;
  for (const id of on ? STAGGER : [...STAGGER].reverse()) {
    if (!piece[id]) continue;
    if (piece[id].target === goal) piece[id].pending = null;
    else piece[id].pending = { value: goal, at: clock + (still.matches ? 0 : index++ * SPRING.stagger) };
  }
  describe();
  run();
}

function select(id) {
  if (id === "stand") id = null;
  if (selected === id) return;
  selected = id;
  for (const node of nodes) {
    if (id !== null && node.piece === id) node.el.setAttribute("data-on", "");
    else node.el.removeAttribute("data-on");
  }
  if (id) stage.setAttribute("data-focus", "");
  else stage.removeAttribute("data-focus");
  partButtons.forEach((button) => (button.dataset.part === id ? button.setAttribute("data-on", "") : button.removeAttribute("data-on")));
  stage.setAttribute("aria-valuenow", String(id ? D.order.indexOf(id) + 1 : 0));
  describe();
}

function steerSpring(state, dt, calm) {
  if (state.pending && clock >= state.pending.at) {
    state.target = state.pending.value;
    state.pending = null;
  }
  if (calm) {
    state.x = state.target;
    state.v = 0;
    return false;
  }
  for (let index = 0; index < SPRING.substeps; index++) {
    const h = dt / SPRING.substeps;
    state.v += ((state.target - state.x) * SPRING.stiffness - state.v * SPRING.damping) * h;
    state.x += state.v * h;
  }
  if (Math.abs(state.target - state.x) < 2e-4 && Math.abs(state.v) < 2e-4) {
    state.x = state.target;
    state.v = 0;
    return state.pending !== null;
  }
  return true;
}

function place() {
  for (const node of nodes) {
    const share = piece[node.ride].x;
    const tx = (D.EX[0] * node.m[0] + D.EY[0] * node.m[1] + D.EZ[0] * node.m[2]) * share;
    const ty = (D.EX[1] * node.m[0] + D.EY[1] * node.m[1] + D.EZ[1] * node.m[2]) * share;
    const text = share === 0 ? "" : `translate(${tx.toFixed(2)} ${ty.toFixed(2)})`;
    if (text !== node.shown) {
      node.shown = text;
      if (text) node.el.setAttribute("transform", text);
      else node.el.removeAttribute("transform");
    }
  }
  const next = nodes.map((_, index) => index).sort((a, b) => nodes[a].key + nodes[a].lift * piece[nodes[a].ride].x - (nodes[b].key + nodes[b].lift * piece[nodes[b].ride].x));
  if (next.some((index, at) => index !== order[at])) {
    const fragment = document.createDocumentFragment();
    for (const index of next) fragment.appendChild(nodes[index].el);
    engine.appendChild(fragment);
    order = next;
  }
  const moved = Math.abs(jitter[0]) > 0.005 || Math.abs(jitter[1]) > 0.005;
  const shift = moved ? `translate(${jitter[0].toFixed(2)} ${jitter[1].toFixed(2)})` : "";
  engine.setAttribute("transform", shift);
  glowGroup.setAttribute("transform", shift);
}

const COMMON = `
uniform vec2 uJit;
uniform float uPc;
uniform float uHue;
uniform float uSmoke;
uniform float uVent;
uniform float uShockR;
uniform float uShockA;
uniform float uLight;
const float ZE=${D.zExit.toFixed(1)};
const float R0=${D.exitR.toFixed(1)};
const float PL=${D.plumeLength.toFixed(1)};
const float RB=132.;
const vec2 COL0=vec2(${D.columns[0][0].toFixed(1)},${D.columns[0][1].toFixed(1)});
const vec2 COL1=vec2(${D.columns[1][0].toFixed(1)},${D.columns[1][1].toFixed(1)});
const float COLH=${D.columnHalf.toFixed(1)};
const float COLTOP=${D.columnTop.toFixed(1)};
float ground(float r){
  if(r>56.)return 0.;
  if(r>48.)return 4.;
  if(r>43.)return mix(4.,8.,(48.-r)/5.);
  if(r>35.)return mix(8.,13.,(43.-r)/8.);
  if(r>25.)return mix(13.,19.,(35.-r)/10.);
  if(r>14.5)return mix(19.,25.,(25.-r)/10.5);
  if(r>6.)return mix(25.,29.5,(14.5-r)/8.5);
  if(r>2.)return mix(29.5,32.,(6.-r)/4.);
  return 32.;
}
bool solid(vec3 p){return p.z<ground(length(p.xy));}
float ringField(vec3 p){return length(vec2(length(p.xy)-68.,p.z-6.4))-2.1;}
vec2 groundHit(vec3 o,vec3 V){
  float tf=-o.z/V.z;
  float best=tf;
  if(length(o.xy)<56.5){
    float ta=(36.-o.z)/V.z;
    float prev=ta;
    for(int i=1;i<=28;i++){
      float t=mix(ta,tf,float(i)/28.);
      if(solid(o+t*V)){
        float lo=t;float hi=prev;
        for(int j=0;j<7;j++){float m=(lo+hi)*.5;if(solid(o+m*V))lo=m;else hi=m;}
        best=hi;
        break;
      }
      prev=t;
    }
  }
  float t6=(6.4-o.z)/V.z;
  if(abs(length((o+t6*V).xy)-68.)<12.){
    float t=(9.-o.z)/V.z;
    for(int i=0;i<14;i++){
      float d=ringField(o+t*V);
      if(d<.02)break;
      t-=d;
    }
    if(ringField(o+t*V)<.06&&t>best)return vec2(t,1.);
  }
  return vec2(best,0.);
}
float columnNear(vec3 o,vec3 V,vec2 c){
  vec3 lo=vec3(c-COLH,0.);
  vec3 hi=vec3(c+COLH,COLTOP);
  vec3 a=(lo-o)/V;
  vec3 b=(hi-o)/V;
  vec3 mn=min(a,b);
  vec3 mx=max(a,b);
  float tIn=max(mn.x,max(mn.y,mn.z));
  float tOut=min(mx.x,min(mx.y,mx.z));
  return tOut>tIn?tOut:-1e9;
}
float columnsNear(vec3 o,vec3 V){return max(columnNear(o,V,COL0),columnNear(o,V,COL1));}
float engineR(float z){
  float s=z-ZE;
  float b=36.+29.*(1.-pow(clamp(s,0.,120.)/120.,1.6))+3.;
  return mix(b,48.,smoothstep(108.,124.,s))*smoothstep(-6.,0.,s)*(1.-smoothstep(318.,330.,s));
}
float inFront(vec3 p,vec3 V){
  vec2 h=V.xy;
  float hl=length(h);
  float tau=-dot(p.xy,h)/(hl*hl);
  float d=length(p.xy+tau*h);
  float re=engineR(p.z+tau*V.z);
  float inside=1.-smoothstep(re-3.,re+3.,d);
  float surface=tau*hl+sqrt(max(re*re-d*d,0.));
  return inside*smoothstep(0.,5.,-surface);
}
float side(float front,float veil){return mix(1.-front,front,veil);}
float beyond(float t0,float tc,float sigma){return 1./(1.+exp(clamp(2.41*(t0-tc)/sigma,-30.,30.)));}
vec3 steamOf(vec3 g0,vec3 V,float tA,float u,float z0,float pf,float T,float veil){
  if(uSmoke<.0004&&uVent<.0004)return vec3(0.);
  float sE=uCam.z;
  float Hs=70.+60.*uSmoke;
  vec3 start=g0+tA*V;
  float steam=0.;
  float vapour=0.;
  for(int i=0;i<6;i++){
    float w=(float(i)+.5)/6.;
    vec3 p=start+(-Hs*log(w)/sE)*V;
    float r=length(p.xy);
    float lay=side(inFront(p,V),veil);
    float box=1.-smoothstep(120.,178.,max(abs(p.x),abs(p.y)));
    steam+=box*(.4+.6*exp(-pow((r-90.)/80.,2.)))*(1.-smoothstep(170.,330.,p.z))*lay;
    vapour+=exp(-pow(r/96.,2.))*(1.-smoothstep(40.,140.,p.z))*lay;
  }
  float layer=exp(-max(start.z,0.)/Hs)/6.;
  float b1=fbm2(vec2(u*.018+T*.03,z0*.016-T*.26+7.));
  float b2=fbm2(vec2(u*.045-T*.05,z0*.04-T*.5+2.));
  vec3 lit=mix(vec3(.3,.3,.33),vec3(.72,.4,.2),pf*exp(-max(z0,0.)/150.));
  return lit*(b1*.75+b2*.4)*smoothstep(.05,.6,b1)*steam*layer*uSmoke*1.05+vec3(.42,.47,.54)*(b2*.6+.4)*vapour*layer*uVent*.5;
}
float shellOf(float dist,float tc,float tAir,float rs,float w,vec3 e0,vec3 V,float veil){
  if(rs<.5)return 0.;
  float m=sqrt(max(rs*rs-dist*dist,0.));
  float edge=exp(-pow(max(dist-rs,0.)/w,2.));
  float limb=rs*w/sqrt(m*m+2.*rs*w)/sqrt(rs*w*.5);
  limb*=limb;
  float soft=w*2.+2.;
  float far=tc-m;
  float near=tc+m;
  float aFar=smoothstep(tAir-soft*.5,tAir+soft,far)*side(inFront(e0+far*V,V),veil);
  float aNear=smoothstep(tAir-soft*.5,tAir+soft,near)*side(inFront(e0+near*V,V),veil);
  return edge*limb*(aFar+aNear)*.5;
}
vec3 shockOf(float dist,float tc,float tAir,vec3 e0,vec3 V,float veil){
  if(uShockA<.0004)return vec3(0.);
  float rs=uShockR;
  float sw=1.8+max(rs-26.,0.)*.01;
  float lead=shellOf(dist,tc,tAir,rs,sw,e0,V,veil);
  float trail=shellOf(dist,tc,tAir,max(rs-sw*2.6,0.),sw*2.2,e0,V,veil)*.3;
  return vec3(.84,.88,1.)*(lead+trail)*.42*uShockA*(1.-smoothstep(170.,270.,rs));
}
vec4 inkOf(vec3 col){
  col=tonemap(col,1.15);
  float m=max(col.r,max(col.g,col.b));
  float n=(hash12(gl_FragCoord.xy+fract(uTime*.61)*91.)+hash12(gl_FragCoord.yx*1.37+fract(uTime*.37)*57.)-1.)/255.;
  col=max(col+n*smoothstep(0.,1.5/255.,m),0.);
  m=max(col.r,max(col.g,col.b));
  vec3 ink=col/max(m,1e-5)*vec3(.62,.34,.3);
  vec4 light=vec4(ink*m*.92,m*.92);
  return mix(vec4(col,m),light,uLight);
}
struct Scene{vec3 V;vec3 g0;vec3 e0;vec3 hit;float tLow;float ring;float tCol;float tAir;float tAirE;float tLowE;float u;float z0;float s0;float dist;float tc;};
Scene sceneOf(vec2 vb){
  Scene S;
  S.V=towardViewer();
  float sE=uCam.z;
  S.g0=rayOf(vb);
  vec2 gh=groundHit(S.g0,S.V);
  S.tLow=gh.x;
  S.ring=gh.y;
  S.tCol=columnsNear(S.g0,S.V);
  S.tAir=max(S.tLow,S.tCol);
  S.hit=S.g0+S.tLow*S.V;
  S.e0=rayOf(vb-uJit);
  S.u=(vb.x-uJit.x-uOrigin.x)/uK;
  S.z0=S.e0.z;
  S.s0=ZE-S.z0;
  S.tLowE=S.tLow+(S.g0.z-S.e0.z)/sE;
  S.tAirE=S.tAir+(S.g0.z-S.e0.z)/sE;
  vec3 C=vec3(0.,0.,ZE-6.);
  S.tc=dot(C-S.e0,S.V);
  S.dist=length(S.e0+S.tc*S.V-C);
  return S;
}
`;

const PLUME = `${COMMON}
uniform float uGlow;
uniform float uPre;
uniform float uReach;
uniform float uSplash;
uniform float uFlash;
uniform float uRingR;
uniform float uRingA;
uniform float uPop;
uniform float uPopR;
float onDeck(vec2 p){return 1.-smoothstep(134.,150.,max(abs(p.x),abs(p.y)));}
float radiusAt(float s,float pf,float warm){
  float spread=.045+.12*(1.-pf);
  return R0*(1.-.07*pf*smoothstep(0.,40.,s)-.42*warm*smoothstep(0.,80.,s))+spread*max(s,0.);
}
void main(){
  vec2 vb=viewOf(gl_FragCoord.xy);
  Scene S=sceneOf(vb);
  vec3 V=S.V;
  float sE=uCam.z;
  float cE=uCam.w;
  float tanE=sE/cE;
  float T=uTime;
  float pc=clamp(uPc,0.,1.);
  float pf=pc;
  float warm=1.-clamp(uHue,0.,1.);
  float glow=uGlow;
  float dith=hash12(gl_FragCoord.xy);
  vec3 col=vec3(0.);
  vec3 g0=S.g0;
  vec3 e0=S.e0;
  float u=S.u;
  float z0=S.z0;
  float s0=S.s0;
  vec3 hit=S.hit;
  float rho=length(hit.xy);
  vec2 dirH=hit.xy/max(rho,1e-3);

  float tongue=fbm2(vec2(u*.07,s0*.06-T*8.));
  float reach=uReach*(1.+(tongue-.5)*.55*warm);
  float rag=1.+1.6*warm;
  float lam=29.+7.*pf;
  float v0=19.+6.*pf;
  float cellOn=smoothstep(.4,.95,pf);

  if((glow>.0004||uVent>.0004)&&abs(u)<RB){
    float e=fbm2(vec2(u*.06+7.,s0*.03-T*4.6));
    float e2=fbm2(vec2(u*.16-3.,s0*.08-T*7.3));
    float streak=.86+.3*fbm2(vec2(u*.22,s0*.012-T*9.));
    float flick=(.94+.06*sin(T*97.+s0*.23))*(1.+uPre*warm*(tongue-.45)*.9);
    float mist=fbm2(vec2(u*.035+.4*T,s0*.022-T*.7));
    float halfChord=sqrt(max(RB*RB-u*u,0.))/cE;
    float ta=max(S.tAirE,-halfChord);
    float tb=min((ZE+2.-z0)/sE,halfChord);
    float dt=max(tb-ta,0.)/28.;
    vec3 sum=vec3(0.);
    vec3 cold=vec3(0.);
    for(int i=0;i<28;i++){
      float t=ta+(float(i)+dith)*dt;
      vec3 p=e0+t*V;
      float s=ZE-p.z;
      float r=length(p.xy);
      float keep=(1.-smoothstep(RB*.8,RB,r))*smoothstep(-.5,4.,s);
      float Rv=radiusAt(s,pf,warm);
      float Re=Rv*(1.+(e-.5)*.42*rag*smoothstep(4.,120.,s)+(e2-.5)*.1*rag*smoothstep(0.,40.,s));
      float rn=r/Re;
      float fade=(1.-smoothstep(reach-46.,reach,s))*keep;
      vec3 violet=mix(vec3(.86,.44,1.),vec3(1.,.5,.62),smoothstep(0.,150.,s)*.7);
      vec3 ember=mix(vec3(1.,.36,.07),vec3(1.,.7,.32),tongue);
      vec3 bodyCol=mix(violet,ember,warm);
      float fill=smoothstep(1.06,.72,rn);
      float wBody=dt*cE/(2.*Re);
      sum+=bodyCol*fill*wBody*(.26+.3*exp(-max(s,0.)/110.))*streak*flick*fade*2.;
      sum+=bodyCol*exp(-rn*rn*2.)*(dt*cE/(Re*1.25))*.22*fade;
      float rc=Rv*.34;
      sum+=mix(vec3(1.,.74,.9),vec3(1.,.8,.45),warm)*exp(-(r*r)/(rc*rc))*(dt*cE/(rc*1.772))*.34*(1.-.5*smoothstep(PL-30.,PL+10.,s))*fade;
      float rb=Rv*.62;
      sum+=mix(vec3(1.,.9,.76),vec3(1.,.78,.46),warm)*exp(-(r*r)/(rb*rb))*exp(-max(s,0.)/24.)*(dt*cE/(rb*1.772))*1.6*keep;
      float sw=Re*.24;
      float shell=exp(-pow((r-Re*.9)/sw,2.))*smoothstep(8.,150.,s)*(dt*cE/(sw*3.545));
      sum+=vec3(1.,.42,.12)*shell*.8*(.35+1.1*e)*fade;
      sum+=vec3(1.,.8,.52)*smoothstep(PL-30.,PL+4.,s)*fill*wBody*.8*fade;
      for(int c=0;c<4;c++){
        float fc=float(c);
        float vc=v0+fc*lam+sin(T*47.+fc*2.3)*.6;
        float Rc=R0*(1.-.07*pf)+(.045+.12*(1.-pf))*vc;
        float amp=exp(-fc*.28)*cellOn*(1.-smoothstep(reach-70.,reach-10.,vc))*(1.-smoothstep(PL-24.,PL-6.,vc))*keep;
        float rm=Rc*.33;
        float ph=(s-vc)/(lam*.62);
        float taper=rm*(1.06-clamp(ph,0.,1.)*.8)+.6;
        float bead=exp(-pow(r/taper,2.)*2.)*exp(-max(ph,0.)*2.2)*smoothstep(-.16,.02,ph)*(1.-smoothstep(.7,1.,ph));
        sum+=vec3(1.,.82,.46)*bead*(dt*cE/(taper*1.25))*2.1*amp;
        float d=r/(Rc*.9)+abs(s-vc+lam*.08)/(lam*.5);
        sum+=vec3(1.,.5,.64)*pow(clamp(1.-d,0.,1.),2.2)*(dt*cE/(Rc*.9*.62))*1.05*amp;
      }
      float sigma=R0*(.85+max(s,0.)*.012);
      cold+=vec3(.5,.56,.64)*exp(-(r*r)/(sigma*sigma))*(dt*cE/(sigma*1.772))*smoothstep(0.,16.,s)*(1.-smoothstep(50.,170.,s))*keep;
    }
    col+=sum*glow;
    col+=cold*mist*uVent*.62;
  }

  if(glow>.0004){
    float sh=radiusAt(clamp(s0,0.,PL),pf,warm)*2.2;
    float span=2.6*sh/cE;
    float h0=max(S.tAirE,-span);
    float dh=max(span-h0,0.)/8.;
    float halo=0.;
    for(int i=0;i<8;i++){
      float t=h0+(float(i)+dith)*dh;
      float z=z0+t*sE;
      float rr=u*u+t*t*cE*cE;
      halo+=exp(-rr/(sh*sh))*exp(-max(ZE-z,0.)/240.)*smoothstep(0.,30.,z)*smoothstep(ZE+25.,ZE-15.,z);
    }
    col+=mix(vec3(.9,.42,.62),vec3(1.,.45,.16),warm)*halo*(dh*cE/(sh*1.772))*.16*glow;
  }
  for(int c=0;c<4;c++){
    float fc=float(c);
    float vc=v0+fc*lam+sin(T*47.+fc*2.3)*.6;
    float Rc=R0*(1.-.07*pf)+(.045+.12*(1.-pf))*vc;
    float amp=exp(-fc*.28)*cellOn*(1.-smoothstep(reach-70.,reach-10.,vc))*(1.-smoothstep(PL-24.,PL-6.,vc));
    float rm=Rc*.33;
    float q=length(vec2(u/rm,(s0-vc)/(rm*tanE+1.2)));
    col+=vec3(1.,.98,.9)*exp(-q*q*2.4)*2.6*amp*glow;
  }

  float dist=S.dist;
  col+=vec3(1.,.84,.64)*uFlash*(exp(-pow(dist/120.,2.))*.36*beyond(S.tAirE,S.tc,120.)+exp(-dist/30.)*1.5*beyond(S.tAirE,S.tc,30.));
  col+=shockOf(dist,S.tc,S.tAirE,e0,V,0.);

  float floorSeen=S.tCol>S.tLow?0.:1.;
  float deck=onDeck(hit.xy)*floorSeen;
  vec3 tube=hit-vec3(dirH*68.,6.4);
  float tubeLit=max(dot(normalize(tube),normalize(vec3(-dirH*68.,26.))),0.);
  float facing=mix(1.,.15+1.3*tubeLit,S.ring);
  float splash=uSplash*pf;
  if(splash>.0004||uRingA>.0004){
    float flow=fbm3(vec3(dirH*2.4,rho*.035-T*3.8));
    float flow2=noise3(vec3(dirH*5.1+9.,rho*.07-T*6.1));
    float reachS=56.+80.*splash;
    float sheet=exp(-pow(rho/reachS,1.5))*deck*facing;
    vec3 hot=mix(vec3(1.,.38,.1),vec3(1.,.82,.55),exp(-rho/26.));
    col+=hot*sheet*(.26+.56*flow+.22*flow2)*splash*.62;
    col+=vec3(1.,.88,.7)*exp(-pow(rho/40.,2.))*splash*.9*floorSeen;
    float dust=noise3(vec3(dirH*7.,rho*.05));
    float gw=4.+uRingR*.034;
    col+=vec3(1.,.8,.6)*exp(-pow((rho-uRingR)/gw,2.))*(.45+dust)*deck*facing*uRingA*.5;
    if(splash>.0004){
      float tS=(70.-g0.z)/sE;
      float dS=max(tS-S.tAir,0.)/10.;
      float curtain=0.;
      for(int i=0;i<10;i++){
        vec3 p=g0+(S.tAir+(float(i)+dith)*dS)*V;
        float r=length(p.xy);
        float h=max(p.z-ground(r),0.);
        curtain+=exp(-pow((r-reachS*.8)/(reachS*.34),2.))*exp(-h/26.)*onDeck(p.xy)*dS*sE/26.;
      }
      float lick=fbm2(vec2(u*.05+T*.3,z0*.06-T*1.4));
      col+=vec3(1.,.46,.16)*curtain*lick*.55*splash;
    }
  }

  col+=steamOf(g0,V,S.tAir,u,z0,pf,T,0.);

  if(uPop>.0004){
    vec3 Cp=vec3(0.,0.,ZE-uPopR*.55);
    float tp=dot(Cp-e0,V);
    float pd=length(e0+tp*V-Cp);
    float pn=fbm2(vec2(u*.045,s0*.045-T*2.4));
    col+=vec3(1.,.46,.15)*exp(-pow(pd/uPopR,2.))*(.55+.7*pn)*smoothstep(ZE+24.,ZE-12.,z0)*beyond(S.tAirE,tp,uPopR)*uPop*.95;
  }

  gl_FragColor=inkOf(col);
}`;

const VEIL = `${COMMON}
void main(){
  vec2 vb=viewOf(gl_FragCoord.xy);
  Scene S=sceneOf(vb);
  float pf=clamp(uPc,0.,1.);
  vec3 col=steamOf(S.g0,S.V,S.tAir,S.u,S.z0,pf,uTime,1.);
  col+=shockOf(S.dist,S.tc,S.tAirE,S.e0,S.V,1.);
  gl_FragColor=inkOf(col);
}`;

const SHARED = ["uJit", "uPc", "uHue", "uSmoke", "uVent", "uShockR", "uShockA", "uLight"];
const layer = glLayer({
  canvas,
  fragment: PLUME,
  view: [D.W, D.H],
  camera: D.camera,
  uniforms: [...SHARED, "uGlow", "uPre", "uReach", "uSplash", "uFlash", "uRingR", "uRingA", "uPop", "uPopR"],
});
const veil = layer
  ? glLayer({
      canvas: veilCanvas,
      fragment: VEIL,
      view: [D.W, D.H],
      camera: D.camera,
      uniforms: SHARED,
    })
  : null;
if (layer) stage.setAttribute("data-gl", "");
const LIGHT = document.body.dataset.theme === "light" || root.closest('[data-theme="light"]') ? 1 : 0;

let lastKey = "";
function paintPlume(values, active, veiled) {
  if (!layer) return;
  if (!active) {
    layer.clear();
    if (veil) veil.clear();
    lastKey = "";
    return;
  }
  const time = still.matches ? 0.8 : clock;
  const key = still.matches ? JSON.stringify(values) + veiled : "";
  if (key && key === lastKey) return;
  lastKey = key;
  layer.draw(values, time);
  if (!veil) return;
  if (veiled) veil.draw(values, time);
  else veil.clear();
}

function announce(phase) {
  if (burn.phase === phase) return;
  burn.phase = phase;
  if (live) live.textContent = phase;
}

function fireState(state) {
  if (state) fireButton.dataset.state = state;
  else delete fireButton.dataset.state;
}

function ignite(fromTour = false) {
  if (burn.on) return;
  setApart(false);
  select(null);
  burn.on = true;
  describe();
  burn.armed = true;
  burn.tour = fromTour;
  burn.t = 0;
  burn.stopping = -1;
  burn.glowStop = null;
  burn.popped = false;
  burn.stopAt = fromTour ? MAIN + 4.2 : MAIN + STEADY;
  fireState("armed");
  fireLabel.textContent = "Shut down";
  run();
}

function shutdown() {
  if (!burn.on || burn.stopping >= 0) return;
  burn.stopping = burn.t;
}

function pcTarget() {
  if (!burn.on || burn.armed || burn.stopping >= 0) return 0;
  if (burn.t >= MAIN) return 1;
  if (burn.t >= VENT) return PREBURNER_PC;
  return 0;
}

function stepBurn(dt, calm) {
  if (burn.on && burn.armed && IDS.every((id) => piece[id].x < 0.002 && !piece[id].pending)) {
    burn.armed = false;
    fireState("on");
    if (calm) burn.t = MAIN + 0.5;
  }
  const before = burn.t;
  if (burn.on && !burn.armed) burn.t += dt;
  const t = burn.t;
  if (burn.on && burn.stopping < 0 && t >= burn.stopAt) burn.stopping = t;
  const lit = burn.on && !burn.armed && burn.stopping < 0;
  if (lit && t >= MAIN && before < MAIN && !calm) burn.mainAt = clock;
  const target = pcTarget();
  if (calm) {
    burn.pc = target;
    burn.pcRate = 0;
  } else {
    const falling = burn.stopping >= 0;
    const stiff = falling ? 16 : target > PREBURNER_PC ? 20 : 64;
    const drag = falling ? 8.2 : 2 * Math.sqrt(stiff);
    for (let index = 0; index < 4; index++) {
      const h = dt / 4;
      burn.pcRate += ((target - burn.pc) * stiff - burn.pcRate * drag) * h;
      burn.pc = clamp(burn.pc + burn.pcRate * h, 0, 1);
    }
  }
  settle(burn.hue, lit && burn.pc > 0.2 ? 1 : 0, dt, lit ? 0.32 : 0.5, calm);
  const onset = smooth(0, 0.1, burn.pc);
  let glow = onset * (1.15 - 0.15 * burn.hue.x);
  if (burn.stopping >= 0 && !calm) {
    if (!burn.glowStop) burn.glowStop = { glow: burn.lastGlow ?? glow, onset: Math.max(onset, 1e-3), pc: Math.max(burn.pc, 1e-3) };
    const stop = burn.glowStop;
    glow = Math.min(stop.glow, stop.glow * Math.min(1, onset / stop.onset) * Math.sqrt(Math.min(1, burn.pc / stop.pc)));
  }
  if (!burn.on) glow = 0;
  burn.lastGlow = glow;
  settle(burn.pre, lit && t > VENT && t < MAIN + 0.1 ? 1 : 0, dt, lit && t < MAIN ? 0.06 : 0.12, calm);
  settle(burn.vent, lit && t < MAIN ? 1 : 0, dt, lit && t < MAIN ? 0.16 : 0.24, calm);
  settle(burn.reach, 72 * smooth(0, 0.12, burn.pc) + (LONGEST - 72) * smooth(0.16, 0.75, burn.pc), dt, burn.stopping >= 0 ? 0.12 : 0.07, calm);
  settle(burn.splash, smooth(0.35, 0.9, burn.pc) * smooth(D.plumeLength - 10, D.plumeLength + 40, burn.reach.x), dt, 0.16, calm);
  settle(burn.smoke, lit && t > MAIN + 0.4 ? 1 : 0, dt, lit ? 0.9 : 1.8, calm);
  if (burn.on && burn.stopping >= 0 && burn.pc < 0.2 && !burn.popped && !calm) {
    burn.popAt = clock;
    burn.popped = true;
  }
  if (burn.on && burn.stopping >= 0 && burn.pc < 0.003 && Math.abs(burn.pcRate) < 0.01 && t - burn.stopping > 0.9) {
    burn.on = false;
    burn.t = -1;
    burn.pc = 0;
    burn.pcRate = 0;
    burn.glowStop = null;
    fireState("");
    fireLabel.textContent = "Ignite";
    announce("cold");
    describe();
    if (burn.tour) tourClock = 0;
  }

  const sinceMain = clock - burn.mainAt;
  const sincePop = burn.popAt >= 0 ? clock - burn.popAt : -1;
  const flash = calm ? 0 : burst(sinceMain, 0.08, 0.13);
  const shockA = calm ? 0 : burst(sinceMain, 0.05, 0.12);
  const ringA = calm ? 0 : burst(sinceMain - 0.08, 0.08, 0.16);
  const pop = calm || sincePop < 0 ? 0 : burst(sincePop, 0.09, 0.2);
  const shake = calm ? 0 : 3.2 * burst(sinceMain, 0.05, 0.12);
  const hum = calm ? 0 : 0.32 * burn.pc * smooth(0.02, 0.12, burn.pc);
  jitter = [Math.sin(clock * 91) * hum + Math.sin(clock * 53) * shake, Math.cos(clock * 77) * hum * 0.7 + Math.cos(clock * 61) * shake];

  const values = {
    uJit: jitter,
    uPc: burn.pc,
    uHue: burn.hue.x,
    uGlow: glow,
    uLight: LIGHT,
    uPre: burn.pre.x,
    uVent: burn.vent.x,
    uSmoke: burn.smoke.x,
    uReach: burn.reach.x,
    uSplash: burn.splash.x,
    uFlash: flash,
    uShockR: 26 + 900 * Math.max(0, sinceMain),
    uShockA: shockA,
    uRingR: 600 * Math.max(0, sinceMain - 0.08),
    uRingA: ringA,
    uPop: pop,
    uPopR: 24 + 70 * (1 - Math.exp(-Math.max(0, sincePop) / 0.25)),
  };
  const active = burn.pc > 1e-3 || burn.pre.x > 1e-3 || burn.vent.x > 1e-3 || burn.smoke.x > 1e-3 || flash > 1e-3 || shockA > 1e-3 || ringA > 1e-3 || pop > 1e-3 || (sinceMain > 0 && sinceMain < 0.6);
  paintPlume(values, active, burn.smoke.x > 1e-3 || burn.vent.x > 1e-3 || shockA > 1e-3);

  const rim = clamp(burn.pc * 0.85 + burn.pre.x * 0.45 * smooth(0, 0.05, burn.pc) + flash * 0.6 + pop * 0.7, 0, 1);
  stage.style.setProperty("--rim", rim.toFixed(3));
  stage.style.setProperty("--deck-glow", clamp(burn.pc * 0.9 * burn.splash.x + flash * 0.5 + burn.pre.x * 0.12 * smooth(0, 0.05, burn.pc) + pop * 0.25, 0, 1).toFixed(3));
  flashVeil.style.opacity = (flash * 0.32).toFixed(3);
  stage.style.transform = shake > 0.01 ? `translate(${(Math.sin(clock * 47) * shake * 0.5).toFixed(2)}px, ${(Math.cos(clock * 59) * shake * 0.5).toFixed(2)}px)` : "";

  if (burn.on) {
    const bar = fmt(burn.pc * D.chamberBar);
    const thrust = fmt(Math.max(0, D.vacuumTf * burn.pc - D.backTf));
    if (burn.armed) {
      say("closing up · arming");
      announce("arming");
    } else if (burn.stopping >= 0) {
      say(burn.pc > 0.01 ? `shutdown · ${bar} bar` : "shutdown · purging");
      announce("shutdown");
    } else if (t < VENT) {
      say("chill-down · venting");
      announce("chill-down, venting");
    } else if (t < MAIN) {
      say(`spin-up · preburners lit · ${bar} bar`);
      announce("preburners lit");
    } else {
      say(`Pc ${bar} bar · ${thrust} tf`);
      announce("main stage");
    }
  }
  return burn.on || active;
}

const TOUR_STEP = 1.5;
function tourAt(time) {
  const apartFrom = 0.4;
  const listFrom = apartFrom + 0.9;
  const listTo = listFrom + D.order.length * TOUR_STEP;
  const fire = listTo + 1.4;
  if (time < apartFrom) return { apart: false, part: null, fire: false };
  if (time < listFrom) return { apart: true, part: null, fire: false };
  if (time < listTo) return { apart: true, part: D.order[Math.floor((time - listFrom) / TOUR_STEP)], fire: false };
  if (time < fire) return { apart: false, part: null, fire: false };
  return { apart: false, part: null, fire: true };
}

function quietTour() {
  touring = false;
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (inside || burn.on) return quietTour();
    touring = !still.matches;
    tourClock = -0.6;
    run();
  }, 3600);
}

function idleText() {
  if (selected) return D.pieces[selected].say;
  const moving = IDS.some((id) => Math.abs(piece[id].x - piece[id].target) > 0.002 || piece[id].pending);
  if (moving) return apart ? "taking apart" : "closing up";
  return apart ? "apart · 11 assemblies" : "1,630 kg · cold";
}

function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  clock += dt;
  const calm = still.matches;
  if (touring && !burn.on) {
    tourClock += dt;
    const step = tourAt(tourClock);
    setApart(step.apart);
    select(step.part);
    if (step.fire) ignite(true);
  }
  let moving = false;
  for (const id of IDS) if (steerSpring(piece[id], dt, calm)) moving = true;
  const burning = stepBurn(dt, calm);
  place();
  if (!burn.on) say(idleText());
  frame = visible && (moving || burning || touring) ? requestAnimationFrame(tick) : 0;
}

function run() {
  if (!frame && visible) {
    last = 0;
    frame = requestAnimationFrame(tick);
  }
}

new IntersectionObserver(
  (entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) run();
  },
  { rootMargin: "120px 0px" },
).observe(stage);

function pieceAt(event) {
  const hit = document.elementFromPoint(event.clientX, event.clientY);
  const item = hit && hit.closest ? hit.closest(".it") : null;
  return item ? item.dataset.piece : null;
}

stage.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;
  inside = true;
  clearTimeout(leaveTimer);
  quietTour();
  if (burn.on) return;
  setApart(true);
  select(pieceAt(event));
  run();
});

stage.addEventListener("pointerleave", () => {
  inside = false;
  clearTimeout(leaveTimer);
  leaveTimer = setTimeout(() => {
    if (inside) return;
    select(null);
    setApart(false);
  }, 260);
});

stage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || burn.on) return;
  quietTour();
  const id = pieceAt(event);
  if (!id || id === "stand") {
    select(null);
    setApart(!apart);
  } else {
    setApart(true);
    select(id);
  }
  run();
});

fireButton.addEventListener("click", () => {
  quietTour();
  if (burn.on) shutdown();
  else ignite(false);
  run();
});

partButtons.forEach((button) => {
  const show = () => {
    if (burn.on) return;
    quietTour();
    clearTimeout(leaveTimer);
    setApart(true);
    select(button.dataset.part);
    run();
  };
  const hide = () => {
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      if (inside || partButtons.some((other) => other.matches(":hover, :focus-visible"))) return;
      select(null);
      setApart(false);
    }, 260);
  };
  button.addEventListener("pointerenter", show);
  button.addEventListener("focus", show);
  button.addEventListener("pointerleave", hide);
  button.addEventListener("blur", hide);
  button.addEventListener("click", show);
});

stage.addEventListener("keydown", (event) => {
  const index = selected ? D.order.indexOf(selected) : -1;
  let next = null;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(D.order.length - 1, index + 1);
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, index - 1);
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = D.order.length - 1;
  else if (event.key === "Escape") {
    event.preventDefault();
    quietTour();
    if (burn.on) shutdown();
    select(null);
    setApart(false);
    run();
    return;
  } else if (event.key === "i" || event.key === "I" || event.key === "Enter") {
    event.preventDefault();
    quietTour();
    if (burn.on) shutdown();
    else ignite(false);
    run();
    return;
  } else if (event.key === " ") {
    event.preventDefault();
    quietTour();
    if (!burn.on) setApart(!apart);
    if (!apart) select(null);
    run();
    return;
  }
  if (next === null || burn.on) return;
  event.preventDefault();
  quietTour();
  setApart(true);
  select(D.order[next]);
  run();
});

if (still.matches) touring = false;
const narrow = matchMedia("(hover: none), (max-width: 480px)");
const hint = root.querySelector(".rp-hint");
const wording = () => hint && (hint.textContent = narrow.matches ? "Tap to take apart" : "Hover the engine to take it apart");
wording();
narrow.addEventListener("change", wording);
window.addEventListener("resize", () => {
  lastKey = "";
  run();
});
place();
say(idleText());
```

### examples/raptor-engine/raptor.css

```css
.rp {
  --rp-blend: screen;
  --rp-button-hover: #232323;
  --rp-button-ring: #ffffff14;
  --rp-part-ring: #ffffff10;
  --rp-part-hover: #ffffff0a;
  --rp-lamp-off: #4a4a4a;
  --rp-lamp-on: #ff8a3c;
  --rp-lamp-glow: #ff7a2a88;
  --rp-lamp-armed: #ffcf6a;
  --rp-rim: #ffb46e;
  --rp-rim-soft: #ff8a3c;
  --rp-rim-soft-share: 0.45;
  --rp-flash-0: #fff4e6;
  --rp-flash-1: #ffd2a066;
  --rp-flash-2: #ff9a5a22;
  --rp-flash-3: #ff9a5a00;
  --rp-deck-0: #ffcf98;
  --rp-deck-1: #ff8a3abf;
  --rp-deck-2: #b34a1247;
  --rp-deck-3: #5a220800;
  --rp-deck-share: 1;
}

[data-theme="light"] .rp {
  --rp-blend: normal;
  --rp-button-hover: #f0f0ed;
  --rp-button-ring: #0000001a;
  --rp-part-ring: #00000014;
  --rp-part-hover: #0000000a;
  --rp-lamp-off: #c4c4c4;
  --rp-lamp-on: #d9480f;
  --rp-lamp-glow: #d9480f55;
  --rp-lamp-armed: #c99400;
  --rp-rim: #c2410c;
  --rp-rim-soft: #ea580c;
  --rp-rim-soft-share: 0.25;
  --rp-flash-0: #ffd9b0;
  --rp-flash-1: #ffb07a44;
  --rp-flash-2: #ff8a4a14;
  --rp-flash-3: #ff8a4a00;
  --rp-deck-0: #c2410c;
  --rp-deck-1: #ea580c8c;
  --rp-deck-2: #f9731633;
  --rp-deck-3: #f9731600;
  --rp-deck-share: 0.45;
}

.rp .iso-plate {
  padding: 52px 24px 64px;
  overflow: hidden;
}

.rp-stage {
  position: relative;
  border-radius: 10px;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
  will-change: transform;
}

.rp-stage:focus-visible {
  outline: 1px solid var(--anatomy-muted);
  outline-offset: 6px;
}

.rp-stage > svg,
.rp-stage > canvas,
.rp-stage > div {
  display: block;
  width: 100%;
  height: auto;
}

.rp-front,
.rp-plume,
.rp-glow,
.rp-veil,
.rp-flash {
  position: absolute;
  inset: 0;
  height: 100% !important;
}

.rp-plume,
.rp-glow,
.rp-veil,
.rp-flash {
  pointer-events: none;
}

.rp-plume,
.rp-glow,
.rp-veil {
  mix-blend-mode: var(--rp-blend);
}

.rp-glow {
  overflow: visible;
}

.rp-front {
  pointer-events: none;
  overflow: visible;
}

.rp-front .it {
  pointer-events: visiblePainted;
}

.rp-flash {
  opacity: 0;
  mix-blend-mode: var(--rp-blend);
  background: radial-gradient(circle closest-side at var(--gx) var(--gy), var(--rp-flash-0) 0%, var(--rp-flash-1) 24%, var(--rp-flash-2) 56%, var(--rp-flash-3) 100%);
}

.rp-shadow {
  opacity: 0.45;
}

.tb-body {
  fill: var(--anatomy-shade-2);
  stroke: none;
}

.tb-shine {
  fill: var(--anatomy-top);
  stroke: none;
}

.tb-shade {
  fill: var(--anatomy-shade-0);
  stroke: none;
}

.rp-stage[data-focus] .it:not([data-on]):not([data-piece="stand"]) {
  --anatomy-hi: var(--anatomy-mid);
  --anatomy-mid: var(--anatomy-lo);
}

.rp-stage[data-focus] .it[data-piece="stand"] {
  --anatomy-mid: var(--anatomy-lo);
}

.it[data-on] {
  --anatomy-hi: var(--anatomy-lit);
  --anatomy-mid: var(--anatomy-hi);
}

.it[data-on] .iso-top,
.it[data-on] .tb-shine {
  fill: var(--anatomy-lit-top);
}

.it[data-on] .iso-shade,
.it[data-on] .tb-body {
  fill: var(--anatomy-lit-shade);
}

.it[data-on] [data-seamless] > .iso-shade {
  stroke: var(--anatomy-lit-shade);
}

.it[data-on] [data-seamless] > .iso-top {
  stroke: var(--anatomy-lit-top);
}

.rp-controls {
  position: absolute;
  left: 20px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--anatomy-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--anatomy-muted);
}

.rp-fire {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  padding: 0 13px 0 11px;
  border: 0;
  border-radius: 999px;
  background: var(--anatomy-face);
  color: var(--anatomy-strong);
  font: inherit;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--rp-button-ring);
  transition: background 200ms var(--anatomy-ease), color 200ms var(--anatomy-ease), transform 160ms var(--anatomy-ease);
}

.rp-fire:hover {
  background: var(--rp-button-hover);
}

.rp-fire:active {
  transform: scale(0.97);
}

.rp-fire:focus-visible {
  outline: 1px solid var(--anatomy-muted);
  outline-offset: 3px;
}

.rp-lamp {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rp-lamp-off);
  box-shadow: 0 0 0 0 transparent;
  transition: background 240ms var(--anatomy-ease), box-shadow 240ms var(--anatomy-ease);
}

.rp-fire[data-state="on"] .rp-lamp {
  background: var(--rp-lamp-on);
  box-shadow: 0 0 10px 2px var(--rp-lamp-glow);
}

.rp-fire[data-state="armed"] .rp-lamp {
  background: var(--rp-lamp-armed);
  box-shadow: 0 0 8px 1px var(--rp-lamp-glow);
}

.rp-parts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.rp-part {
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  padding: 5px 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--anatomy-muted);
  font: 12.5px/1.3 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--rp-part-ring);
  transition: color 160ms var(--anatomy-ease), background 160ms var(--anatomy-ease);
}

.rp-part:hover,
.rp-part:focus-visible,
.rp-part[data-on] {
  color: var(--anatomy-strong);
  background: var(--rp-part-hover);
  outline: none;
}

.rp-num {
  font-family: var(--anatomy-mono);
  font-size: 10px;
  color: var(--anatomy-muted);
}

@media (max-width: 640px) {
  .rp .iso-plate {
    padding: 48px 8px 88px;
  }

  .rp .iso-plate-corner[data-corner="readout"] {
    bottom: 46px;
    right: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .rp-stage[data-focus] ~ .rp-controls .rp-hint {
    visibility: hidden;
  }

  .rp-controls {
    left: 14px;
    bottom: 14px;
    gap: 10px;
    max-width: calc(100% - 28px);
    flex-wrap: wrap;
  }

  .rp-hint {
    font-size: 9.5px;
    letter-spacing: 0.06em;
    line-height: 1.3;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rp * {
    transition: none !important;
  }
}

.rp-live {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.rp-rim {
  fill: none;
  stroke: var(--rp-rim);
  stroke-width: 1.3;
  stroke-linecap: round;
  opacity: var(--rim, 0);
  pointer-events: none;
}

.iso-svg .rp-rim-soft {
  stroke: var(--rp-rim-soft);
  stroke-width: 7;
  vector-effect: none;
  filter: blur(4px);
  opacity: calc(var(--rim, 0) * var(--rp-rim-soft-share));
}

.rp-deckglow {
  opacity: calc(var(--deck-glow, 0) * var(--rp-deck-share));
  mix-blend-mode: var(--rp-blend);
  pointer-events: none;
}

.rp-stop-0 {
  stop-color: var(--rp-deck-0);
}

.rp-stop-1 {
  stop-color: var(--rp-deck-1);
}

.rp-stop-2 {
  stop-color: var(--rp-deck-2);
}

.rp-stop-3 {
  stop-color: var(--rp-deck-3);
}

.rp-void {
  fill: var(--anatomy-shade-0);
  stroke: none;
}
```

### examples/raptor-engine/sheet.mjs

```js
const piece = (id) => `.it[data-piece="${id}"]`;
const engine = { view: "apart", layers: [1], hide: ["stand"] };

export default {
  page: "raptor-engine-light.html",
  out: "raptor-engine",
  layers: ".rp-stage > svg.rp-back, .rp-stage > svg.rp-front",
  rasterSelector: ".rp-stage",
  strip: [".rp-deckglow"],
  views: {
    rest: {},
    apart: { actions: [["key", " "], ["wait", 2500]], reset: [["key", " "], ["wait", 2500]] },
    firing: { actions: [["key", "i"], ["wait", 3500]], raster: { region: [250, 150, 432, 530] }, reset: [["key", "Escape"], ["wait", 2500]] },
  },

  name: "Raptor 2",
  title: "Raptor 2: how a rocket engine works",
  number: "AN-001",
  tagline: "Full-flow staged combustion",
  question: "How does a rocket engine work?",
  lead: "Two very cold liquids, liquid oxygen and methane, are pumped up to 300 bar. A little of each burns in two small preburners whose hot gas spins the pumps. Then both hot gases meet in the main chamber, and the bell nozzle turns that pressure into 230 tonnes of thrust.",
  quote: "Every drop passes through a turbine before it burns",
  numbers: [
    ["230", "tf", "thrust at sea level"],
    ["300", "bar", "main chamber pressure"],
    ["3.6", ": 1", "oxygen to methane, by mass"],
    ["1,630", "kg", "dry mass"],
    ["1.3", "m", "nozzle exit"],
  ],
  spec: [
    ["Cycle", "Full-flow staged combustion"],
    ["Propellants", "LOX / methane"],
    ["Mixture", "3.6 : 1"],
    ["Chamber", "300 bar"],
    ["Thrust", "230 tf, sea level"],
    ["Exit", "1.3 m"],
    ["Dry mass", "1,630 kg"],
  ],
  why: {
    title: "Why full flow?",
    text: "In most engines only part of the propellant drives the turbines. In a full-flow engine every drop passes through one, so each turbine can run cooler for the same power, and the two gases meet already hot, so the main chamber needs no igniter.",
  },

  parts: [
    { id: "gimbal", name: "Gimbal and thrust puck", say: "Carries 230 tf into the stand and lets the engine steer.", select: piece("gimbal") },
    { id: "otp", name: "Oxygen turbopump", say: "Spun by oxygen-rich gas; raises the oxygen to chamber pressure.", select: piece("otp") },
    { id: "orpb", name: "Oxygen-rich preburner", say: "All the oxygen, a little methane: hot gas for the oxygen turbine.", select: piece("orpb") },
    { id: "lox", name: "Oxygen duct and main valve", say: "Carries liquid oxygen from the pump to the preburner.", select: piece("lox") },
    { id: "controller", name: "Engine controller and harness", say: "Opens the valves, reads the sensors, runs the start.", select: piece("controller"), at: [338, 262] },
    { id: "chamber", name: "Injector and main chamber", say: "Both hot gases meet and burn at 300 bar. No igniter of its own.", select: piece("chamber") },
    { id: "hotgas", name: "Hot-gas manifold", say: "Brings the fuel-rich gas round to the injector.", select: piece("hotgas") },
    { id: "ftp", name: "Methane turbopump and fuel-rich preburner", say: "All the methane, a little oxygen: hot gas for the methane turbine.", select: piece("ftp") },
    { id: "downcomer", name: "Downcomer and main fuel valve", say: "Sends methane down to the nozzle's cooling jacket.", select: piece("downcomer"), at: [523, 480] },
    { id: "plumbing", name: "Plumbing", say: "Sense lines into a block, plus feed, purge and igniter lines.", select: piece("plumbing"), at: [390, 302] },
    { id: "nozzle", name: "Nozzle", say: "A 1.3 m bell, cooled by the methane running through its wall.", select: piece("nozzle") },
    { id: "stand", select: piece("stand") },
  ],

  main: { ...engine, crop: [272, 52, 420, 664] },
  inset: { label: "Assembled", view: "rest", crop: [150, 10, 632, 880] },
  steps: [
    { ...engine, title: "Pumps raise the pressure", text: "Liquid oxygen at −183 °C and methane at −162 °C each get their own turbopump: oxygen on the centre line, methane on the side.", focus: ["otp", "ftp"] },
    { ...engine, title: "Methane cools the bell", text: "Before it burns, the methane runs down the downcomer and through the wall of the nozzle, carrying the heat away.", focus: ["downcomer", "nozzle"] },
    { ...engine, title: "Preburners spin the pumps", text: "All of the oxygen burns with a little methane, and all of the methane with a little oxygen. Each hot gas drives one turbine.", focus: ["orpb", "ftp"] },
    { ...engine, title: "Hot gases meet", text: "Oxygen-rich gas from above and fuel-rich gas through the manifold burn together at 300 bar. They arrive hot, so nothing has to light them.", focus: ["chamber", "hotgas"] },
    { view: "firing", title: "Thrust", text: "The bell turns the pressure into speed, past the speed of sound. The load cell above the gimbal reads about 230 tf." },
  ],
  assemblies: [
    { ...engine, title: "The oxygen side", text: "The oxygen turbopump sits on the centre line under the gimbal. All of the oxygen goes through it and then through the oxygen-rich preburner below, whose hot gas spins the pump's turbine.", parts: ["otp", "orpb", "lox"] },
    { ...engine, title: "The methane side", text: "The methane turbopump and its fuel-rich preburner hang beside the engine. The downcomer carries methane down to the nozzle's cooling jacket before it burns.", parts: ["ftp", "downcomer", "hotgas"] },
    { ...engine, title: "Chamber and nozzle", text: "The two hot gases meet at the injector and burn at 300\u00a0bar. The 1.3\u00a0m bell turns that pressure into speed and thrust.", parts: ["chamber", "nozzle"] },
    { ...engine, title: "Mount and controls", text: "The gimbal carries 230\u00a0tf into the stand and lets the engine steer. The controller opens the valves in order and reads the sense lines.", parts: ["gimbal", "controller", "plumbing"] },
  ],
  details: [
    { ...engine, title: "Oxygen turbopump", text: "Raises liquid oxygen to chamber pressure, spun by the oxygen-rich gas from the preburner under it.", around: ["otp"], focus: ["otp"] },
    { ...engine, title: "Methane side", text: "The methane pump and its fuel-rich preburner hang beside the engine; all the methane passes through them.", around: ["ftp"], focus: ["ftp"] },
    { ...engine, title: "Engine controller", text: "Opens the valves in order, reads the sense lines and runs the start.", around: ["controller"], focus: ["controller"] },
  ],
};
```

### examples/ripple-tank/build.mjs

```js
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import * as G from "../../kit/lathe.mjs";
import { glCamera } from "../../kit/gl.mjs";
import { tubePieces, tubeSvg } from "../../kit/tube.mjs";
import { kitScript, glScript } from "../../scripts/inline-kit.mjs";
import * as M from "./model.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";
const DEG = Math.PI / 180;

const W = 720;
const H = 730;
const AZIMUTH = 35;
const ELEVATION = 44;

const BASE_H = 16;
const FOOT_H = 7;
const Z_PAPER = 0.3;
const IN = { x: -150, y: -120, w: 300, d: 240, r: 0 };
const OUT = { x: -159, y: -129, w: 318, d: 258, r: 1.5 };
const FRAME = OUT.x + OUT.w - IN.x - IN.w;
const Z = { rail: 193, bed: 202, floor: 206, water: 212, rim: 218, top: 223 };
const LAMP = [0, 0, 612];
const LAMP_R = 1.5;
const SHADOW = (LAMP[2] - Z_PAPER) / (LAMP[2] - Z.bed);
const PAPER_HALF = [Math.ceil((OUT.w / 2) * SHADOW + 3), Math.ceil((OUT.d / 2) * SHADOW + 3)];
const PAPER = { x: -PAPER_HALF[0], y: -PAPER_HALF[1], w: PAPER_HALF[0] * 2, d: PAPER_HALF[1] * 2, r: 1.5 };
const MARGIN = 26;
const BASE = { x: PAPER.x - 58, y: PAPER.y - MARGIN, w: PAPER.w + 58 + MARGIN, d: PAPER.d + MARGIN * 2, r: 12 };
const BEAM_SPREAD = 0.94;
const XS = -70;
const BAR = { x: XS - 4, y: -66, w: 8, d: 132, r: 1 };
const BAR_Z = Z.top + 2;
const BAR_H = 5;
const BEAM = { x: XS - 6, y: OUT.y - 4, w: 12, d: OUT.d + 8, r: 1.2 };
const BEAM_Z = Z.top + 28;
const BEAM_H = 6;
const SPRING_Y = 56;
const BALL_R = 2.6;
const BALL_Z = Z.water + BALL_R - 0.9;
const CONTACT_R = Math.sqrt(BALL_R * BALL_R - (BALL_Z - Z.water) ** 2);
const MOTOR_Z = BAR_Z + BAR_H + 1.6 + 6;
const MOTOR_X = [XS - 10, XS + 8];
const ECCENTRIC_X = XS + 14.6;
const LEG_AT = [IN.w / 2 + 4.5, IN.d / 2 + 4.5];
const LEGS = [
  [LEG_AT[0], LEG_AT[1]],
  [-LEG_AT[0], LEG_AT[1]],
  [LEG_AT[0], -LEG_AT[1]],
  [-LEG_AT[0], -LEG_AT[1]],
];
const LEG_R = 4.2;
const LEG_TOP = Z.rail - 6;
const POST = [172, BASE.y + 12];
const POST_R = 4.5;
const ARM_Z = LAMP[2] + 30;
const POST_TOP = ARM_Z + 16;
const BOX = { x: BASE.x + 8, y: 46, w: 44, d: 80, r: 4 };
const BOX_Z = 2;
const BOX_TOP = BOX_Z + 24;
const KNOB = [BOX.x + 23, BOX.y + 56];
const METER = [BOX.x + 22, BOX.y + 22];
const SWITCH = [BOX.x + 36, BOX.y + 72];
const LED = [BOX.x + 8, BOX.y + 72];
const RANGE = M.RANGE;
const START = { frequency: 16, spacing: 50 };
const BEACH = 9;
const FOAM_PASS = 0.12;

const P = k.fitProjection(
  [...k.boxCorners(BASE, -BASE_H - FOOT_H, 0), [0, 0, ARM_Z + 10], [POST[0] - 6, POST[1] - 6, POST_TOP + 3], [POST[0] + 6, POST[1] + 6, POST_TOP + 3], ...k.boxCorners(BEAM, BEAM_Z, BEAM_Z + BEAM_H)],
  W,
  H,
  { pad: 60, azimuth: AZIMUTH, elevation: ELEVATION },
);
const V = G.viewOf(P);
const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const slab = (plan, z, h, steps = 3, bevel = 0.5) => k.slabOf(plan, z, h, P, steps, bevel);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
const UP = (o) => G.frameOf(o, [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const glassLines = (paths) => Ln(paths.outline + paths.crease, { tone: "faint" });

function vcoil(cx, cy, z0, z1, r, turns) {
  const count = Math.round(turns * 24);
  const back = [];
  const front = [];
  let run = [];
  let near = null;
  for (let index = 0; index <= count; index++) {
    const share = index / count;
    const angle = share * turns * Math.PI * 2;
    const point = at([cx + r * Math.cos(angle), cy + r * Math.sin(angle), z0 + (z1 - z0) * share]);
    const facing = Math.cos(angle) * V[0] + Math.sin(angle) * V[1] > 0;
    if (near === null) near = facing;
    if (facing !== near) {
      run.push(point);
      (near ? front : back).push(k.pathOf(run));
      run = [point];
      near = facing;
      continue;
    }
    run.push(point);
  }
  if (run.length > 1) (near ? front : back).push(k.pathOf(run));
  return { back: back.join(""), front: front.join("") };
}

function sphere(centre, r, style) {
  const profile = [];
  for (let index = 0; index <= 12; index++) {
    const a = -Math.PI / 2 + (index / 12) * Math.PI;
    profile.push([r * Math.sin(a), r * Math.cos(a), 1]);
  }
  return S(G.lathe(profile, UP(centre), P, { steps: 28 }), style);
}

function screwX(centre, r, length, { tone = "mid", ribs = 14 } = {}) {
  const F = G.frameAlong(centre, [1, 0, 0]);
  return (
    S(G.disc(0, length * 0.4, r * 0.45, F, P), { tone }) +
    S(G.disc(length * 0.4, length, r, F, P), { tone }) +
    Ln(G.ribsOf(F, length * 0.4 + 0.3, length - 0.3, r, ribs, P), { tone: "lo" })
  );
}

function cable(points, { r = 1.1, bend = 7, maxLength = 18 } = {}) {
  return tubePieces(G.fillet(points, bend, 8), r, P, { maxLength, spacing: 1.2 });
}

const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P)}"/>`);
const FEET = byDepth([...k.corners(BASE, 28), [BASE.x + BASE.w / 2, BASE.y + 28], [BASE.x + BASE.w / 2, BASE.y + BASE.d - 28], [BASE.x + 28, 0], [BASE.x + BASE.w - 28, 0]]);
for (const [x, y] of FEET) {
  back.push(S(k.cylinder(x, y, 10, -BASE_H - FOOT_H, 2, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 8, -BASE_H - FOOT_H + 2, FOOT_H - 2, P, 28), { tone: "mid" }));
}
back.push(S(k.slabOf(BASE, -BASE_H, BASE_H, P, 8, 1.6), { tone: "mid" }));
back.push(Ln(k.planOutline(k.insetPlan(BASE, 6), 0, P), { tone: "lo" }));
const BASE_SCREWS = k.corners(BASE, 14);
back.push(Ln(BASE_SCREWS.map(([x, y]) => k.ring(x, y, 2.8, 0, P, 16)).join(""), { tone: "lo" }));
back.push(Dots(BASE_SCREWS.map(([x, y]) => at([x, y, 0])), { size: 0.55 }));
const SIDE = k.sideTicks(BASE.y + 26, BASE.y + BASE.d - 26, 10, 5, BASE.x + BASE.w, -2.6, [2.6, 5.2], P, "y");
back.push(Ln(SIDE.minor, { tone: "lo" }), Ln(SIDE.major, { tone: "mid" }));
const STRIP = { x: PAPER.x + 10, y: BASE.y + BASE.d - 18, w: PAPER.w - 20, d: 8, r: 1 };
back.push(S(k.slabOf(STRIP, 0, 0.8, P, 3), { tone: "lo", crease: "none" }));
const TICKS = k.topTicks(STRIP.x + 5, STRIP.x + STRIP.w - 5, 5, 5, STRIP.y + 0.9, 0.8, [2.2, 4.4], P);
back.push(Ln(TICKS.minor, { tone: "lo" }), Ln(TICKS.major, { tone: "mid" }));
back.push(Dots([at([STRIP.x + 2.4, STRIP.y + 4, 0.8]), at([STRIP.x + STRIP.w - 2.4, STRIP.y + 4, 0.8])], { size: 0.45 }));
const LABEL = { x: BASE.x + BASE.w - 20, y: 40, w: 13, d: 92, r: 1.5 };
back.push(S(k.slabOf(LABEL, 0, 1, P, 3), { tone: "mid" }));
back.push(Ln(k.planOutline(k.insetPlan(LABEL, 1.8), 1, P), { tone: "faint" }));
back.push(k.faceTextSvg(k.topMatrix([LABEL.x + 8.4, LABEL.y + LABEL.d - 7], 1, P, "y"), "RIPPLE TANK", { size: 4.6, tone: "lo" }));
back.push(Ln([0, 1].map((row) => k.onTop([[LABEL.x + 3.6 + row * 2.6, LABEL.y + 7], [LABEL.x + 3.6 + row * 2.6, LABEL.y + (row ? 21 : 28)]], 1, P)).join(""), { tone: "lo", free: true }));
back.push(Dots([at([LABEL.x + LABEL.w / 2, LABEL.y + 2.8, 1]), at([LABEL.x + LABEL.w / 2, LABEL.y + LABEL.d - 2.8, 1])], { size: 0.45 }));
back.push(S(k.slabOf(PAPER, 0, Z_PAPER, P, 3), { tone: "lo", flat: true, crease: "none", className: "rt-sheet" }));
for (const [sx, sy] of [
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
]) {
  const cx = (sx > 0 ? PAPER.x + PAPER.w : PAPER.x) - sx * 2;
  const cy = (sy > 0 ? PAPER.y + PAPER.d : PAPER.y) - sy * 2;
  const along = [sx / Math.SQRT2, -sy / Math.SQRT2];
  const across = [sx / Math.SQRT2, sy / Math.SQRT2];
  const ring = [
    [-10, -3.6],
    [10, -3.6],
    [10, 3.6],
    [-10, 3.6],
  ].map(([a, b]) => [cx + along[0] * a + across[0] * b, cy + along[1] * a + across[1] * b]);
  back.push(S(k.extrude(ring, Z_PAPER, 0.2, P), { tone: "faint", flat: true, crease: "none", className: "rt-tape" }));
}

const PATTERN_GEO = { xs: XS, inside: [IN.x, IN.y, IN.x + IN.w, IN.y + IN.d], lamp: LAMP, zWater: Z.water, zPaper: Z_PAPER };
const optics = { magnification: M.magnificationOf(LAMP[2], Z_PAPER, Z.water), caustic: M.causticOf(LAMP[2], Z_PAPER, Z.water, Z.floor, Z.bed) };
const START_PHASE = 0.9;
const startPattern = M.patternOf(M.stateOf(START.frequency, START.spacing, optics), PATTERN_GEO, at, START_PHASE);
const LIFT = (LAMP[2] - Z_PAPER) / (LAMP[2] - Z.water);
const SHADOW_IN = { x: IN.x * LIFT, y: IN.y * LIFT, w: IN.w * LIFT, d: IN.d * LIFT, r: 0 };
back.push(
  `<g class="rt-fallback">${Ln(k.planOutline(SHADOW_IN, Z_PAPER, P), { tone: "faint" })}<path data-part="crests" class="iso-line" data-tone="faint" d="${startPattern.crests}"/><path data-part="nodal" class="iso-line" data-tone="lo" d="${startPattern.nodal}"/></g>`,
);

const mid = [];
const ARM_U = G.unit3([LAMP[0] - POST[0], LAMP[1] - POST[1], 0]);
const ARM_N = [-ARM_U[1], ARM_U[0], 0];
const ARM_LENGTH = Math.hypot(LAMP[0] - POST[0], LAMP[1] - POST[1]);
const FACING = Math.sign(-(ARM_N[0] * V[0] + ARM_N[1] * V[1])) || 1;
const onArm = (a, b, z = 0) => [POST[0] + ARM_U[0] * a + ARM_N[0] * b, POST[1] + ARM_U[1] * a + ARM_N[1] * b, z];
const armRing = (a0, a1, b0, b1) =>
  [
    [a0, b0],
    [a1, b0],
    [a1, b1],
    [a0, b1],
  ].map(([a, b]) => onArm(a, b).slice(0, 2));
const cableFoot = onArm(-16, 0, 1.2);
const LAMP_CABLE_LOW = cable(
  [
    onArm(-6, 0, ARM_Z + 2),
    onArm(-11.5, 0, ARM_Z - 1),
    onArm(-7.6, 0, ARM_Z - 12),
    onArm(-7.6, 0, 12),
    onArm(-14, 0, 5),
    cableFoot,
    [cableFoot[0] + 1, BASE.y + 4, 1.2],
    [cableFoot[0] + 1.4, BASE.y - 2.6, -1.4],
    [cableFoot[0] + 1.6, BASE.y - 3, -12],
  ],
  { r: 1.1, bend: 3, maxLength: 8 },
);
for (const piece of LAMP_CABLE_LOW) {
  if (piece.mid[1] < BASE.y - 0.2) back.splice(1, 0, tubeSvg(piece, { tone: "mid" }));
  else mid.push(tubeSvg(piece, { tone: "mid" }));
}
const postSeg = (z0, z1) => S(k.cylinder(POST[0], POST[1], POST_R, z0, z1 - z0, P, 28), { tone: "mid", crease: "none" });
mid.push(S(k.cylinder(POST[0], POST[1], 9.6, 0, 3.6, P, 40, 0.8), { tone: "mid" }));
mid.push(Dots(G.dotsOf(UP([POST[0], POST[1], 0]), 3.6, 7.6, 6, P, { all: true }), { size: 0.45 }));
mid.push(S(k.cylinder(POST[0], POST[1], 6.4, 3.6, 4.4, P, 28), { tone: "mid" }));
mid.push(postSeg(8, ARM_Z - 6));
mid.push(Ln([140, 280, 420].map((z) => k.sideArc(POST[0], POST[1], POST_R, z, P, 16)).join(""), { tone: "faint" }));

mid.push(S(k.extrude(armRing(-8, 8, -8, 8), ARM_Z - 6, 16, P, { bevel: 0.6 }), { tone: "mid" }));
mid.push(Dots([onArm(-5, -5, ARM_Z + 10), onArm(5, 5, ARM_Z + 10)].map(at), { size: 0.45 }));
{
  const F = G.frameAlong(onArm(0, 8 * -FACING, ARM_Z + 2), G.mul3(ARM_N, -FACING));
  mid.push(S(G.disc(0, 2.8, 1.4, F, P), { tone: "mid" }) + S(G.disc(2.8, 7, 3, F, P), { tone: "mid" }) + Ln(G.ribsOf(F, 3.1, 6.7, 3, 16, P), { tone: "lo" }));
}
mid.push(postSeg(ARM_Z + 10, POST_TOP));
mid.push(S(k.cylinder(POST[0], POST[1], 5.2, POST_TOP, 2.4, P, 28, 0.4), { tone: "mid" }));
mid.push(S(k.cylinder(0, 0, 2.6, LAMP[2] + 20, ARM_Z - LAMP[2] - 20, P, 20), { tone: "mid", crease: "none" }));
mid.push(S(k.cylinder(0, 0, 5, LAMP[2] + 18.4, 2.2, P, 24), { tone: "mid" }));
const SHADE = [
  [LAMP[2], 13.4],
  [LAMP[2] + 12.6, 13.4],
  [LAMP[2] + 13.6, 12.6, 1],
  [LAMP[2] + 16.4, 9.4, 1],
  [LAMP[2] + 18.4, 5],
];
mid.push(
  S(G.solidOf(SHADE, UP([0, 0, 0]), P, { bevel: 0.5 }), { tone: "hi", crease: "lo" }) +
    Ln(G.arcOf(UP([0, 0, 0]), LAMP[2] + 3.4, 13.4, P), { tone: "faint" }) +
    k.fadedSvg(G.ribsOf(UP([0, 0, 0]), LAMP[2] + 5.6, LAMP[2] + 10.6, 13.4, 36, P, { fade: [0.12, 0.5] }), { tone: "lo" }) +
    Dots(G.dotsOf(UP([0, 0, 0]), LAMP[2] + 1.4, 13.4, 24, P, { fade: [0.04, 0.42] }), { size: 0.4, tone: "mid" }),
);
mid.push(S(k.extrude(armRing(8, ARM_LENGTH + 7, -3.5, 3.5), ARM_Z, 6, P, { bevel: 0.5 }), { tone: "mid" }));
mid.push(Dots([20, ARM_LENGTH / 2, ARM_LENGTH - 4].map((a) => at(onArm(a, 0, ARM_Z + 6))), { size: 0.45 }));
const LAMP_CABLE_HIGH = cable(
  [
    onArm(ARM_LENGTH - 3.6, -2.2 * FACING, LAMP[2] + 20.6),
    onArm(ARM_LENGTH - 6, -5.6 * FACING, ARM_Z + 2),
    onArm(ARM_LENGTH - 16, -1.6 * FACING, ARM_Z + 7.1),
    onArm(22, -1.6 * FACING, ARM_Z + 7.1),
    onArm(15, -5.6 * FACING, ARM_Z + 3),
    onArm(8.3, -5.6 * FACING, ARM_Z + 3),
  ],
  { r: 1.1, bend: 4, maxLength: 24 },
);
for (const piece of LAMP_CABLE_HIGH) mid.push(tubeSvg(piece, { tone: "mid" }));
mid.push(S(G.disc(0, 1.6, 2, G.frameAlong(onArm(ARM_LENGTH - 3.6, -2.2 * FACING, LAMP[2] + 20.6), [0, 0, -1]), P), { tone: "mid" }));

const PLUG = [BOX.x + BOX.w, BOX.y + 40, BOX_Z + 9];
const LEFT_LEG = [-LEG_AT[0], LEG_AT[1]];
const RIM_Y = IN.y + IN.d + 2;
const MOTOR_CABLE = cable(
  [
    [MOTOR_X[0] - 1.6, 1.6, MOTOR_Z + 2],
    [MOTOR_X[0] - 4.4, 2, MOTOR_Z + 4],
    [XS - 7.6, 6, BEAM_Z + 2],
    [XS - 7.6, IN.y + IN.d - 4, BEAM_Z + 2],
    [XS - 7.4, IN.y + IN.d + 3.4, BEAM_Z - 4],
    [XS - 7.4, IN.y + IN.d + 3.4, Z.top + 3],
    [XS - 12, RIM_Y, Z.top + 1.1],
    [OUT.x + 6, RIM_Y, Z.top + 1.1],
    [OUT.x - 2, OUT.y + OUT.d + 2, Z.top - 3],
    [OUT.x - 2, OUT.y + OUT.d + 2, Z.rail - 8],
    [LEFT_LEG[0] - 5.4, LEFT_LEG[1] + 1.4, Z.rail - 20],
    [LEFT_LEG[0] - 5.4, LEFT_LEG[1] + 1.4, 16],
    [LEFT_LEG[0] - 14, LEFT_LEG[1] - 4, 1.2],
    [PLUG[0] + 22, PLUG[1], 1.2],
    [PLUG[0] + 8, PLUG[1], 1.2],
    [PLUG[0] + 4, PLUG[1], PLUG[2]],
    [PLUG[0], PLUG[1], PLUG[2]],
  ],
  { r: 1.1, bend: 6, maxLength: 12 },
);
const motorCableBridge = [];
const motorCableRim = [];
for (const piece of MOTOR_CABLE) {
  if (piece.mid[2] > Z.top - 1 && piece.mid[1] < IN.y + IN.d - 10) motorCableBridge.push(tubeSvg(piece, { tone: "mid" }));
  else if (piece.mid[2] > Z.top - 1) motorCableRim.push(tubeSvg(piece, { tone: "mid" }));
  else mid.push(tubeSvg(piece, { tone: "mid" }));
}
for (const z of [Z.rail - 44, 118, 44]) {
  mid.push(S(slab({ x: LEFT_LEG[0] - 5.4, y: LEFT_LEG[1] - 0.6, w: 5.4, d: 2.4, r: 0.4 }, z + 0.3, 2.4, 2, 0.2), { tone: "mid" }));
  mid.push(S(k.cylinder(LEFT_LEG[0] - 5.4, LEFT_LEG[1] + 1.4, 2, z, 3, P, 14), { tone: "mid" }));
}

const box = [];
for (const [x, y] of byDepth(k.corners(BOX, 7))) box.push(S(k.cylinder(x, y, 3, 0, BOX_Z, P, 16), { tone: "lo" }));
box.push(S(slab(BOX, BOX_Z, BOX_TOP - BOX_Z, 6, 0.8), { tone: "mid" }));
box.push(Ln(k.planOutline(k.insetPlan(BOX, 3), BOX_TOP, P, 4), { tone: "faint" }));
box.push(Dots(k.corners(BOX, 5.4).map(([x, y]) => at([x, y, BOX_TOP])), { size: 0.45 }));
const slotOf = (x, y0, y1, z, half) => k.pathOf([...Array.from({ length: 9 }, (_, i) => [y1 - half + half * Math.sin((i / 8) * Math.PI), z + half * Math.cos((i / 8) * Math.PI)]), ...Array.from({ length: 9 }, (_, i) => [y0 + half - half * Math.sin((i / 8) * Math.PI), z - half * Math.cos((i / 8) * Math.PI)])].map(([y, zz]) => at([x, y, zz])), true);
box.push(Ln([BOX_Z + 7, BOX_Z + 12, BOX_Z + 17].map((z) => slotOf(BOX.x + BOX.w, BOX.y + 8, BOX.y + 24, z, 0.9)).join(""), { tone: "faint" }));
box.push(S(G.disc(0, 2.2, 2.6, G.frameAlong([PLUG[0], PLUG[1], PLUG[2]], [1, 0, 0]), P), { tone: "mid" }));
const FA = (f) => (-135 + (270 * (f - RANGE.frequency[0])) / (RANGE.frequency[1] - RANGE.frequency[0])) * DEG;
box.push(S(k.cylinder(KNOB[0], KNOB[1], 10, BOX_TOP, 1, P, 40), { tone: "mid" }));
const KNOB_TICKS = k.radialTicks(KNOB[0], KNOB[1], 9.6, 10, 5, BOX_TOP + 1, [1.2, 2.4], P, -135 * DEG, 270 * DEG);
box.push(Ln(KNOB_TICKS.minor, { tone: "lo" }), Ln(KNOB_TICKS.major, { tone: "mid" }));
box.push(S(k.cylinder(KNOB[0], KNOB[1], 6.6, BOX_TOP + 1, 7, P, 36), { tone: "hi", crease: "lo" }));
box.push(Ln(k.knurl(KNOB[0], KNOB[1], 6.6, BOX_TOP + 1, BOX_TOP + 8, 40, P), { tone: "lo" }));
box.push(Ln(k.ring(KNOB[0], KNOB[1], 5, BOX_TOP + 8, P, 32), { tone: "faint" }));
const knobAt = (f) => {
  const a = FA(f);
  return k.lineOnTop([KNOB[0] + Math.sin(a) * 1.4, KNOB[1] - Math.cos(a) * 1.4], [KNOB[0] + Math.sin(a) * 5.6, KNOB[1] - Math.cos(a) * 5.6], BOX_TOP + 8, P);
};
box.push(`<path data-part="pointer" class="iso-line" data-tone="hi" d="${knobAt(START.frequency)}" style="stroke-width:1"/>`);
box.push(S(k.cylinder(METER[0], METER[1], 13, BOX_TOP, 3.2, P, 56, 0.6), { tone: "hi", crease: "lo" }));
box.push(Ln(k.ring(METER[0], METER[1], 11.2, BOX_TOP + 3.2, P, 56), { tone: "lo" }));
const METER_TICKS = k.radialTicks(METER[0], METER[1], 10.4, 20, 5, BOX_TOP + 3.2, [1.1, 2.4], P, -135 * DEG, 270 * DEG);
box.push(Ln(METER_TICKS.minor, { tone: "lo" }), Ln(METER_TICKS.major, { tone: "mid" }));
const needleAt = (f) => {
  const a = FA(f);
  return k.lineOnTop([METER[0] - Math.sin(a) * 2.2, METER[1] + Math.cos(a) * 2.2], [METER[0] + Math.sin(a) * 9.6, METER[1] - Math.cos(a) * 9.6], BOX_TOP + 3.4, P);
};
box.push(`<path data-part="needle" class="iso-line" data-tone="hi" d="${needleAt(START.frequency)}" style="stroke-width:1"/>`);
box.push(Ln(k.ring(METER[0], METER[1], 1.4, BOX_TOP + 3.4, P, 14), { tone: "mid" }));
box.push(S(k.cylinder(SWITCH[0], SWITCH[1], 3, BOX_TOP, 2, P, 6), { tone: "mid" }));
box.push(Ln(k.segment([SWITCH[0], SWITCH[1], BOX_TOP + 2], [SWITCH[0] + 2.6, SWITCH[1] + 1.4, BOX_TOP + 8], P), { tone: "hi", className: "rt-lever" }));
box.push(Dots([at([SWITCH[0] + 2.6, SWITCH[1] + 1.4, BOX_TOP + 8])], { size: 1, tone: "hi" }));
box.push(S(k.cylinder(LED[0], LED[1], 2.4, BOX_TOP, 0.8, P, 16), { tone: "mid" }));
box.push(sphere([LED[0], LED[1], BOX_TOP + 0.8], 1.4, { tone: "hi" }));
mid.push(box.join(""));

for (const [x, y] of byDepth(LEGS)) {
  const parts = [];
  parts.push(S(k.cylinder(x, y, 7, Z_PAPER, 5.6, P, 32), { tone: "mid" }));
  parts.push(Ln(k.knurl(x, y, 7, Z_PAPER, Z_PAPER + 5.6, 32, P), { tone: "lo" }));
  parts.push(S(k.cylinder(x, y, 2.3, 5.9, 12, P, 20), { tone: "hi", crease: "none" }));
  parts.push(Ln([7.6, 9, 10.4, 11.8, 13.2, 14.6, 16, 17.4].map((z) => k.sideArc(x, y, 2.3, z, P, 12)).join(""), { tone: "lo" }));
  parts.push(S(k.cylinder(x, y, 4.8, 17.9, 3.2, P, 6), { tone: "mid" }));
  parts.push(S(k.cylinder(x, y, LEG_R, 21.1, LEG_TOP - 21.1, P, 24), { tone: "mid", crease: "none" }));
  parts.push(Ln([30, 104].map((z) => k.sideArc(x, y, LEG_R, z, P, 14)).join(""), { tone: "faint" }));
  parts.push(S(k.cylinder(x, y, 5, 100, 8, P, 24, 0.4), { tone: "mid" }));
  parts.push(Ln(k.knurl(x, y, 5, 100.8, 107.2, 24, P), { tone: "lo" }));
  const bracket = { x: x - 5, y: y - 5, w: 10, d: 10, r: 1 };
  parts.push(S(slab(bracket, LEG_TOP, Z.rail - LEG_TOP, 2, 0.4), { tone: "mid" }));
  parts.push(Dots([at([bracket.x + bracket.w, y, LEG_TOP + 3]), at([x, bracket.y + bracket.d, LEG_TOP + 3])], { size: 0.4 }));
  mid.push(parts.join(""));
}

const railMinusX = { x: OUT.x, y: OUT.y, w: FRAME, d: OUT.d, r: 1 };
const railPlusX = { x: IN.x + IN.w, y: OUT.y, w: FRAME, d: OUT.d, r: 1 };
const railMinusY = { x: IN.x, y: OUT.y, w: IN.w, d: FRAME, r: 0.3 };
const railPlusY = { x: IN.x, y: IN.y + IN.d, w: IN.w, d: FRAME, r: 0.3 };
mid.push(S(slab(railMinusX, Z.rail, Z.bed - Z.rail, 2, 0.4), { tone: "mid" }));
mid.push(S(slab(railMinusY, Z.rail, Z.bed - Z.rail, 2, 0.4), { tone: "mid" }));
const POST_PLAN = (x, y) => ({ x, y, w: FRAME, d: FRAME, r: 0.8 });
const cornerPost = (plan) => S(slab(plan, Z.bed, Z.top - Z.bed, 2, 0.4), { tone: "mid" }) + Dots([at([plan.x + plan.w / 2, plan.y + plan.d / 2, Z.top])], { size: 0.45 });
mid.push(cornerPost(POST_PLAN(OUT.x, OUT.y)));
mid.push(cornerPost(POST_PLAN(IN.x + IN.w, OUT.y)));
mid.push(cornerPost(POST_PLAN(OUT.x, IN.y + IN.d)));
mid.push(glassLines(slab({ x: IN.x - 4, y: IN.y, w: 4, d: IN.d, r: 0 }, Z.floor, Z.rim - Z.floor, 1, 0)));
mid.push(glassLines(slab({ x: IN.x, y: IN.y - 4, w: IN.w, d: 4, r: 0 }, Z.floor, Z.rim - Z.floor, 1, 0)));
{
  const FOOT = k.insetPlan(IN, BEACH);
  const top = (x, y) => at([x, y, Z.water - 0.4]);
  const foot = (x, y) => at([x, y, Z.floor]);
  const [x0, y0, x1, y1] = [IN.x, IN.y, IN.x + IN.w, IN.y + IN.d];
  const [u0, v0, u1, v1] = [FOOT.x, FOOT.y, FOOT.x + FOOT.w, FOOT.y + FOOT.d];
  const faces = [
    [[top(x0, y0), top(x1, y0), foot(u1, v0), foot(u0, v0)], 3],
    [[top(x0, y0), top(x0, y1), foot(u0, v1), foot(u0, v0)], 1],
    [[top(x1, y0), top(x1, y1), foot(u1, v1), foot(u1, v0)], 2],
    [[top(x0, y1), top(x1, y1), foot(u1, v1), foot(u0, v1)], 0],
  ];
  const shell = faces.map(([ring, shade]) => `<path class="iso-fill" d="${k.pathOf(ring, true)}"/><path class="iso-shade" data-shade="${shade}" d="${k.pathOf(ring, true)}"/>`).join("");
  const seams = k.pathOf([foot(u0, v0), foot(u1, v0), foot(u1, v1), foot(u0, v1)], true) + [[x0, y0, u0, v0], [x1, y0, u1, v0], [x1, y1, u1, v1], [x0, y1, u0, v1]].map(([a, b, c, d]) => k.pathOf([top(a, b), foot(c, d)])).join("");
  mid.push(`<g class="iso-solid rt-beach">${shell}</g>` + Ln(seams, { tone: "faint" }));
}
mid.push(S(k.slabOf(IN, Z.water - 0.05, 0.05, P, 1), { tone: "faint", flat: true, crease: "none", className: "rt-water" }));

const front = [];
const CAP = 5.6;
const rimMinusX = { x: IN.x - 4 - (CAP - 4) / 2, y: IN.y, w: CAP, d: IN.d, r: 0.6 };
const rimPlusX = { x: IN.x + IN.w - (CAP - 4) / 2, y: IN.y, w: CAP, d: IN.d, r: 0.6 };
const rimMinusY = { x: IN.x, y: IN.y - 4 - (CAP - 4) / 2, w: IN.w, d: CAP, r: 0.6 };
const rimPlusY = { x: IN.x, y: IN.y + IN.d - (CAP - 4) / 2, w: IN.w, d: CAP, r: 0.6 };
const rimSvg = (plan) => S(slab(plan, Z.rim, Z.top - Z.rim, 2, 0.3), { tone: "mid" });
front.push(rimSvg(rimMinusX), rimSvg(rimMinusY));
front.push(...motorCableBridge);

const pillar = (y0) => {
  const plan = { x: XS - 5, y: y0, w: 10, d: 6, r: 1 };
  return S(slab(plan, Z.top, BEAM_Z - Z.top, 3, 0.5), { tone: "mid" }) + screwX([XS + 5, y0 + 3, Z.top + 9], 2.4, 5.6);
};
const spring = (y) => {
  const coil = vcoil(XS, y, BAR_Z + BAR_H + 0.6, BEAM_Z - 0.6, 2.3, 8);
  return Ln(coil.back, { tone: "lo" }) + S(k.cylinder(XS, y, 1.4, BAR_Z + BAR_H, 0.8, P, 16), { tone: "mid" }) + Ln(coil.front, { tone: "hi" });
};
front.push(pillar(rimMinusY.y - 0.2));
front.push(spring(-SPRING_Y));

const BAR_TICKS = k.topTicks(-48, 48, 2, 5, BAR.x + 0.8, BAR_Z + BAR_H, [1.2, 2.4], P, "y");
front.push(
  `<g data-part="bar">` +
    S(slab(BAR, BAR_Z, BAR_H, 2, 0.4), { tone: "hi", crease: "lo" }) +
    Ln(BAR_TICKS.minor, { tone: "lo" }) +
    Ln(BAR_TICKS.major, { tone: "mid" }) +
    Ln(k.lineOnTop([BAR.x + 0.8, 0], [BAR.x + 3.8, 0], BAR_Z + BAR_H, P), { tone: "hi" }) +
    Dots([at([XS, BAR.y + 2.4, BAR_Z + BAR_H]), at([XS, BAR.y + BAR.d - 2.4, BAR_Z + BAR_H])], { size: 0.4 }) +
    `</g>`,
);

function dipper() {
  const parts = [];
  parts.push(sphere([XS, 0, BALL_Z], BALL_R, { tone: "hi", lit: true }));
  parts.push(S(k.cylinder(XS, 0, 0.8, BALL_Z + BALL_R * 0.7, BAR_Z - 1.6 - BALL_Z - BALL_R * 0.7, P, 12), { tone: "hi", lit: true, crease: "none" }));
  const clamp = { x: XS - 5.6, y: -3, w: 11.2, d: 6, r: 0.8 };
  parts.push(S(slab(clamp, BAR_Z - 1.6, BAR_H + 3.6, 2, 0.4), { tone: "mid" }));
  parts.push(Ln(k.lineOnTop([clamp.x + 0.8, 0], [clamp.x + 4.2, 0], BAR_Z + BAR_H + 2, P), { tone: "lit" }));
  parts.push(screwX([clamp.x + clamp.w, 0, BAR_Z + 2.4], 1.9, 4.6));
  return parts.join("");
}
const restFar = -START.spacing / 2;
const restNear = START.spacing / 2;
front.push(`<g data-part="dipper-far" transform="${k.translateAlong(P, [0, restFar, 0])}">${dipper()}</g>`);

const MF = G.frameAlong([MOTOR_X[0], 0, MOTOR_Z], [1, 0, 0]);
const motorLength = MOTOR_X[1] - MOTOR_X[0];
const saddle = { x: XS - 4, y: -4.6, w: 8, d: 9.2, r: 0.8 };
front.push(
  `<g data-part="motor">` +
    S(slab(saddle, BAR_Z + BAR_H, 3, 2, 0.3), { tone: "mid" }) +
    S(G.lathe([[-1.6, 0], [-1.6, 3.2], [-0.4, 4.6, 1], [0, 5.2], [0, 0]], MF, P, { steps: 32 }), { tone: "mid" }) +
    S(G.disc(0, motorLength, 6, MF, P, { bevel: 0.4 }), { tone: "mid" }) +
    k.fadedSvg(G.ribsOf(MF, 3, motorLength - 4, 6, 28, P, { fade: [0.08, 0.45] }), { tone: "lo" }) +
    Ln(G.arcOf(MF, 2, 6, P) + G.arcOf(MF, motorLength - 3, 6, P), { tone: "faint" }) +
    S(G.lathe([[motorLength, 0], [motorLength, 4.6], [motorLength + 1.6, 4.2, 1], [motorLength + 2.2, 2.4], [motorLength + 2.2, 0]], MF, P, { steps: 32 }), { tone: "mid" }) +
    S(G.disc(motorLength + 2.2, ECCENTRIC_X - MOTOR_X[0] - 2.4, 0.9, MF, P), { tone: "hi", crease: "none" }) +
    S(G.disc(ECCENTRIC_X - MOTOR_X[0] - 2.4, ECCENTRIC_X - MOTOR_X[0], 5.2, MF, P, { bevel: 0.4 }), { tone: "hi", crease: "lo" }) +
    Dots([at([ECCENTRIC_X, 0, MOTOR_Z])], { size: 0.5, tone: "hi" }) +
    `<path data-part="eccentric" class="iso-line" data-tone="hi" d=""/>` +
    S(slab({ x: MOTOR_X[0] + 1.6, y: -1.4, w: 2.4, d: 2.8, r: 0.4 }, MOTOR_Z + 5.6, 1.6, 2), { tone: "mid" }) +
    S(slab({ x: MOTOR_X[0] + 1.6, y: 2.4, w: 2.4, d: 2.8, r: 0.4 }, MOTOR_Z + 5.2, 1.6, 2), { tone: "mid" }) +
    `</g>`,
);
front.push(`<g data-part="dipper-near" transform="${k.translateAlong(P, [0, restNear, 0])}">${dipper()}</g>`);
front.push(spring(SPRING_Y));

front.push(S(slab(railPlusY, Z.rail, Z.bed - Z.rail, 2, 0.4), { tone: "mid" }));
front.push(S(slab(railPlusX, Z.rail, Z.bed - Z.rail, 2, 0.4), { tone: "mid" }) + Dots([-80, 0, 80].map((y) => at([railPlusX.x + FRAME, y, Z.rail + 4.5])), { size: 0.42 }));
front.push(glassLines(slab({ x: OUT.x + 2.5, y: OUT.y + 2.5, w: OUT.w - 5, d: OUT.d - 5, r: 0 }, Z.bed, Z.floor - Z.bed, 1, 0)));
front.push(Ln(k.segment([IN.x, IN.y, Z.water], [IN.x + IN.w, IN.y, Z.water], P) + k.segment([IN.x, IN.y, Z.water], [IN.x, IN.y + IN.d, Z.water], P), { tone: "faint" }));
front.push(Ln(k.segment([IN.x + IN.w, IN.y, Z.water], [IN.x + IN.w, IN.y + IN.d, Z.water], P) + k.segment([IN.x, IN.y + IN.d, Z.water], [IN.x + IN.w, IN.y + IN.d, Z.water], P), { tone: "lo" }));
front.push(glassLines(slab({ x: IN.x + IN.w, y: IN.y, w: 4, d: IN.d, r: 0 }, Z.floor, Z.rim - Z.floor, 1, 0)));
front.push(glassLines(slab({ x: IN.x, y: IN.y + IN.d, w: IN.w, d: 4, r: 0 }, Z.floor, Z.rim - Z.floor, 1, 0)));
front.push(rimSvg(rimPlusY), rimSvg(rimPlusX));
front.push(...motorCableRim);
front.push(cornerPost(POST_PLAN(IN.x + IN.w, IN.y + IN.d)));
front.push(pillar(rimPlusY.y - 0.2));
front.push(
  S(slab(BEAM, BEAM_Z, BEAM_H, 3, 0.6), { tone: "mid" }) +
    Dots([BEAM.y + 5, -SPRING_Y, SPRING_Y, BEAM.y + BEAM.d - 5].map((y) => at([XS, y, BEAM_Z + BEAM_H])), { size: 0.45 }) +
    Ln(k.planOutline(k.insetPlan(BEAM, 2), BEAM_Z + BEAM_H, P, 2), { tone: "faint" }),
);

const startState = M.stateOf(START.frequency, START.spacing, optics);
const drop = Z.water - Z_PAPER;

const DATA = {
  W,
  H,
  P,
  camera: glCamera(P),
  range: RANGE,
  start: START,
  optics,
  beat: M.BEAT,
  slope: M.SLOPE,
  histDt: 0.05,
  phase: START_PHASE,
  pattern: PATTERN_GEO,
  reach: M.REACH,
  xs: XS,
  inside: [IN.x, IN.y, IN.x + IN.w, IN.y + IN.d],
  outside: [OUT.x, OUT.y, OUT.x + OUT.w, OUT.y + OUT.d],
  paper: [PAPER.x, PAPER.y, PAPER.x + PAPER.w, PAPER.y + PAPER.d],
  base: [BASE.x, BASE.y, BASE.x + BASE.w, BASE.y + BASE.d],
  round: [PAPER.r, BASE.r],
  z: [Z_PAPER, Z.rail, Z.water, Z.bed],
  top: Z.top,
  bed: Z.bed,
  floor: Z.floor,
  rim: Z.rim,
  lamp: LAMP,
  lampR: LAMP_R,
  blur: (0.5 * LAMP_R * drop) / (LAMP[2] - Z_PAPER),
  spread: BEAM_SPREAD,
  foam: [(Z.floor + Z.water) / 2, BEACH / 2, FOAM_PASS],
  beach: BEACH,
  legs: [LEG_AT[0], LEG_AT[1], LEG_R, Z.rail],
  post: [POST[0], POST[1], POST_R, POST_TOP],
  bar: [BAR.x - 1.6, BAR.y, BAR.x + BAR.w + 1.6, BAR.y + BAR.d],
  beam: [BEAM.x, BEAM.y, BEAM.x + BEAM.w, BEAM.y + BEAM.d],
  motor: [MOTOR_X[0] - 1.6, -6, ECCENTRIC_X, 6],
  high: [BAR_Z + BAR_H / 2, BEAM_Z + BEAM_H / 2, MOTOR_Z],
  box: [BOX.x, BOX.y, BOX.x + BOX.w, BOX.y + BOX.d],
  boxTop: BOX_TOP,
  near: [IN.x + IN.w, IN.y + IN.d],
  contact: CONTACT_R + 0.35,
  eccentric: [ECCENTRIC_X, MOTOR_Z],
  knob: KNOB,
  meter: METER,
};

const LABEL_TEXT =
  "A ripple tank on a base plate: a shallow glass-bottomed tank of water standing on four tall legs with knurled levelling screws, high over a paper screen. A strobe lamp on an arm from a post behind the tank shines down through the water. A bridge across the tank carries a vibrating bar on two coil springs, shaken by a small motor with an eccentric; two point dippers on the bar touch the water. A control box beside the paper sets the frequency. The two sets of circular ripples interfere; the water's surface sheen moves with them, and the lamp projects the pattern of bright crest lines and grey nodal lines onto the paper far below.";

const backSvg = k.figureSvg({ width: W, height: H, label: LABEL_TEXT, body: back, className: "rt-back" });
const layerSvg = (name, body) => `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg rt-layer ${name}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${body.join("")}</svg>`;
const stage = `<div class="rt-stage" tabindex="0" role="group" aria-roledescription="ripple tank control" aria-label="Ripple tank. Move the pointer across the tank to set the frequency and up or down to set the dipper spacing; or use the left and right arrow keys for frequency and up and down for spacing, with Shift for bigger steps."><span class="rt-said" aria-live="polite"></span>${backSvg}<canvas class="rt-layer rt-gl rt-paper-gl" aria-hidden="true"></canvas>${layerSvg("rt-mid", mid)}<canvas class="rt-layer rt-gl rt-water-gl" aria-hidden="true"></canvas>${layerSvg("rt-front", front)}</div>`;

const at16 = M.stateOf(16, 50, optics);
const at28 = M.stateOf(28, 50, optics);
const cm = (mm) => (mm / 10).toFixed(1);
const caption = `A ripple tank seen by strobe light. Two dippers on one vibrating bar touch 6 mm of water in phase; the lamp flashes ${M.BEAT} times a second slower than they dip, so each wave seems to crawl outward at ${M.BEAT} Hz, which is honest slow motion. Ripples this small are held flat by surface tension as well as gravity, ω² = (gk + σk³/ρ) tanh kh, so at 16 Hz the wavelength is ${(at16.lambdaMm / 10).toFixed(2)} cm and a crest travels ${(at16.speed * 100).toFixed(0)} cm/s. Wherever the paths from the two dippers differ by half a wavelength the waves cancel, so dippers d apart draw 2⌊d/λ + ½⌋ nodal lines: ${at16.nodal} at 5 cm. A crest one wavelength out stands only ${at16.amplitude.toFixed(3)} mm high (ka = ${M.SLOPE}), yet it is a weak lens. The lamp is ${cm(LAMP[2] - Z.water)} cm above the water and the paper ${cm(drop)} cm below it, so the shadow is ${optics.magnification.toFixed(2)} times life size and the paper sits ${at16.focus.toFixed(2)} of a crest's focal length down at 16 Hz, ${at28.focus.toFixed(2)} at 28 Hz. Near the dippers, where the two waves add, the light passes through focus and every crest draws a sharp bright line, and the plain grey bands that break them are the nodal lines. A sloped foam beach inside the walls soaks up each wave before it can reflect. The damping here is clean water's viscosity alone, so these ripples carry farther than in a real tank, where a surface film calms them sooner.`;

const body = `<div class="rt">${k.plateHtml({
  fig: "Fig 3",
  title: "Ripple tank",
  hint: "Move across for f · up and down for spacing",
  readout: M.readoutOf(startState),
  keys: [
    { mark: "lit", label: "Two dippers, in phase: the sources" },
    { mark: "raised", label: "Tank on legs, bridge and vibrating bar" },
    { mark: "flat", label: `The paper, ${cm(drop)} cm down: the pattern ${optics.magnification.toFixed(2)}× life size` },
  ],
  caption,
  body: stage,
})}</div>`;

const MODEL = readFileSync(join(HERE, "model.mjs"), "utf8").replace(/^export /gm, "");
const CSS = readFileSync(join(HERE, "ripple.css"), "utf8");
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", JSON.stringify(DATA));
const page = k.pageHtml({ title: "Ripple tank", theme, body: `<style>${CSS}</style>${body}`, script: kitScript() + glScript() + MODEL + LIVE, width: 760 });
const name = theme === "light" ? "ripple-tank-light.html" : "ripple-tank.html";
writeFileSync(join(HERE, name), page);
console.log("wrote", name, `${(page.length / 1024).toFixed(0)} KB`, `${back.length + mid.length + front.length} layers`, `M ${optics.magnification.toFixed(3)} caustic ${optics.caustic.toFixed(2)} mm x16 ${at16.focus.toFixed(3)} x28 ${at28.focus.toFixed(3)}`);
```

### examples/ripple-tank/live.js

```js
const D = __DATA__;
const root = document.querySelector(".rt");
const stage = root.querySelector(".rt-stage");
const readout = root.querySelector("[data-readout]");
const paperCanvas = stage.querySelector(".rt-paper-gl");
const waterCanvas = stage.querySelector(".rt-water-gl");
const front = stage.querySelector(".rt-front");
const mid = stage.querySelector(".rt-mid");
const farDipper = front.querySelector('[data-part="dipper-far"]');
const nearDipper = front.querySelector('[data-part="dipper-near"]');
const eccentric = front.querySelector('[data-part="eccentric"]');
const pointer = mid.querySelector('[data-part="pointer"]');
const needle = mid.querySelector('[data-part="needle"]');
const bar = front.querySelector('[data-part="bar"]');
const motor = front.querySelector('[data-part="motor"]');
const said = stage.querySelector(".rt-said");
const crestPath = stage.querySelector('[data-part="crests"]');
const nodalPath = stage.querySelector('[data-part="nodal"]');
const still = matchMedia("(prefers-reduced-motion: reduce)");
const pale = !!root.closest('[data-theme="light"]');
const TAU = Math.PI * 2;
const HIST = 32;
const clampTo = (value, low, high) => Math.min(high, Math.max(low, value));

const WAVE_GLSL = `
uniform vec2 uS1;uniform vec2 uS2;uniform float uPhase;uniform float uReach;
uniform sampler2D uHT;uniform vec4 uLo;uniform vec4 uSpan;uniform vec2 uHist;uniform float uIG;uniform float uKNow;uniform float uStep;
uniform float uSlope;uniform float uCaustic;uniform float uMag;
uniform vec4 uIn;uniform float uBeach;uniform vec4 uZ;uniform float uLight;uniform float uPale;uniform float uBed;uniform vec3 uLamp;uniform float uSpread;uniform vec3 uInk;
const float HN=${HIST}.;
float gPx;vec2 gGrad;vec3 gHess;float gCurv;float gAmp;float gKA;float gMove;
float coneOf(vec3 p){float drop=uLamp.z-p.z;float spread=13.4+drop*uSpread;return 1.-smoothstep(spread*.72,spread,length(p.xy-uLamp.xy));}
float sdRect(vec2 p,vec4 r,float rad){vec2 c=.5*(r.xy+r.zw);vec2 h=.5*(r.zw-r.xy)-rad;vec2 q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.)-rad;}
float inRect(vec2 p,vec4 r,float rad,float soft){return 1.-smoothstep(-soft,soft,sdRect(p,r,rad));}
vec2 unpack(vec4 t){t=floor(t*255.+.5);return vec2(t.x*256.+t.y,t.z*256.+t.w)/65535.;}
float slotOf(float age){float s=age/uHist.y;return clamp(mix(s/max(uHist.x,1e-3),1.+s-uHist.x,step(uHist.x,s)),0.,HN-1.);}
vec2 rowAt(float u,float row){
  float n=floor(u);
  vec2 a=unpack(texture2D(uHT,vec2((n+.5)/HN,row)));
  vec2 b=unpack(texture2D(uHT,vec2((min(n+1.,HN-1.)+.5)/HN,row)));
  return mix(a,b,u-n);
}
void source(vec2 p,vec2 s,float scale){
  vec2 q=p-s;float r2=dot(q,q)+4.;float r=sqrt(r2);
  float ig=uLo.w+uSpan.w*rowAt(slotOf(r*uIG),.75).y;
  float u=slotOf(r*ig);
  vec2 kp=uLo.xy+uSpan.xy*rowAt(u,.25);
  float kE=kp.x;
  float dec=uLo.z+uSpan.z*rowAt(u,.75).x;
  float fine=smoothstep(2.5,5.,6.2832/kE*scale/gPx);
  float inv=1./(r+uReach);
  float A=uSlope/kE*fine*sqrt((uReach+6.2832/kE)*inv)*exp(-r*dec);
  float a1=-.5*inv-dec;
  float a2=a1*a1+.5*inv*inv;
  float th=kE*r-uPhase+kp.y;float cs=cos(th);float sn=sin(th);
  float g1=A*(a1*cs-kE*sn);
  float g2=A*(a2*cs-2.*a1*kE*sn-kE*kE*cs);
  vec2 n=q/r;float t=g1/r;
  gGrad+=g1*n;
  gHess+=vec3((g2-t)*n.x*n.x+t,(g2-t)*n.x*n.y,(g2-t)*n.y*n.y+t);
  gCurv+=A*kE*kE;
  gAmp+=A;
  gKA+=A*kE;
  gMove=max(gMove,abs(uKNow-kE)/max(ig,1e-6)*uStep/kE*fine);
}
void field(vec2 p,float scale){
  gGrad=vec2(0.);gHess=vec3(0.);gCurv=0.;gAmp=0.;gKA=0.;gMove=0.;
  source(p,uS1,scale);source(p,uS2,scale);
  float w=smoothstep(0.,uBeach,-sdRect(p,uIn,0.));
  gGrad*=w;gHess*=w;gCurv*=w;gAmp*=w;gKA*=w;gMove*=w;
}
vec3 dither(vec3 c){
  float m=max(c.r,max(c.g,c.b));
  float n=(hash12(gl_FragCoord.xy)+hash12(gl_FragCoord.yx*1.37+17.)-1.)/255.;
  return max(c+n*smoothstep(0.,1.5/255.,m),0.);
}
`;

const PACK = [
  [0.15, 0.85],
  [-256, 256],
  [0, 0.004],
  [0.0025, 0.005],
];

function textureOf(layer) {
  const gl = layer.gl;
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, HIST, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  return texture;
}

const PAPER_GLSL = `${WAVE_GLSL}
uniform vec4 uOut;uniform float uLampR;uniform vec4 uPaper;uniform vec4 uBase;uniform vec2 uRound;uniform vec4 uLegs;uniform vec4 uPost;
uniform vec4 uBar;uniform vec4 uBeam;uniform vec4 uMotor;uniform vec3 uHigh;uniform vec4 uBox;uniform float uBoxTop;uniform float uBlur;uniform vec3 uExpo;uniform vec3 uFoam;
float gPen;
vec2 hitAt(vec3 q,float z){return uLamp.xy+(q.xy-uLamp.xy)*(uLamp.z-z)/(uLamp.z-q.z);}
float penAt(vec3 q,float z){return max(uLampR*(z-q.z)/(uLamp.z-q.z),gPen);}
float rodLight(vec3 q,vec2 c,float rad,float top){
  vec2 ab=uLamp.xy-q.xy;float h=(top-q.z)/(uLamp.z-q.z);
  float t=clamp(dot(c-q.xy,ab)/max(dot(ab,ab),1e-4),0.,h);
  float pen=max(uLampR*t,gPen);
  return smoothstep(rad-pen,rad+pen,length(q.xy+ab*t-c));
}
float legClear(vec3 q,vec2 c){
  vec3 v=towardViewer();
  float top=(uLegs.w-q.z)/v.z;
  float t=clamp(dot(c-q.xy,v.xy)/max(dot(v.xy,v.xy),1e-4),0.,top);
  return smoothstep(uLegs.z+3.,uLegs.z+7.,length(q.xy+v.xy*t-c));
}
float causticAt(vec2 u){
  vec2 u0=u;
  field(u0,uMag);u0=u-uCaustic*gGrad;
  field(u0,uMag);u0=u-uCaustic*gGrad;
  field(u0,uMag);
  float c=uCaustic;
  float J=(1.+c*gHess.x)*(1.+c*gHess.z)-c*c*gHess.y*gHess.y;
  float b=sqrt(uBlur*uBlur+pow(.55*gPx/uMag,2.)+pow(.5*gMove,2.));
  float e=.6*pow(max(gKA/max(gAmp,1e-6)*b,1e-4),.6667);
  return sqrt(1.+e*e)/sqrt(J*J+e*e);
}
float lampAt(vec3 q){
  vec3 d=uLamp-q;float fall=pow(d.z/length(d),3.)*coneOf(q);
  float through=inRect(hitAt(q,uZ.y),uIn,0.,penAt(q,uZ.y));
  through*=mix(uFoam.z,1.,inRect(hitAt(q,uFoam.x),uIn+vec4(uFoam.y,uFoam.y,-uFoam.y,-uFoam.y),0.,max(penAt(q,uFoam.x),uFoam.y*.5)));
  float open=1.-inRect(hitAt(q,uZ.w),uOut,1.5,penAt(q,uZ.w));
  float caustic=1.;
  if(through>.001)caustic=causticAt(hitAt(q,uZ.z));
  float shade=rodLight(q,vec2(uLegs.x,uLegs.y),uLegs.z,uLegs.w)*rodLight(q,vec2(-uLegs.x,uLegs.y),uLegs.z,uLegs.w)*rodLight(q,vec2(uLegs.x,-uLegs.y),uLegs.z,uLegs.w)*rodLight(q,vec2(-uLegs.x,-uLegs.y),uLegs.z,uLegs.w);
  shade*=rodLight(q,uPost.xy,uPost.z,uPost.w);
  shade*=1.-.96*inRect(hitAt(q,uHigh.x),uBar,1.,penAt(q,uHigh.x));
  shade*=1.-.96*inRect(hitAt(q,uHigh.y),uBeam,1.,penAt(q,uHigh.y));
  shade*=1.-.96*inRect(hitAt(q,uHigh.z),uMotor,3.,penAt(q,uHigh.z));
  shade*=1.-.96*inRect(hitAt(q,uBoxTop),uBox,4.,penAt(q,uBoxTop));
  return fall*shade*(through*caustic*mix(.6,1.1,clamp(caustic-1.,0.,1.))*.9+open);
}
void main(){
  vec2 vb=viewOf(gl_FragCoord.xy);
  gPx=pixelOf()/uCam.z;
  float soft=.7*gPx;
  vec3 q=onFloor(vb,uZ.x);
  vec2 rest=q.xy;
  vec3 s=onFloor(vb,uZ.z);
  float wet=inRect(s.xy,uIn,0.,soft);
  vec2 shift=vec2(0.);
  if(wet>.001){
    field(s.xy,1.);
    vec3 n=normalize(vec3(-gGrad,1.));
    vec3 d=-towardViewer();
    vec3 inWater=refract(d,n,1./1.333);
    vec3 flatWater=refract(d,vec3(0.,0.,1.),1./1.333);
    vec3 below=refract(inWater,vec3(0.,0.,1.),1.333);
    shift=(inWater.xy/-inWater.z-flatWater.xy/-flatWater.z)*(uZ.z-uBed)+(below.xy/-below.z-d.xy/-d.z)*(uBed-uZ.x);
    shift*=wet*legClear(q,vec2(uLegs.x,uLegs.y))*legClear(q,vec2(-uLegs.x,uLegs.y))*legClear(q,vec2(uLegs.x,-uLegs.y))*legClear(q,vec2(-uLegs.x,-uLegs.y));
  }
  q.xy+=shift;
#ifdef GL_OES_standard_derivatives
  float stretch=length(fwidth(q.xy))/max(length(fwidth(rest)),1e-6);
#else
  float stretch=1.+8.*length(shift)/max(uZ.z-uZ.x,1.);
#endif
  gPen=1.5*soft*max(stretch,1.);
  float base=inRect(q.xy,uBase,uRound.y,soft);
  if(base<.001){gl_FragColor=vec4(0.);return;}
  float paper=inRect(q.xy,uPaper,uRound.x,soft);
  float e=lampAt(q)*mix(1.,.84,wet);
  if(uPale>.5){
    float lit=mix(1.-.05*exp(-e),1.-uExpo.x/(1.+pow(e/uExpo.y,uExpo.z)),paper);
    float off=(1.-mix(.95,1.-uExpo.x,paper))/.89*base;
    float ink=mix(off,(1.-lit)/.89*base,uLight);
    gl_FragColor=vec4(dither(uInk*ink),ink);
  }else{
    float glow=(1.-exp(-uExpo.x*e))*mix(.34,.92,paper)*base*uLight;
    vec3 c=dither(vec3(glow));
    gl_FragColor=vec4(c,c.r);
  }
}`;

const WATER_GLSL = `${WAVE_GLSL}
uniform vec2 uNear;uniform float uContact;uniform float uFloor;uniform float uRim;uniform float uTop;uniform vec4 uEnv;uniform vec3 uGlint;uniform float uTint;uniform vec4 uWall;uniform vec2 uGlass;
float beamAt(vec2 vb){
  float sum=0.;
  float jitter=hash12(gl_FragCoord.xy);
  for(int i=0;i<28;i++){
    float z=mix(uTop+1.,uLamp.z,(float(i)+jitter)/28.);
    vec3 p=onFloor(vb,z);
    float drop=uLamp.z-z;
    sum+=coneOf(p)*smoothstep(0.,16.,drop)/(1.+drop*drop/6400.);
  }
  return sum/28.;
}
float envAt(vec3 r,float blur){
  float el=asin(clamp(r.z,-1.,1.));
  float w=sqrt(uEnv.w*uEnv.w+blur*blur);
  float g=sqrt(uGlint.y*uGlint.y+blur*blur);
  float glint=(uGlint.y/g)*exp(-pow((el-asin(uCam.z)-uGlint.x)/g,2.));
  return mix(uEnv.x,uEnv.y,smoothstep(-w,w,el-asin(uCam.z)))+uEnv.z*smoothstep(-.3,1.2,el)+uGlint.z*glint;
}
float lineAt(float x,float at,float width){return exp(-pow((x-at)/width,2.))/(width*1.772);}
void main(){
  vec2 vb=viewOf(gl_FragCoord.xy);
  float px=pixelOf();
  gPx=px/uCam.z;
  float soft=.7*gPx;
  vec3 s=onFloor(vb,uZ.z);
  float wet=inRect(s.xy,uIn,0.,soft);
  vec3 v=towardViewer();
  float add=0.;
  float tint=0.;
  if(wet>.001){
    field(s.xy,1.);
    float lc=max(2.2,1.6*gPx);
    vec4 dw=vec4(s.x-uIn.x,uIn.z-s.x,s.y-uIn.y,uIn.w-s.y);
    vec4 tilt=1.1*exp(-max(dw,0.)/lc);
    vec2 g=-gGrad+vec2(tilt.x-tilt.y,tilt.z-tilt.w);
    vec3 n=normalize(vec3(g,1.));
    float cosI=max(dot(n,v),0.);
    float fres=.02+.98*pow(1.-cosI,5.);
    vec3 r=reflect(-v,n);
    float spread=2.*gPx*(gCurv+dot(tilt,vec4(1.))/lc);
    float refl=fres*envAt(r,spread);
    float flat0=(.02+.98*pow(1.-uCam.z,5.))*envAt(vec3(-v.xy,v.z),0.);
    float rw=max(.45,1.2*soft);
    float rc=uContact+rw;
    float ring=(exp(-pow((length(s.xy-uS1)-rc)/rw,2.))+exp(-pow((length(s.xy-uS2)-rc)/rw,2.)))*(.45/rw);
    float lift=uPale>.5?max(refl-flat0,0.)/.15:refl;
    float sink=uPale>.5?max(flat0-refl,0.)/.74:0.;
    add+=(lift+ring*.12)*wet;
    tint+=(uTint+sink+ring*.05)*wet;
  }
  float pz=px/uCam.w;
  float sz=.7*pz;
  vec3 bx=onWallX(vb,uNear.x);
  vec3 by=onWallY(vb,uNear.y);
  float alongX=window(bx.y,uIn.y,uIn.w,.7*px/uCam.y);
  float alongY=window(by.x,uIn.x,uIn.z,.7*px/uCam.x);
  float bandX=window(bx.z,uFloor,uZ.z,sz)*alongX;
  float bandY=window(by.z,uFloor,uZ.z,sz)*alongY;
  float band=max(bandX,bandY);
  vec3 fx=onWallX(vb,uIn.x);
  vec3 fy=onWallY(vb,uIn.y);
  float glass=max(window(bx.z,uZ.z,uRim,sz)*alongX,window(by.z,uZ.z,uRim,sz)*alongY);
  glass=max(glass,max(window(fx.z,uZ.z,uRim,sz)*window(fx.y,uIn.y,uIn.w,.7*px/uCam.y),window(fy.z,uZ.z,uRim,sz)*window(fy.x,uIn.x,uIn.z,.7*px/uCam.x)));
  add+=glass*uGlass.x;
  tint+=glass*uGlass.y;
  float lw=max(.45,.9*pz);
  float lip=max(lineAt(bx.z,uZ.z+.5,lw)*alongX,lineAt(by.z,uZ.z+.5,lw)*alongY)*1.2;
  float sole=max(lineAt(bx.z,uFloor+.3,lw)*alongX,lineAt(by.z,uFloor+.3,lw)*alongY)*1.2;
  add+=band*uWall.x+(lip+sole*.35)*uWall.z;
  tint+=band*uWall.y+(lip+sole*.35)*uWall.w;
  if(uPale<.5)add+=tonemap(vec3(beamAt(vb)*.16),1.).r*.9;
  add=max(add,0.);tint=clamp(tint,0.,.9);
  float a=add+tint;
  float over=max(a,1.);
  vec3 ink=uInk;
  vec3 c=dither(vec3(add)+ink*tint)/over;
  gl_FragColor=vec4(c,a/over)*uLight;
}`;

const FIXED = {
  uReach: D.reach,
  uSlope: D.slope,
  uCaustic: D.optics.caustic,
  uMag: D.optics.magnification,
  uIn: D.inside,
  uBeach: D.beach,
  uZ: D.z,
  uPale: pale ? 1 : 0,
  uBed: D.bed,
  uFloor: D.floor,
  uOut: D.outside,
  uLamp: D.lamp,
  uLampR: D.lampR,
  uBlur: D.blur,
  uPaper: D.paper,
  uBase: D.base,
  uRound: D.round,
  uLegs: D.legs,
  uPost: D.post,
  uBar: D.bar,
  uBeam: D.beam,
  uMotor: D.motor,
  uHigh: D.high,
  uBox: D.box,
  uBoxTop: D.boxTop,
  uNear: D.near,
  uContact: D.contact,
  uSpread: D.spread,
  uFoam: D.foam,
  uLo: PACK.map(([low]) => low),
  uSpan: PACK.map(([low, high]) => high - low),
  uExpo: pale ? [0.3, 0.7, 2.4] : [0.55, 0, 0],
  uEnv: pale ? [0.3, 1, 0, 0.02] : [0.04, 6, 0.3, 0.02],
  uGlass: pale ? [0, 0.05] : [0.02, 0.03],
  uGlint: pale ? [0.035, 0.006, 3] : [0.035, 0.006, 26],
  uRim: D.rim,
  uTop: D.top,
  uTint: pale ? 0.06 : 0.08,
  uWall: pale ? [0, 0.2, 0, 0.45] : [0.05, 0.16, 0.5, 0],
  uInk: pale ? [0.11, 0.11, 0.12] : [0.02, 0.025, 0.03],
};
const NAMES = ["uS1", "uS2", "uPhase", "uHist", "uIG", "uKNow", "uStep", "uLight"];
const paperLayer = glLayer({ canvas: paperCanvas, fragment: PAPER_GLSL, view: [D.W, D.H], camera: D.camera, uniforms: NAMES, fixed: FIXED, extensions: ["GL_OES_standard_derivatives"] });
const waterLayer = paperLayer ? glLayer({ canvas: waterCanvas, fragment: WATER_GLSL, view: [D.W, D.H], camera: D.camera, uniforms: NAMES, fixed: FIXED }) : null;
const lit = !!(paperLayer && waterLayer);
const bytes = new Uint8Array(HIST * 2 * 4);
const textures = lit ? [paperLayer, waterLayer].map(textureOf) : [];
if (lit) stage.setAttribute("data-gl", "");

const FR = D.range.frequency;
const SR = D.range.spacing;
const freq = { x: D.start.frequency, v: 0 };
const gap = { x: D.start.spacing, v: 0 };
const state = { tf: D.start.frequency, td: D.start.spacing, phase: D.phase, lamp: 0, lampClock: 0, clock: 0, pushed: 0, step: 0 };
let model = stateOf(freq.x, gap.x, D.optics);
const history = { k: new Float64Array(HIST), phi: new Float64Array(HIST), omega: new Float64Array(HIST), decay: new Float64Array(HIST), slow: new Float64Array(HIST), at: new Float64Array(HIST) };
let phi = 0;
let touring = !still.matches;
let tourClock = -1.4;
let tourFrom = { f: freq.x, d: gap.x };
let idleTimer = 0;
let sayTimer = 0;
let visible = false;
let frame = 0;
let last = 0;
let dirty = true;
let drawn = "";

const angleOf = (f) => ((-135 + (270 * (f - FR[0])) / (FR[1] - FR[0])) * Math.PI) / 180;

function tourAt(time) {
  const f = 17 + 8.5 * Math.sin((time * TAU) / 28 - 0.3);
  const d = 50 + 25 * Math.sin((time * TAU) / 16 + 0.2);
  const blend = smooth(0, 1, time / 2.4);
  return { f: tourFrom.f + (f - tourFrom.f) * blend, d: tourFrom.d + (d - tourFrom.d) * blend };
}

function announce() {
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => {
    const words = wordsOf(stateOf(state.tf, state.td, D.optics));
    if (said.textContent !== words) said.textContent = words;
  }, 700);
}

function record(slot) {
  history.k[slot] = model.kMm;
  history.phi[slot] = phi;
  history.omega[slot] = TAU * model.frequency;
  history.decay[slot] = model.decay;
  history.slow[slot] = 1 / (model.group * 1000);
  history.at[slot] = state.clock;
}

function remember(dt, calm) {
  state.clock += dt;
  phi += TAU * model.frequency * dt;
  if (calm) {
    for (let slot = 0; slot < HIST; slot++) record(slot);
    state.pushed = state.clock;
    return;
  }
  while (state.clock - state.pushed >= D.histDt) {
    state.pushed += D.histDt;
    for (const list of Object.values(history)) list.copyWithin(1, 0, HIST - 1);
  }
  record(0);
}

function put(index, value, [low, high]) {
  const code = Math.round(clampTo((value - low) / (high - low), 0, 1) * 65535);
  bytes[index] = code >> 8;
  bytes[index + 1] = code & 255;
}

function packHistory() {
  for (let slot = 0; slot < HIST; slot++) {
    const lag = phi - history.phi[slot] - history.omega[slot] * (state.clock - history.at[slot]);
    put(slot * 4, history.k[slot], PACK[0]);
    put(slot * 4 + 2, slot ? lag : 0, PACK[1]);
    put((HIST + slot) * 4, history.decay[slot], PACK[2]);
    put((HIST + slot) * 4 + 2, history.slow[slot], PACK[3]);
  }
  for (const [index, layer] of [paperLayer, waterLayer].entries()) {
    const gl = layer.gl;
    gl.bindTexture(gl.TEXTURE_2D, textures[index]);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HIST, 2, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
  }
}

function drawFallback() {
  if (lit) return;
  const key = `${freq.x.toFixed(2)}|${gap.x.toFixed(1)}`;
  if (key === drawn) return;
  drawn = key;
  const pattern = patternOf(model, D.pattern, (point) => iso(point, D.P), D.phase);
  crestPath.setAttribute("d", pattern.crests);
  nodalPath.setAttribute("d", pattern.nodal);
}

function drawSvg() {
  const half = gap.x / 2;
  const bob = model.amplitude * Math.sin(state.phase);
  farDipper.setAttribute("transform", translateAlong(D.P, [0, -half, bob]));
  nearDipper.setAttribute("transform", translateAlong(D.P, [0, half, bob]));
  bar.setAttribute("transform", translateAlong(D.P, [0, 0, bob]));
  motor.setAttribute("transform", translateAlong(D.P, [0, 0, bob]));
  const a = angleOf(freq.x);
  const [kx, ky] = D.knob;
  pointer.setAttribute("d", lineOnTop([kx + Math.sin(a) * 1.4, ky - Math.cos(a) * 1.4], [kx + Math.sin(a) * 5.6, ky - Math.cos(a) * 5.6], D.boxTop + 8, D.P));
  const [mx, my] = D.meter;
  needle.setAttribute("d", lineOnTop([mx - Math.sin(a) * 2.2, my + Math.cos(a) * 2.2], [mx + Math.sin(a) * 9.6, my - Math.cos(a) * 9.6], D.boxTop + 3.4, D.P));
  const [ex, ez] = D.eccentric;
  eccentric.setAttribute("d", sideRing([ex + 0.05, 2.9 * Math.cos(state.phase), ez + bob + 2.9 * Math.sin(state.phase)], 1.05, "x", D.P, 14));
  stage.style.setProperty("--rt-lamp", state.lamp.toFixed(3));
  drawFallback();
}

function drawGl() {
  if (!lit || !paperCanvas.clientWidth || !paperCanvas.clientHeight) return;
  if (state.lamp <= 0 && !pale) {
    paperLayer.clear();
    waterLayer.clear();
    return;
  }
  packHistory();
  const values = {
    uS1: [D.xs, -gap.x / 2],
    uS2: [D.xs, gap.x / 2],
    uPhase: state.phase,
    uHist: [(state.clock - state.pushed) / D.histDt, D.histDt],
    uIG: 1 / (model.group * 1000),
    uKNow: model.kMm,
    uStep: state.step,
    uLight: state.lamp,
  };
  paperLayer.draw(values, 0);
  if (state.lamp > 0) waterLayer.draw(values, 0);
  else waterLayer.clear();
}

function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  const calm = still.matches;
  if (touring && !calm) {
    tourClock += dt;
    if (tourClock >= 0) {
      const aim = tourAt(tourClock);
      state.tf = aim.f;
      state.td = aim.d;
    }
  }
  const before = [freq.x, gap.x];
  settle(freq, state.tf, dt, 0.625, calm);
  settle(gap, state.td, dt, 0.4, calm);
  if (lit) {
    state.lampClock += dt;
    state.lamp = calm ? 1 : smooth(0, 1, (state.lampClock - 0.15) / 0.9);
  }
  if (!calm) state.phase = (state.phase + dt * TAU * D.beat) % TAU;
  state.step = calm ? 0 : dt;
  const changed = dirty || before[0] !== freq.x || before[1] !== gap.x;
  if (changed) model = stateOf(freq.x, gap.x, D.optics);
  remember(dt, calm);
  if (changed || !calm) {
    drawSvg();
    drawGl();
    if (readout.textContent !== readoutOf(model)) readout.textContent = readoutOf(model);
  }
  dirty = false;
  const settled = calm && freq.x === state.tf && gap.x === state.td && (!lit || state.lamp === 1);
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}

function run() {
  if (!frame && visible) {
    last = 0;
    frame = requestAnimationFrame(tick);
  }
}

function hold() {
  touring = false;
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (still.matches) return;
    touring = true;
    tourClock = -0.001;
    tourFrom = { f: freq.x, d: gap.x };
    run();
  }, 3600);
}

function steer(f, d) {
  if (touring) {
    freq.v = 0;
    gap.v = 0;
  }
  state.tf = clampTo(f, FR[0], FR[1]);
  state.td = clampTo(d, SR[0], SR[1]);
  dirty = true;
  hold();
  announce();
  run();
}

new IntersectionObserver(
  (entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) run();
  },
  { rootMargin: "120px 0px" },
).observe(stage);

function aimOf(event) {
  const box = stage.getBoundingClientRect();
  const fx = clampTo(((event.clientX - box.left) / box.width - 0.12) / 0.76, 0, 1);
  const fy = 1 - clampTo(((event.clientY - box.top) / box.height - 0.16) / 0.66, 0, 1);
  return [FR[0] + fx * (FR[1] - FR[0]), SR[0] + fy * (SR[1] - SR[0])];
}

stage.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") {
    if (!event.buttons) return;
    steer(aimOf(event)[0], touring ? gap.x : state.td);
    return;
  }
  const [f, d] = aimOf(event);
  steer(f, d);
});

stage.addEventListener("pointerdown", (event) => {
  const [f, d] = aimOf(event);
  steer(f, d);
});

stage.addEventListener("keydown", (event) => {
  const big = event.shiftKey;
  let f = touring ? freq.x : state.tf;
  let d = touring ? gap.x : state.td;
  if (event.key === "ArrowRight") f += big ? 2 : 0.5;
  else if (event.key === "ArrowLeft") f -= big ? 2 : 0.5;
  else if (event.key === "ArrowUp") d += big ? 10 : 2;
  else if (event.key === "ArrowDown") d -= big ? 10 : 2;
  else if (event.key === "Home") f = FR[0];
  else if (event.key === "End") f = FR[1];
  else return;
  event.preventDefault();
  steer(f, d);
});

still.addEventListener("change", () => {
  touring = !still.matches;
  dirty = true;
  run();
});

if (matchMedia("(hover: none)").matches) {
  const hint = root.querySelector('[data-corner="hint"]');
  if (hint) hint.textContent = "Tap to set f and spacing · drag across for f";
}
window.addEventListener("resize", () => {
  dirty = true;
  run();
});
stage.addEventListener("focus", () => {
  said.textContent = wordsOf(model);
});
for (let slot = 0; slot < HIST; slot++) record(slot);
drawSvg();
drawGl();
readout.textContent = readoutOf(model);
```

### examples/ripple-tank/model.mjs

```js
export const WATER = { depth: 0.006, gravity: 9.81, tension: 0.0728, density: 998, index: 1.333, viscosity: 1.0e-6 };
export const GLASS = 1.52;
export const RANGE = { frequency: [8, 28], spacing: [20, 80] };
export const BEAT = 0.75;
export const SLOPE = 0.03;
export const REACH = 24;

export function omegaOf(k) {
  const { depth, gravity, tension, density } = WATER;
  return Math.sqrt((gravity * k + (tension / density) * k * k * k) * Math.tanh(k * depth));
}

export function wavenumberOf(frequency) {
  const omega = 2 * Math.PI * frequency;
  let low = 1;
  let high = 20000;
  for (let step = 0; step < 60; step++) {
    const mid = (low + high) / 2;
    if (omegaOf(mid) < omega) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

export function waveOf(frequency) {
  const k = wavenumberOf(frequency);
  const lambda = (2 * Math.PI) / k;
  const speed = (2 * Math.PI * frequency) / k;
  const h = 1e-3 * k;
  const group = (omegaOf(k + h) - omegaOf(k - h)) / (2 * h);
  const { viscosity, depth } = WATER;
  const omega = 2 * Math.PI * frequency;
  const damping = 2 * viscosity * k * k + (k * Math.sqrt((viscosity * omega) / 2)) / Math.sinh(2 * k * depth);
  return { frequency, k, lambda, speed, group, damping, decay: damping / group };
}

export function nodalCount(spacing, lambda) {
  return 2 * Math.floor(spacing / lambda + 0.5);
}

export function nodalVertices(spacing, lambda) {
  const out = [];
  for (let m = 0; (m + 0.5) * lambda < spacing; m++) {
    out.push(((m + 0.5) * lambda) / 2, -((m + 0.5) * lambda) / 2);
  }
  return out.sort((a, b) => a - b);
}

export const magnificationOf = (zLamp, zPaper, zWater) => (zLamp - zPaper) / (zLamp - zWater);

export function causticOf(zLamp, zPaper, zWater, zFloor = zWater, zBed = zFloor) {
  const n = WATER.index;
  const bend = (zWater - zFloor) * (1 - 1 / n) + ((zFloor - zBed) * (n - 1)) / GLASS + (zBed - zPaper) * (n - 1);
  return bend / magnificationOf(zLamp, zPaper, zWater);
}

export const amplitudeOf = (kMm) => SLOPE / kMm;

export const focusOf = (kMm, caustic) => caustic * amplitudeOf(kMm) * kMm * kMm;

export function stateOf(frequency, spacingMm, optics) {
  const wave = waveOf(frequency);
  const lambdaMm = wave.lambda * 1000;
  const kMm = wave.k / 1000;
  const amplitude = amplitudeOf(kMm);
  return {
    frequency,
    spacing: spacingMm,
    lambdaMm,
    kMm,
    speed: wave.speed,
    group: wave.group,
    decay: wave.decay / 1000,
    nodal: nodalCount(spacingMm, lambdaMm),
    strobe: frequency - BEAT,
    amplitude,
    focus: focusOf(kMm, optics.caustic),
    projected: lambdaMm * optics.magnification,
  };
}

export const readoutOf = (state) => `f ${state.frequency.toFixed(1)} Hz · λ ${(state.lambdaMm / 10).toFixed(2)} cm · d ${(state.spacing / 10).toFixed(1)} cm · ${state.nodal} nodal lines`;

export function wordsOf(state) {
  return `${state.frequency.toFixed(1)} hertz, wavelength ${(state.lambdaMm / 10).toFixed(2)} centimetres, dippers ${(state.spacing / 10).toFixed(1)} centimetres apart, ${state.nodal} nodal lines`;
}

function clippedRunsOf(points, [x0, y0, x1, y1], project) {
  const runs = [];
  let run = [];
  for (const point of points) {
    if (point[0] >= x0 && point[0] <= x1 && point[1] >= y0 && point[1] <= y1) run.push(project(point));
    else if (run.length) {
      if (run.length > 1) runs.push(run);
      run = [];
    }
  }
  if (run.length > 1) runs.push(run);
  return runs.map((points) => points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")).join("");
}

export function patternOf(state, { xs, inside, lamp, zWater, zPaper }, project, phase = 0) {
  const lift = (lamp[2] - zPaper) / (lamp[2] - zWater);
  const onPaper = ([x, y]) => project([lamp[0] + (x - lamp[0]) * lift, lamp[1] + (y - lamp[1]) * lift, zPaper]);
  const half = state.spacing / 2;
  const nodal = [];
  for (const vertex of nodalVertices(state.spacing, state.lambdaMm)) {
    const a = Math.abs(vertex);
    const b = Math.sqrt(Math.max(half * half - a * a, 1e-6));
    const points = [];
    for (let index = 0; index <= 240; index++) {
      const t = -4 + (8 * index) / 240;
      points.push([xs + b * Math.sinh(t), Math.sign(vertex) * a * Math.cosh(t)]);
    }
    nodal.push(clippedRunsOf(points, inside, onPaper));
  }
  const crests = [];
  for (const sy of [-half, half]) {
    const reach = Math.max(...[inside[0], inside[2]].flatMap((x) => [inside[1], inside[3]].map((y) => Math.hypot(x - xs, y - sy))));
    for (let r = state.lambdaMm * (1 + (((phase / (2 * Math.PI)) % 1) + 1) % 1); r < reach; r += state.lambdaMm) {
      const points = [];
      const steps = Math.max(24, Math.round(r * 1.2));
      for (let index = 0; index <= steps; index++) {
        const a = (index / steps) * 2 * Math.PI;
        points.push([xs + r * Math.cos(a), sy + r * Math.sin(a)]);
      }
      crests.push(clippedRunsOf(points, inside, onPaper));
    }
  }
  return { nodal: nodal.join(""), crests: crests.join("") };
}
```

### examples/ripple-tank/ripple.css

```css
.rt .iso-plate {
  overflow: hidden;
}

.rt {
  --rt-sheet: #1d1d1d;
  --rt-tape: #232323;
}

.iso[data-theme="light"] .rt,
.rt[data-theme="light"] {
  --rt-sheet: #ffffff;
  --rt-tape: #f1f1ee;
}

.rt-stage {
  position: relative;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
  cursor: crosshair;
}

.rt-stage[data-gl] .rt-fallback {
  display: none;
}

.rt-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.rt-stage:focus-visible {
  outline: 1px solid var(--anatomy-muted);
  outline-offset: 6px;
}

.rt-stage > svg,
.rt-stage > canvas {
  display: block;
  width: 100%;
  height: auto;
}

.rt-stage > .rt-layer {
  position: absolute;
  inset: 0;
  height: 100% !important;
  pointer-events: none;
}

.iso:not([data-theme="light"]) .rt-paper-gl {
  mix-blend-mode: screen;
}

.rt-sheet > .iso-fill {
  fill: var(--rt-sheet);
}

.rt-tape > .iso-fill {
  fill: var(--rt-tape);
}

.rt-water > .iso-fill {
  fill: var(--anatomy-shade-2);
  opacity: calc(0.7 * (1 - var(--rt-lamp, 0)));
}

.iso[data-theme="light"] .rt-stage[data-gl] .rt-water > .iso-fill,
.rt[data-theme="light"] .rt-stage[data-gl] .rt-water > .iso-fill {
  opacity: 0;
}

.rt-lever {
  stroke-width: 1.4;
}

@media (max-width: 560px) {
  .rt .iso-plate {
    padding: 48px 6px 70px;
  }
}

@media (max-width: 560px) {
  .rt-stage {
    width: 118%;
    margin: -8% -9% -4%;
  }

  .rt-stage:focus-visible {
    outline: none;
  }

  .rt .iso-plate:has(.rt-stage:focus-visible) {
    outline: 1px solid var(--anatomy-muted);
    outline-offset: 4px;
  }
}
```

### examples/spot-plate/art.tsx

```tsx
import * as React from "react";
import { Dots, FaceText, Line, Solid } from "../../kit/react/draw";
import { BASE_ART, BOTTLE_ART, DECK_ART, LABEL, TRAY_ART } from "./geometry";
import { LiquidLive } from "./live";

function Lit({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <g data-part={id}>{children}</g>
  );
}

const BACK = (
  <g key="back">
    <Lit id="frame">
      <path className="iso-halo" d={BASE_ART.halo} />
      {BASE_ART.feet.map((parts, index) => (
        <g key={index}>
          {parts.map((paths, piece) => (
            <Solid key={piece} paths={paths} tone={piece ? "mid" : "lo"} crease="faint" />
          ))}
        </g>
      ))}
      <Solid paths={BASE_ART.slab} tone="mid" crease="faint" />
      <Line d={BASE_ART.groove} tone="lo" />
      <Line d={BASE_ART.inlay} tone="faint" />
      <Line d={BASE_ART.screwRings} tone="lo" />
      <Dots points={BASE_ART.screws} size={0.5} tone="mid" />
      <Solid className="ml-plate" paths={TRAY_ART.slab} tone="hi" crease="lo" />
      <Line d={TRAY_ART.groove} tone="lo" />
      <Line d={TRAY_ART.inlay} tone="faint" />
      {TRAY_ART.wells.map((well, index) => (
        <g key={index}>
          <path className="ml-floor" d={well.opening} />
          {well.wall ? <path className="ml-wall" d={well.wall} /> : null}
          <Line d={well.foot} tone="faint" />
          <Line d={well.opening} tone="mid" />
        </g>
      ))}
      <Dots points={TRAY_ART.counts} size={0.55} tone="mid" />
      <Line d={TRAY_ART.screwRings} tone="lo" />
      <Dots points={TRAY_ART.screws} size={0.5} tone="mid" />
    </Lit>
    <Lit id="apart">
      <Line d={TRAY_ART.minor} tone="lo" />
      <Line d={TRAY_ART.major} tone="mid" />
      <Line d={TRAY_ART.datum} tone="mid" />
      <Dots points={TRAY_ART.gapMarks} size={0.6} tone="hi" />
    </Lit>
  </g>
);

const DECK = (
  <g key="deck">
    <Lit id="frame">
      <Solid paths={DECK_ART.slab} tone="mid" crease="faint" />
      <Line d={DECK_ART.inlay} tone="faint" />
      <Line d={DECK_ART.screwRings} tone="lo" />
      <Dots points={DECK_ART.screws} size={0.45} tone="mid" />
      <Solid paths={BOTTLE_ART.coaster} tone="mid" crease="faint" />
      <Line d={BOTTLE_ART.coasterRing} tone="faint" />
      <Dots points={BOTTLE_ART.coasterDots} size={0.45} tone="mid" />
      <Solid className="ml-bottle" paths={BOTTLE_ART.body} tone="hi" crease="faint" />
      <Line d={BOTTLE_ART.foot} tone="faint" />
      <Line d={BOTTLE_ART.level} tone="lo" />
      <Line d={BOTTLE_ART.shine} tone="mid" />
      <Solid className="ml-bottle" paths={BOTTLE_ART.shoulder} tone="hi" crease="faint" />
      <Solid paths={BOTTLE_ART.neck} tone="mid" crease="faint" />
      <Solid paths={BOTTLE_ART.collar} tone="mid" crease="faint" />
      <Solid paths={BOTTLE_ART.cap} tone="hi" crease="lo" />
      <Line d={BOTTLE_ART.capKnurl} tone="lo" />
      <Line d={BOTTLE_ART.capRing} tone="faint" />
      <Solid paths={BOTTLE_ART.bulb} tone="mid" crease="faint" />
      <Line d={BOTTLE_ART.bulbShine} tone="lo" />
      <Line d={BOTTLE_ART.bulbRing} tone="faint" />
      <Dots points={[BOTTLE_ART.tip]} size={0.45} tone="mid" />
    </Lit>
    <Lit id="fan">
      <Line d={DECK_ART.guide} tone="faint" dashed />
      {DECK_ART.stops.map((paths, index) => (
        <Solid key={index} paths={paths} tone="mid" crease="faint" />
      ))}
      <Dots points={DECK_ART.stopTops} size={0.45} tone="hi" />
      <Solid paths={DECK_ART.bandBack} tone="mid" crease="faint" />
      <FaceText transform={DECK_ART.label} size={4.2} tone="lo">
        merge
      </FaceText>
      <Solid paths={DECK_ART.washer} tone="lo" crease="faint" />
    </Lit>
  </g>
);

const FRONT = (
  <Lit key="front" id="fan">
    <Solid paths={DECK_ART.bandFront} tone="mid" crease="faint" />
    <Line d={DECK_ART.bandLine} tone="faint" />
    <Line d={DECK_ART.minor} tone="lo" />
    <Line d={DECK_ART.major} tone="mid" />
    <Dots points={DECK_ART.gapDots} size={0.55} tone="hi" />
    <Dots points={[...DECK_ART.ends, DECK_ART.seam]} size={0.45} tone="mid" />
    <Solid paths={DECK_ART.cap} tone="mid" crease="faint" />
    <Solid paths={DECK_ART.nut} tone="hi" crease="lo" />
    <Line d={DECK_ART.nutKnurl} tone="lo" />
    <Line d={DECK_ART.nutRing} tone="faint" />
    <Dots points={[DECK_ART.pin]} size={0.6} tone="hi" />
  </Lit>
);

export function LiquidArt() {
  return <LiquidLive label={LABEL} back={BACK} deck={DECK} front={FRONT} />;
}
```

### examples/spot-plate/drops.ts

```ts
import { type Flat, iso, pathOf, type Plane } from "../../kit/iso-kit";
import { BIG_Y, CLIMB, FLOOR, GAPS, LIGHT, P, RA, RB, THICK, VIEW, fieldOf, rowX, rowY, spanOf, type Field } from "./rig";

const STEP = 2;
const FINE = 0.5;
const FINE_HALF = 6;
const NUDGE = -0.05;
const KISS = 0.75;
const WINDOW = 4;
const BEND = 0.3;
const BEVEL = 2.2;
const TAPER = 10;
const SHADES = 4;
const STRIP = 8;
const SHINE_IN = 3.4;
const SHINE_FACING = 0.82;
const FADE_SHARE = 0.3;
const FADE_MOST = 9;
const FADE_STEPS = 6;

interface Grid {
  values: Float32Array;
  us: Float64Array;
  vs: Float64Array;
}

function ticksOf(centre: number, before: number, after: number) {
  const ticks: number[] = [];
  for (let k = -Math.ceil(before / STEP); k <= Math.ceil(after / STEP); k++) {
    if (Math.abs(k * STEP) > FINE_HALF) ticks.push(centre + k * STEP);
  }
  const fine = Math.round(FINE_HALF / FINE);
  for (let k = -fine; k <= fine; k++) ticks.push(centre + k * FINE);
  return Float64Array.from(ticks.sort((a, b) => a - b));
}

function sample(field: Field, gap: number): Grid {
  const middle = RA + gap / 2;
  const us = ticksOf(middle, middle + RA + 6, spanOf(gap) + RB + 6 - middle);
  const vs = ticksOf(0, RA + 6, RA + 6);
  const nx = us.length;
  const ny = vs.length;
  const values = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) {
    const mirror = ny - 1 - j;
    if (mirror < j) {
      values.copyWithin(j * nx, mirror * nx, mirror * nx + nx);
      continue;
    }
    const v = vs[j]!;
    for (let i = 0; i < nx; i++) values[j * nx + i] = field(us[i]!, v);
  }
  return { values, us, vs };
}

const SEGMENTS: Record<number, [number, number][]> = {
  1: [[3, 2]],
  2: [[2, 1]],
  3: [[3, 1]],
  4: [[0, 1]],
  6: [[0, 2]],
  7: [[3, 0]],
  8: [[3, 0]],
  9: [[0, 2]],
  11: [[0, 1]],
  12: [[3, 1]],
  13: [[2, 1]],
  14: [[3, 2]],
};

function rings({ values, us, vs }: Grid, level: number): Plane[][] {
  const nx = us.length;
  const ny = vs.length;
  const at = (i: number, j: number) => values[j * nx + i]!;
  const links = new Map<number, number[]>();
  const points = new Map<number, Plane>();
  const pointOf = (id: number) => {
    if (points.has(id)) return;
    const cell = id >> 1;
    const i = cell % nx;
    const j = (cell - i) / nx;
    const down = id & 1;
    const a = at(i, j);
    const b = down ? at(i, j + 1) : at(i + 1, j);
    const t = Math.min(Math.max((level - a) / (b - a), 0), 1);
    points.set(id, down ? [us[i]!, vs[j]! + (vs[j + 1]! - vs[j]!) * t] : [us[i]! + (us[i + 1]! - us[i]!) * t, vs[j]!]);
  };
  const link = (a: number, b: number) => {
    pointOf(a);
    pointOf(b);
    (links.get(a) ?? links.set(a, []).get(a)!).push(b);
    (links.get(b) ?? links.set(b, []).get(b)!).push(a);
  };
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const tl = at(i, j);
      const tr = at(i + 1, j);
      const br = at(i + 1, j + 1);
      const bl = at(i, j + 1);
      const code = (tl < level ? 8 : 0) | (tr < level ? 4 : 0) | (br < level ? 2 : 0) | (bl < level ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const edges = [(j * nx + i) * 2, ((j * nx + i + 1) * 2) | 1, ((j + 1) * nx + i) * 2, ((j * nx + i) * 2) | 1];
      let pairs = SEGMENTS[code];
      if (!pairs) {
        const centre = (tl + tr + br + bl) / 4 < level;
        if (code === 5) pairs = centre ? [[3, 0], [2, 1]] : [[0, 1], [3, 2]];
        else pairs = centre ? [[0, 1], [3, 2]] : [[3, 0], [2, 1]];
      }
      for (const [a, b] of pairs) link(edges[a]!, edges[b]!);
    }
  }
  const seen = new Set<number>();
  const found: Plane[][] = [];
  for (const start of links.keys()) {
    if (seen.has(start)) continue;
    const ring: Plane[] = [];
    let previous = -1;
    let current = start;
    while (!seen.has(current)) {
      seen.add(current);
      ring.push(points.get(current)!);
      const next = links.get(current)!.find((candidate) => candidate !== previous && !seen.has(candidate));
      if (next === undefined) break;
      previous = current;
      current = next;
    }
    if (ring.length > 3) found.push(ring);
  }
  return found;
}

function simplify(points: Plane[], tolerance: number): Plane[] {
  if (points.length < 3) return points;
  const first = points[0]!;
  const last = points[points.length - 1]!;
  const dx = last[0] - first[0];
  const dy = last[1] - first[1];
  const length = Math.hypot(dx, dy) || 1;
  let worst = 0;
  let index = 0;
  for (let step = 1; step < points.length - 1; step++) {
    const point = points[step]!;
    const off = Math.abs((point[0] - first[0]) * dy - (point[1] - first[1]) * dx) / length;
    if (off > worst) {
      worst = off;
      index = step;
    }
  }
  if (worst <= tolerance) return [first, last];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)];
}

function simplifyRing(ring: Plane[], tolerance: number): Plane[] {
  let far = 0;
  let best = 0;
  for (let index = 1; index < ring.length; index++) {
    const distance = Math.hypot(ring[index]![0] - ring[0]![0], ring[index]![1] - ring[0]![1]);
    if (distance > best) {
      best = distance;
      far = index;
    }
  }
  const one = simplify(ring.slice(0, far + 1), tolerance);
  const two = simplify([...ring.slice(far), ring[0]!], tolerance);
  return [...one.slice(0, -1), ...two.slice(0, -1)];
}

function signedArea(points: Plane[] | Flat[]) {
  let area = 0;
  for (let index = 0; index < points.length; index++) {
    const [ax, ay] = points[index]!;
    const [bx, by] = points[(index + 1) % points.length]!;
    area += ax * by - bx * ay;
  }
  return area / 2;
}

const oriented = (points: Flat[]) => (signedArea(points) < 0 ? [...points].reverse() : points);

function runsOf(flags: boolean[], want: boolean) {
  const count = flags.length;
  const runs: number[][] = [];
  const start = flags.findIndex((flag, index) => flag !== flags[(index + count - 1) % count]);
  if (start < 0) return flags[0] === want ? [Array.from({ length: count + 1 }, (_, index) => index % count)] : [];
  let run: number[] | null = null;
  for (let step = 0; step < count; step++) {
    const index = (start + step) % count;
    if (flags[index] === want) {
      if (!run) run = [index];
      run.push((index + 1) % count);
    } else if (run) {
      runs.push(run);
      run = null;
    }
  }
  if (run) runs.push(run);
  return runs;
}

export interface GlassShape {
  fill: string;
  shades: { d: string; shade: number }[];
  top: string;
  crease: string;
  bevel: string;
  outline: string;
  shine: string;
  depth: number;
}

const ease = (t: number) => t * t * (3 - 2 * t);

type Hidden = (x: number, y: number, z: number, edge: number) => boolean;

function hiddenBy(ring: Plane[], top: number): Hidden {
  const count = ring.length;
  const xs = new Float64Array(count);
  const ys = new Float64Array(count);
  for (let index = 0; index < count; index++) {
    xs[index] = ring[index]![0];
    ys[index] = ring[index]![1];
  }
  const inside = (x: number, y: number) => {
    let hit = false;
    for (let index = 0, previous = count - 1; index < count; previous = index++) {
      const ay = ys[index]!;
      const by = ys[previous]!;
      if (ay > y !== by > y && x < ((xs[previous]! - xs[index]!) * (y - ay)) / (by - ay) + xs[index]!) hit = !hit;
    }
    return hit;
  };
  return (x, y, z, edge) => {
    const reach = (top - z) / CLIMB;
    if (reach <= 0) return false;
    if (inside(x + VIEW[0] * 0.05, y + VIEW[1] * 0.05)) return true;
    const fx = x + VIEW[0] * reach;
    const fy = y + VIEW[1] * reach;
    const left = Math.min(x, fx);
    const right = Math.max(x, fx);
    const low = Math.min(y, fy);
    const high = Math.max(y, fy);
    for (let index = 0; index < count; index++) {
      if (index === edge || (edge < 0 && (index === -edge - 1 || (index + 1) % count === -edge - 1))) continue;
      const next = index + 1 === count ? 0 : index + 1;
      const ax = xs[index]!;
      const ay = ys[index]!;
      const bx = xs[next]!;
      const by = ys[next]!;
      if ((ax < left && bx < left) || (ax > right && bx > right) || (ay < low && by < low) || (ay > high && by > high)) continue;
      const ex = bx - ax;
      const ey = by - ay;
      const cross = VIEW[0] * ey - VIEW[1] * ex;
      if (Math.abs(cross) < 1e-12) continue;
      const ox = ax - x;
      const oy = ay - y;
      const t = (ox * ey - oy * ex) / cross;
      const u = (ox * VIEW[1] - oy * VIEW[0]) / cross;
      if (t > 0.05 && t < reach && u >= 0 && u <= 1) return true;
    }
    return false;
  };
}

function visibleRuns(ring: Plane[], run: number[], z: number, hidden: Hidden): Flat[][] {
  const runs: Flat[][] = [];
  let line: Flat[] = [];
  const shown = run.map((index) => !hidden(ring[index]![0], ring[index]![1], z, -index - 1));
  const lift = ([x, y]: Plane) => iso([x, y, z], P);
  const cut = (edge: number, fromShown: boolean): Plane => {
    const a = ring[edge]!;
    const b = ring[(edge + 1) % ring.length]!;
    let low = 0;
    let high = 1;
    for (let round = 0; round < 14; round++) {
      const mid = (low + high) / 2;
      const seen = !hidden(a[0] + (b[0] - a[0]) * mid, a[1] + (b[1] - a[1]) * mid, z, edge);
      if (seen === fromShown) low = mid;
      else high = mid;
    }
    const t = (low + high) / 2;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  for (let index = 0; index < run.length; index++) {
    const point = ring[run[index]!]!;
    if (index > 0 && shown[index] !== shown[index - 1]) {
      const edge = cut(run[index - 1]!, shown[index - 1]!);
      if (shown[index - 1]) {
        line.push(lift(edge));
        if (line.length > 1) runs.push(line);
        line = [];
      } else {
        line = [lift(edge)];
      }
    }
    if (shown[index]) line.push(lift(point));
  }
  if (line.length > 1) runs.push(line);
  return runs;
}

function solidOf(ring: Plane[], z: number, height: number, occlude: boolean): GlassShape {
  const count = ring.length;
  const counter = signedArea(ring) > 0;
  const normals = ring.map(([ax, ay], index) => {
    const [bx, by] = ring[(index + 1) % count]!;
    const dx = bx - ax;
    const dy = by - ay;
    const length = Math.hypot(dx, dy) || 1;
    return (counter ? [dy / length, -dx / length] : [-dy / length, dx / length]) as Plane;
  });
  const facing = normals.map(([nx, ny]) => nx * VIEW[0] + ny * VIEW[1] > 1e-9);
  const top = ring.map(([x, y]) => iso([x, y, z + height], P));
  const bottom = ring.map(([x, y]) => iso([x, y, z], P));
  const hidden = occlude ? hiddenBy(ring, z + height) : null;

  const strips: { depth: number; shade: number; d: string }[] = [];
  let open: { from: number; to: number; shade: number } | null = null;
  const close = () => {
    if (!open) return;
    const upper: Flat[] = [];
    const lower: Flat[] = [];
    let depth = 0;
    for (let index = open.from; index <= open.to + 1; index++) {
      const point = index % count;
      upper.push(top[point]!);
      lower.push(bottom[point]!);
      depth += ring[point]![0] * VIEW[0] + ring[point]![1] * VIEW[1];
    }
    strips.push({ depth: depth / upper.length, shade: open.shade, d: pathOf(oriented([...upper, ...lower.reverse()]), true) });
    open = null;
  };
  for (let index = 0; index < count; index++) {
    if (!facing[index]) {
      close();
      continue;
    }
    const [nx, ny] = normals[index]!;
    const lit = (nx * LIGHT[0] + ny * LIGHT[1] + 1) / 2;
    const shade = Math.min(SHADES - 1, Math.max(0, Math.floor(lit * SHADES)));
    if (open && open.shade === shade && index - open.from < STRIP) open.to = index;
    else {
      close();
      open = { from: index, to: index, shade };
    }
  }
  close();
  strips.sort((a, b) => a.depth - b.depth);
  const shades: { d: string; shade: number }[] = [];
  for (const strip of strips) {
    const last = shades[shades.length - 1];
    if (last && last.shade === strip.shade) last.d += strip.d;
    else shades.push({ d: strip.d, shade: strip.shade });
  }

  const inward = (index: number, by: number): Plane => {
    const [ax, ay] = normals[(index + count - 1) % count]!;
    const [bx, by2] = normals[index]!;
    const mx = ax + bx;
    const my = ay + by2;
    const length = Math.hypot(mx, my) || 1;
    const [x, y] = ring[index]!;
    return [x - (mx / length) * by, y - (my / length) * by];
  };

  const crease: string[] = [];
  const outline: string[] = [];
  const bevel: string[] = [];
  for (const run of runsOf(facing, false)) outline.push(pathOf(run.map((index) => top[index]!)));
  for (const run of runsOf(facing, true)) {
    crease.push(pathOf(run.map((index) => top[index]!)));
    if (hidden) for (const seen of visibleRuns(ring, run, z, hidden)) outline.push(pathOf(seen));
    else outline.push(pathOf(run.map((index) => bottom[index]!)));
    const along = [0];
    for (let step = 1; step < run.length; step++) {
      const [ax, ay] = ring[run[step - 1]!]!;
      const [bx, by] = ring[run[step]!]!;
      along.push(along[step - 1]! + Math.hypot(bx - ax, by - ay));
    }
    const total = along[along.length - 1]!;
    bevel.push(
      pathOf(
        run.map((index, step) => {
          const near = Math.min(along[step]!, total - along[step]!);
          const [x, y] = inward(index, BEVEL * ease(Math.min(1, near / TAPER)));
          return iso([x, y, z + height], P);
        }),
      ),
    );
  }
  for (let index = 0; index < count; index++) {
    if (facing[(index + count - 1) % count] === facing[index]) continue;
    const [x, y] = ring[index]!;
    let from = z;
    if (hidden && hidden(x, y, z, -index - 1)) {
      let low = z;
      let high = z + height;
      for (let round = 0; round < 12; round++) {
        const mid = (low + high) / 2;
        if (hidden(x, y, mid, -index - 1)) low = mid;
        else high = mid;
      }
      from = high;
    }
    if (z + height - from > 0.05) outline.push(pathOf([top[index]!, iso([x, y, from], P)]));
  }

  const toward = normals.map(([nx, ny], index) => {
    const [px, py] = normals[(index + count - 1) % count]!;
    return ((nx + px) * LIGHT[0] + (ny + py) * LIGHT[1]) / 2 > SHINE_FACING;
  });
  const shine = runsOf(toward, true)
    .filter((run) => run.length > 3)
    .map((run) => pathOf(run.slice(1, -1).map((index) => iso([...inward(index, SHINE_IN), z + height] as [number, number, number], P))))
    .join("");

  const cx = ring.reduce((sum, [x]) => sum + x, 0) / count;
  const cy = ring.reduce((sum, [, y]) => sum + y, 0) / count;
  return {
    fill: [pathOf(oriented(top), true), pathOf(oriented(bottom), true)].join(""),
    shades,
    top: pathOf(oriented(top), true),
    crease: crease.join(""),
    bevel: bevel.join(""),
    outline: outline.join(""),
    shine,
    depth: cx * VIEW[0] + cy * VIEW[1],
  };
}

export interface Glint {
  d: string;
  alpha: number;
}

export interface RowShape {
  row: number;
  gap: number;
  joined: boolean;
  glass: GlassShape[];
  neck: Glint[];
}

const atTop = (points: Plane[]) => points.map(([x, y]) => iso([x, y, FLOOR + THICK], P));

function concaveRuns(ring: Plane[]): number[][] {
  const count = ring.length;
  const along = [0];
  for (let index = 0; index < count; index++) {
    const [ax, ay] = ring[index]!;
    const [bx, by] = ring[(index + 1) % count]!;
    along.push(along[index]! + Math.hypot(bx - ax, by - ay));
  }
  const total = along[count]!;
  const pointAt = (distance: number): Plane => {
    const s = ((distance % total) + total) % total;
    let low = 0;
    let high = count;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (along[mid]! <= s) low = mid;
      else high = mid;
    }
    const [ax, ay] = ring[low]!;
    const [bx, by] = ring[(low + 1) % count]!;
    const t = (s - along[low]!) / Math.max(along[low + 1]! - along[low]!, 1e-9);
    return [ax + (bx - ax) * t, ay + (by - ay) * t];
  };
  const turn = signedArea(ring) > 0 ? 1 : -1;
  const flags = ring.map(([x, y], index) => {
    const [ax, ay] = pointAt(along[index]! - WINDOW);
    const [bx, by] = pointAt(along[index]! + WINDOW);
    return turn * ((x - ax) * (by - y) - (y - ay) * (bx - x)) < -BEND;
  });
  return runsOf(flags, true).filter((run) => run.length > 2);
}

function glintsOf(points: Flat[]): Glint[] {
  const along = [0];
  for (let index = 1; index < points.length; index++) {
    along.push(along[index - 1]! + Math.hypot(points[index]![0] - points[index - 1]![0], points[index]![1] - points[index - 1]![1]));
  }
  const total = along[along.length - 1]!;
  if (total < 0.5) return [];
  const cut = (from: number, to: number): Flat[] => {
    const out: Flat[] = [];
    const place = (distance: number) => {
      let index = 1;
      while (index < along.length - 1 && along[index]! < distance) index++;
      const t = (distance - along[index - 1]!) / Math.max(along[index]! - along[index - 1]!, 1e-9);
      const [ax, ay] = points[index - 1]!;
      const [bx, by] = points[index]!;
      return [ax + (bx - ax) * t, ay + (by - ay) * t] as Flat;
    };
    out.push(place(from));
    for (let index = 0; index < points.length; index++) if (along[index]! > from && along[index]! < to) out.push(points[index]!);
    out.push(place(to));
    return out;
  };
  const fade = Math.min(total * FADE_SHARE, FADE_MOST);
  const glints: Glint[] = [];
  let before = 0;
  for (let layer = 0; layer < FADE_STEPS; layer++) {
    const now = layer === FADE_STEPS - 1 ? 1 : ease((layer + 1) / FADE_STEPS);
    const alpha = Math.round((1 - (1 - now) / (1 - before)) * 100) / 100;
    before = now;
    const inset = (fade * layer) / (FADE_STEPS - 1);
    glints.push({ d: pathOf(cut(inset, total - inset)), alpha });
  }
  return glints;
}

const cache = new Map<number, RowShape>();
const CACHE_MOST = 420;

export const keyOf = (merge: number) => Math.round(merge * 4);

export function rowOf(row: number, merge: number): RowShape {
  const gap = GAPS[row]!;
  const plain = gap >= 2 * merge;
  const key = row * 1000 + (plain ? 999 : keyOf(merge));
  const known = cache.get(key);
  if (known) return known;
  const exact = plain ? 0 : keyOf(merge) / 4;
  const x0 = rowX(row);
  const y0 = rowY(row) + BIG_Y;
  const toWorld = ([u, v]: Plane): Plane => [x0 + v, y0 + u];
  const field = fieldOf(gap, exact);
  const kiss = !plain && keyOf(merge) === gap * 4;
  const level = kiss ? field(RA + gap / 2, KISS) : NUDGE;
  const found = rings(sample(field, gap), level).map((ring) => simplifyRing(ring, 0.06));
  const joined = gap < exact && found.length === 1;
  const whole = found.length === 1;
  const glass = found.map((local) => solidOf(local.map(toWorld), FLOOR, THICK, whole)).sort((a, b) => a.depth - b.depth);
  const neck = joined ? concaveRuns(found[0]!.map(toWorld)).flatMap((run) => glintsOf(atTop(run.map((index) => toWorld(found[0]![index]!))))) : [];
  const shape: RowShape = { row, gap, joined, glass, neck };
  if (cache.size >= CACHE_MOST) cache.delete(cache.keys().next().value!);
  cache.set(key, shape);
  return shape;
}

export const rowsOf = (merge: number) => GAPS.map((_, row) => rowOf(row, merge));
```

### examples/spot-plate/fan.ts

```ts
import { extrude, iso, pathOf, type Plane } from "../../kit/iso-kit";
import { BLADE_LONG, BLADE_Z, DECK_H, GAPS, LEAD_H, LEAD_LONG, P, PIVOT, ROWS, angleOf, thicknessOf } from "./rig";

const RADIANS = Math.PI / 180;
const BUTT = 7.2;
const TIP = 4.2;
const LEAD_TIP = 3.2;
const ARC = 10;

export interface BladePose {
  fill: string;
  shades: string[];
  top: string;
  crease: string;
  outline: string;
  line: string;
}

export interface FanPose {
  blades: BladePose[];
  halo: string;
  out: boolean[];
}

function outlineOf(length: number, tip: number): Plane[] {
  const out: Plane[] = [];
  for (let step = 0; step <= ARC; step++) {
    const angle = -90 + (180 * step) / ARC;
    out.push([length + tip * Math.cos(angle * RADIANS), tip * Math.sin(angle * RADIANS)]);
  }
  for (let step = 0; step <= ARC; step++) {
    const angle = 90 + (180 * step) / ARC;
    out.push([BUTT * Math.cos(angle * RADIANS), BUTT * Math.sin(angle * RADIANS)]);
  }
  return out;
}

const BLADE = outlineOf(BLADE_LONG, TIP);
const LEAD = outlineOf(LEAD_LONG, LEAD_TIP);

function place(shape: Plane[], degrees: number): Plane[] {
  const a = degrees * RADIANS;
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  const nx = Math.cos(a);
  const ny = Math.sin(a);
  return shape.map(([u, v]) => [PIVOT[0] + u * dx + v * nx, PIVOT[1] + u * dy + v * ny]);
}

function along(degrees: number, from: number, to: number, z: number) {
  const a = degrees * RADIANS;
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  return pathOf([iso([PIVOT[0] + from * dx, PIVOT[1] + from * dy, z], P), iso([PIVOT[0] + to * dx, PIVOT[1] + to * dy, z], P)]);
}

function bladeAt(shape: Plane[], degrees: number, z: number, height: number, length: number): BladePose {
  const ring = place(shape, degrees);
  const solid = extrude(ring, z, height, P, { convex: true });
  return {
    fill: solid.fill,
    shades: solid.shades ?? [],
    top: solid.top,
    crease: solid.crease,
    outline: solid.outline,
    line: along(degrees, 13, length - 6, z + height),
  };
}

export function fanOf(merge: number): FanPose {
  const lead = angleOf(merge);
  const blades: BladePose[] = [];
  const halo: string[] = [];
  const out: boolean[] = [];
  GAPS.forEach((gap, index) => {
    const angle = Math.min(lead, angleOf(gap));
    out.push(gap < merge);
    blades.push(bladeAt(BLADE, angle, BLADE_Z[index]!, thicknessOf(gap), BLADE_LONG));
    halo.push(pathOf(place(BLADE, angle).map(([x, y]) => iso([x, y, DECK_H], P)), true));
  });
  blades.push(bladeAt(LEAD, lead, BLADE_Z[ROWS]!, LEAD_H, LEAD_LONG));
  halo.push(pathOf(place(LEAD, lead).map(([x, y]) => iso([x, y, DECK_H], P)), true));
  return { blades, halo: halo.join(""), out };
}
```

### examples/spot-plate/figure.tsx

```tsx
import { Plate } from "../../kit/react/draw";
import { LiquidArt } from "./art";
import { GAPS, MERGE, RADII, bladesOutOf, joinedListOf, readoutOf } from "./rig";
import "./spot-plate.css";

const [LARGE, SMALL] = RADII;

export function SpotPlateFigure() {
  return (
    <Plate
      fig="Fig 7"
      title="Spot plate"
      hint="Slide across to open the fan"
      readout={readoutOf(MERGE)}
      keys={[
        { mark: "raised", label: `Joined: one piece of glass, R${LARGE} + R${SMALL}` },
        { mark: "edge", label: "The neck, where a pair runs together" },
        { mark: "lit", label: "The merge blade" },
      ]}
      caption={`A spot plate with six channels, each holding a pair of glass drops at gaps from ${GAPS[0]} to ${GAPS[GAPS.length - 1]} px. Each pair is drawn from one distance field, so a pair closer than merge runs together into one piece of glass. The fan sets merge: each feeler blade stops at its own gap. At ${MERGE} px the ${joinedListOf(MERGE)} pairs have joined, so ${bladesOutOf(MERGE)}.`}
    >
      <LiquidArt />
    </Plate>
  );
}
```

### examples/spot-plate/geometry.ts

```ts
import { circleRing, extrude, insetPlan, onTop, pathOf, type Plan, type Plane, planOutline, type Point3, ringOf, type SolidPaths, topMatrix } from "../../kit/iso-kit";
import {
  BASE,
  BASE_H,
  BOTTLE,
  DATUM_Y,
  DECK,
  DECK_H,
  FOOT_H,
  GAPS,
  MERGE_MOST,
  P,
  PIVOT,
  SCALE_R,
  STACK_TOP,
  STOP_R,
  SWEEP,
  TRAY,
  TRAY_H,
  FLOOR,
  VIEW,
  WASHER_H,
  WELL_D,
  WELL_HALF,
  WELLS,
  BORDER,
  angleOf,
  at,
  rowX,
  rowY,
  ROW_RIM,
} from "./rig";

const RADIANS = Math.PI / 180;
const VIEW_ANGLE = Math.atan2(VIEW[1], VIEW[0]);

const line = (points: Point3[]) => pathOf(points.map(at));
const lines = (runs: Point3[][]) => runs.map(line).join("");

function clean(ring: Plane[]): Plane[] {
  return ring.filter(([x, y], index) => {
    const [nx, ny] = ring[(index + 1) % ring.length]!;
    return Math.hypot(nx - x, ny - y) > 1e-6;
  });
}

const solid = (plan: Plan, z: number, height: number, steps = 6, bevel = 0): SolidPaths =>
  extrude(clean(ringOf(plan, steps)), z, height, P, { convex: true, bevel });

const cyl = (x: number, y: number, r: number, z: number, h: number, steps = 28): SolidPaths => extrude(circleRing(x, y, r, steps), z, h, P);

const ring = (x: number, y: number, r: number, z: number, steps = 24) => onTop(circleRing(x, y, r, steps), z, P, true);

function knurl(x: number, y: number, r: number, z0: number, z1: number, count = 9) {
  const runs: Point3[][] = [];
  for (let index = 0; index < count; index++) {
    const angle = VIEW_ANGLE - Math.PI * 0.42 + (Math.PI * 0.84 * index) / (count - 1);
    const px = x + r * Math.cos(angle);
    const py = y + r * Math.sin(angle);
    runs.push([
      [px, py, z0 + 0.4],
      [px, py, z1 - 0.4],
    ]);
  }
  return lines(runs);
}

function normalsOf(points: Plane[]) {
  const count = points.length;
  let area = 0;
  for (let index = 0; index < count; index++) {
    const [ax, ay] = points[index]!;
    const [bx, by] = points[(index + 1) % count]!;
    area += ax * by - bx * ay;
  }
  const counter = area > 0;
  return points.map(([ax, ay], index) => {
    const [bx, by] = points[(index + 1) % count]!;
    const dx = bx - ax;
    const dy = by - ay;
    const length = Math.hypot(dx, dy) || 1;
    return (counter ? [dy / length, -dx / length] : [-dy / length, dx / length]) as Plane;
  });
}

function runOf(points: Plane[], want: boolean) {
  const count = points.length;
  const facing = normalsOf(points).map(([nx, ny]) => nx * VIEW[0] + ny * VIEW[1] > 1e-9);
  const start = facing.findIndex((flag, index) => flag === want && facing[(index + count - 1) % count] !== want);
  if (start < 0) return [] as Plane[];
  const run: Plane[] = [points[start]!];
  for (let step = 0; step < count && facing[(start + step) % count] === want; step++) run.push(points[(start + step + 1) % count]!);
  return run;
}

const visibleRun = (plan: Plan, z: number, steps = 8) => onTop(runOf(clean(ringOf(plan, steps)), true), z, P);

const corners = ({ x, y, w, d }: Plan, inset: number): Plane[] => [
  [x + inset, y + inset],
  [x + w - inset, y + inset],
  [x + w - inset, y + d - inset],
  [x + inset, y + d - inset],
];

const FEET = corners(BASE, 18);
const BASE_SCREWS = corners(BASE, 6);

export const BASE_ART = {
  halo: solid(insetPlan(BASE, 6), -BASE_H - FOOT_H, 0.4, 8).fill,
  feet: FEET.map(([x, y]) => [cyl(x, y, 3.6, -BASE_H - FOOT_H, FOOT_H - 1.2, 24), cyl(x, y, 4.8, -BASE_H - 1.2, 1.2, 28)]),
  slab: solid(BASE, -BASE_H, BASE_H, 10, 2.2),
  groove: visibleRun(BASE, -BASE_H * 0.45, 10),
  inlay: planOutline(insetPlan(BASE, 4), 0, P, 8),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  screwRings: BASE_SCREWS.map(([x, y]) => ring(x, y, 1.6, 0, 18)).join(""),
};

function wellOf(plan: Plan) {
  const points = clean(ringOf(plan, 12));
  const back = runOf(points, false);
  const wall = back.length > 1 ? pathOf([...back.map(([x, y]) => at([x, y, TRAY_H])), ...[...back].reverse().map(([x, y]) => at([x, y, FLOOR]))], true) : "";
  return {
    opening: onTop(points, TRAY_H, P, true),
    wall,
    foot: onTop(back, FLOOR, P),
  };
}

const RULE_X = WELL_HALF + 2.2;
const RULE_MINOR = 2.2;
const RULE_MAJOR = 4.6;
const RULE_REACH = MERGE_MOST;

function rulerOf(row: number) {
  const x0 = rowX(row) + RULE_X;
  const minor: Point3[][] = [];
  const major: Point3[][] = [];
  for (let step = 0; step <= RULE_REACH; step += 2) {
    const y = rowY(row) + DATUM_Y + step;
    (step % 8 === 0 ? major : minor).push([
      [x0, y, TRAY_H],
      [x0 + (step % 8 === 0 ? RULE_MAJOR : RULE_MINOR), y, TRAY_H],
    ]);
  }
  return { minor, major };
}

const RULERS = GAPS.map((_, row) => rulerOf(row));

const countY = (row: number) => rowY(row) + WELL_D + (row < 3 ? ROW_RIM : BORDER) / 2;

const TRAY_SCREWS = corners(TRAY, 7);

export const TRAY_ART = {
  screws: TRAY_SCREWS.map(([x, y]) => at([x, y, TRAY_H])),
  screwRings: TRAY_SCREWS.map(([x, y]) => ring(x, y, 1.7, TRAY_H, 18)).join(""),
  slab: solid(TRAY, 0, TRAY_H, 10, 2.4),
  groove: visibleRun(TRAY, TRAY_H * 0.42, 10),
  inlay: planOutline(insetPlan(TRAY, 4.2), TRAY_H, P, 10),
  wells: WELLS.map(wellOf),
  minor: lines(RULERS.flatMap((ruler) => ruler.minor)),
  major: lines(RULERS.flatMap((ruler) => ruler.major)),
  datum: lines(
    GAPS.map((_, row) => [
      [rowX(row) - WELL_HALF - 3.4, rowY(row) + DATUM_Y, TRAY_H],
      [rowX(row) - WELL_HALF - 0.8, rowY(row) + DATUM_Y, TRAY_H],
    ]),
  ),
  gapMarks: GAPS.map((gap, row) => at([rowX(row) + RULE_X + RULE_MAJOR + 2.4, rowY(row) + DATUM_Y + gap, TRAY_H])),
  counts: GAPS.flatMap((_, row) =>
    Array.from({ length: row + 1 }, (__, dot) => at([rowX(row) + (dot - row / 2) * 3.2, countY(row), TRAY_H])),
  ),
};

function sector(r0: number, r1: number, from: number, to: number, steps = 40): Plane[] {
  const out: Plane[] = [];
  const point = (r: number, degrees: number): Plane => [PIVOT[0] + r * Math.sin(degrees * RADIANS), PIVOT[1] - r * Math.cos(degrees * RADIANS)];
  for (let step = 0; step <= steps; step++) out.push(point(r1, from + ((to - from) * step) / steps));
  for (let step = steps; step >= 0; step--) out.push(point(r0, from + ((to - from) * step) / steps));
  return out;
}

const polar = (r: number, degrees: number, z: number): Point3 => [PIVOT[0] + r * Math.sin(degrees * RADIANS), PIVOT[1] - r * Math.cos(degrees * RADIANS), z];

const BAND_IN = SCALE_R - 2;
const BAND_OUT = SCALE_R + 10;
const BAND_FROM = -7;
const BAND_TO = SWEEP + 7;
const BAND_SPLIT = (Math.atan2(VIEW[1], VIEW[0]) * 180) / Math.PI;
const BAND_TOP = STACK_TOP;

function scaleTicks() {
  const minor: Point3[][] = [];
  const major: Point3[][] = [];
  for (let merge = 0; merge <= MERGE_MOST; merge += 2) {
    const angle = angleOf(merge);
    const long = merge % 8 === 0;
    (long ? major : minor).push([polar(BAND_IN + 1.2, angle, BAND_TOP), polar(BAND_IN + (long ? 6 : 3.6), angle, BAND_TOP)]);
  }
  return { minor: lines(minor), major: lines(major) };
}

const TICKS = scaleTicks();

const DECK_SCREWS = corners(DECK, 6);

const STOPS = GAPS.map((gap) => polar(STOP_R, angleOf(gap), DECK_H));

export const DECK_ART = {
  slab: solid(DECK, 0, DECK_H, 8, 1.6),
  inlay: planOutline(insetPlan(DECK, 3.4), DECK_H, P, 8),
  screws: DECK_SCREWS.map(([x, y]) => at([x, y, DECK_H])),
  screwRings: DECK_SCREWS.map(([x, y]) => ring(x, y, 1.5, DECK_H, 18)).join(""),
  guide: onTop(
    Array.from({ length: 61 }, (_, step) => {
      const [x, y] = polar(STOP_R + 3, (SWEEP * step) / 60, DECK_H);
      return [x, y] as Plane;
    }),
    DECK_H,
    P,
  ),
  stops: STOPS.map(([x, y]) => cyl(x, y, 1.3, DECK_H, 1.8, 16)),
  stopTops: STOPS.map(([x, y]) => at([x, y, DECK_H + 1.8])),
  bandBack: extrude(sector(BAND_IN, BAND_OUT, BAND_FROM, BAND_SPLIT, 24), DECK_H, BAND_TOP - DECK_H, P, { convex: false }),
  bandFront: extrude(sector(BAND_IN, BAND_OUT, BAND_SPLIT, BAND_TO, 64), DECK_H, BAND_TOP - DECK_H, P, { convex: false }),
  seam: at(polar((BAND_IN + BAND_OUT) / 2, BAND_SPLIT, BAND_TOP)),
  bandLine: onTop(sector(BAND_OUT - 1.6, BAND_OUT - 1.6, BAND_FROM + 1.2, BAND_TO - 1.2, 96).slice(0, 97), BAND_TOP, P),
  minor: TICKS.minor,
  major: TICKS.major,
  gapDots: GAPS.map((gap) => at(polar(BAND_OUT - 3.6, angleOf(gap), BAND_TOP))),
  ends: [0, SWEEP].map((angle) => at(polar(BAND_OUT - 3.6, angle, BAND_TOP))),
  label: topMatrix([PIVOT[0] - 13, PIVOT[1] + 150], DECK_H, P, "x"),
  washer: cyl(PIVOT[0], PIVOT[1], 9.4, DECK_H, WASHER_H, 32),
  cap: cyl(PIVOT[0], PIVOT[1], 8.2, STACK_TOP, 0.8, 32),
  nut: cyl(PIVOT[0], PIVOT[1], 5.8, STACK_TOP + 0.8, 4.2, 28),
  nutKnurl: knurl(PIVOT[0], PIVOT[1], 5.8, STACK_TOP + 0.8, STACK_TOP + 5, 13),
  nutRing: ring(PIVOT[0], PIVOT[1], 3.2, STACK_TOP + 5, 20),
  pin: at([PIVOT[0], PIVOT[1], STACK_TOP + 5]),
};

const [BX, BY] = BOTTLE;
const COASTER_TOP = DECK_H + 2;
const BODY_R = 19;
const BODY_TOP = COASTER_TOP + 32;
const SHOULDER_TOP = BODY_TOP + 2.2;
const NECK_TOP = SHOULDER_TOP + 2.2;
const COLLAR_TOP = NECK_TOP + 2.6;
const CAP_TOP = COLLAR_TOP + 11;
const BULB_TOP = CAP_TOP + 10;
const SHINE_ANGLE = VIEW_ANGLE + 0.95;
const shineAt = (r: number, z0: number, z1: number) =>
  line([
    [BX + r * Math.cos(SHINE_ANGLE), BY + r * Math.sin(SHINE_ANGLE), z0],
    [BX + r * Math.cos(SHINE_ANGLE), BY + r * Math.sin(SHINE_ANGLE), z1],
  ]);

export const BOTTLE_ART = {
  coaster: cyl(BX, BY, 25, DECK_H, COASTER_TOP - DECK_H, 44),
  coasterRing: ring(BX, BY, 22.6, COASTER_TOP, 40),
  coasterDots: [0, 1, 2, 3].map((index) => {
    const angle = Math.PI / 4 + (Math.PI / 2) * index;
    return at([BX + 23.8 * Math.cos(angle), BY + 23.8 * Math.sin(angle), COASTER_TOP]);
  }),
  body: cyl(BX, BY, BODY_R, COASTER_TOP, BODY_TOP - COASTER_TOP, 44),
  level: onTop(runOf(clean(circleRing(BX, BY, BODY_R, 44)), true), COASTER_TOP + 21, P),
  foot: onTop(runOf(clean(circleRing(BX, BY, BODY_R, 44)), true), COASTER_TOP + 2.4, P),
  shine: shineAt(BODY_R, COASTER_TOP + 5, BODY_TOP - 4),
  shoulder: cyl(BX, BY, 15.5, BODY_TOP, SHOULDER_TOP - BODY_TOP, 40),
  neck: cyl(BX, BY, 11, SHOULDER_TOP, NECK_TOP - SHOULDER_TOP, 36),
  collar: cyl(BX, BY, 9.4, NECK_TOP, COLLAR_TOP - NECK_TOP, 36),
  cap: cyl(BX, BY, 10, COLLAR_TOP, CAP_TOP - COLLAR_TOP, 36),
  capKnurl: knurl(BX, BY, 10, COLLAR_TOP + 1, CAP_TOP - 1, 15),
  capRing: ring(BX, BY, 7.2, CAP_TOP, 32),
  bulb: cyl(BX, BY, 6, CAP_TOP, BULB_TOP - CAP_TOP, 32),
  bulbShine: shineAt(6, CAP_TOP + 2, BULB_TOP - 2),
  bulbRing: ring(BX, BY, 3.4, BULB_TOP, 24),
  tip: at([BX, BY, BULB_TOP]),
};

export const LABEL = `A lab spot plate on a bench. The plate has six channels, each holding a pair of glass drops, R30 and R22, at gaps of ${GAPS.join(", ")} px, drawn to scale against a ruler on the rim. On the right, beside a dropper bottle, a fan of six feeler blades, one for each gap, turns on a pivot over a protractor marked 0 to ${MERGE_MOST} px; the top blade is merge. As it opens, each blade stops at its own gap, and the pair with that gap runs together into one piece of glass.`;
```

### examples/spot-plate/live.tsx

```tsx
"use client";

import * as React from "react";
import { IsoFigure } from "../../kit/react/draw";
import { asksForStillness, useReadout } from "../../kit/react/live";
import { keyOf, rowsOf, type GlassShape, type RowShape } from "./drops";
import { fanOf, type FanPose } from "./fan";
import { HEIGHT, MERGE, MERGE_LEAST, MERGE_MOST, MERGE_STEP, ROWS, WIDTH, mergeAtX, readoutOf, roundMerge, spokenOf } from "./rig";

const FOLLOW = 150;
const GLIDE = 560;
const SETTLED = 0.004;
const TOUR_FIRST = 1800;
const TOUR_BACK = 4200;
const TOUR_TRAVEL = 1400;
const TOUR: { merge: number; hold: number }[] = [
  { merge: MERGE_MOST, hold: 2400 },
  { merge: MERGE_LEAST, hold: 2200 },
  { merge: MERGE, hold: 3800 },
];
const BLADES = ROWS + 1;

function Glass({ shape, joined }: { shape: GlassShape; joined: boolean }) {
  const quiet = joined ? "lo" : "faint";
  return (
    <g className="iso-solid ml-glass" data-joined={joined ? "" : undefined}>
      <path className="iso-fill" d={shape.fill} />
      {shape.shades.map((shade, index) => (
        <path key={index} className="iso-shade" data-shade={shade.shade} d={shade.d} />
      ))}
      <path className="iso-top" d={shape.top} />
      <path className="iso-line" data-tone={quiet} d={shape.crease} />
      {shape.bevel ? <path className="iso-line iso-bevel" data-tone={quiet} d={shape.bevel} /> : null}
      <path className="iso-line iso-edge" data-tone={joined ? "hi" : "mid"} d={shape.outline} />
      {shape.shine ? <path className="iso-line ml-shine" data-tone="mid" d={shape.shine} /> : null}
    </g>
  );
}

const Row = React.memo(function Row({ shape }: { shape: RowShape }) {
  return (
    <>
      <g>
        <g>
          {shape.glass.map((glass, index) => (
            <Glass key={index} shape={glass} joined={shape.joined} />
          ))}
        </g>
      </g>
      {shape.neck.length ? (
        <g>
          <g className="ml-neck">
            {shape.neck.map((glint, index) => (
              <path key={index} className="iso-line" data-tone="lit" strokeOpacity={glint.alpha < 1 ? glint.alpha : undefined} d={glint.d} />
            ))}
          </g>
        </g>
      ) : null}
    </>
  );
});

interface BladeNodes {
  group: SVGGElement | null;
  fill: SVGPathElement | null;
  shades: (SVGPathElement | null)[];
  top: SVGPathElement | null;
  crease: SVGPathElement | null;
  outline: SVGPathElement | null;
  line: SVGPathElement | null;
}

const emptyBlade = (): BladeNodes => ({ group: null, fill: null, shades: [null, null, null, null], top: null, crease: null, outline: null, line: null });

function apply(nodes: BladeNodes[], halo: SVGPathElement | null, pose: FanPose) {
  halo?.setAttribute("d", pose.halo);
  pose.blades.forEach((blade, index) => {
    const node = nodes[index];
    if (!node) return;
    node.fill?.setAttribute("d", blade.fill);
    blade.shades.forEach((d, shade) => node.shades[shade]?.setAttribute("d", d));
    node.top?.setAttribute("d", blade.top);
    node.crease?.setAttribute("d", blade.crease);
    node.outline?.setAttribute("d", blade.outline);
    node.line?.setAttribute("d", blade.line);
    if (index < ROWS) {
      if (pose.out[index]) node.group?.setAttribute("data-out", "");
      else node.group?.removeAttribute("data-out");
    }
  });
}

interface Props {
  label: string;
  back: React.ReactNode;
  deck: React.ReactNode;
  front: React.ReactNode;
}

export function LiquidLive({ label, back, deck, front }: Props) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const root = React.useRef<HTMLDivElement | null>(null);
  const blades = React.useRef<BladeNodes[]>(Array.from({ length: BLADES }, emptyBlade));
  const halo = React.useRef<SVGPathElement | null>(null);
  const rest = React.useMemo(() => fanOf(MERGE), []);
  const goal = React.useRef(MERGE);
  const lead = React.useRef(MERGE);
  const shown = React.useRef(MERGE);
  const ease = React.useRef(FOLLOW);
  const frame = React.useRef(0);
  const last = React.useRef(0);
  const [quant, setQuant] = React.useState(keyOf(MERGE) / 4);
  const [hovering, setHovering] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [idle, setIdle] = React.useState(true);
  const [poke, setPoke] = React.useState(0);

  const rows = React.useMemo(() => rowsOf(quant), [quant]);
  const value = roundMerge(quant);

  const draw = React.useCallback((merge: number) => {
    apply(blades.current, halo.current, fanOf(merge));
    setQuant(keyOf(merge) / 4);
  }, []);

  const stop = React.useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }, []);

  const run = React.useCallback(() => {
    if (frame.current) return;
    last.current = 0;
    const tick = (now: number) => {
      const dt = last.current ? Math.min(now - last.current, 64) : 16;
      last.current = now;
      const blend = 1 - Math.exp(-dt / ease.current);
      lead.current += (goal.current - lead.current) * blend;
      shown.current += (lead.current - shown.current) * blend;
      const done = Math.abs(goal.current - lead.current) < SETTLED && Math.abs(goal.current - shown.current) < SETTLED;
      if (done) {
        lead.current = goal.current;
        shown.current = goal.current;
      }
      draw(shown.current);
      frame.current = done ? 0 : requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [draw]);

  const aim = React.useCallback(
    (merge: number, pace = FOLLOW) => {
      const next = Math.min(MERGE_MOST, Math.max(MERGE_LEAST, merge));
      ease.current = pace;
      goal.current = next;
      if (asksForStillness()) {
        stop();
        lead.current = next;
        shown.current = next;
        draw(next);
        return;
      }
      run();
    },
    [draw, run, stop],
  );

  React.useEffect(() => stop, [stop]);

  React.useEffect(() => {
    say(readoutOf(value));
  }, [value, say]);

  React.useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => setVisible(Boolean(entries.at(-1)?.isIntersecting)));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!visible) stop();
  }, [visible, stop]);

  const engaged = hovering || focused;

  React.useEffect(() => {
    if (engaged) {
      setIdle(false);
      return;
    }
    const timer = window.setTimeout(() => setIdle(true), TOUR_BACK);
    return () => window.clearTimeout(timer);
  }, [engaged, poke]);

  const touring = visible && idle && !engaged;

  React.useEffect(() => {
    if (!touring || asksForStillness()) return;
    let timer = 0;
    let step = 0;
    const next = () => {
      const stop = TOUR[step % TOUR.length]!;
      aim(stop.merge, GLIDE);
      step += 1;
      timer = window.setTimeout(next, stop.hold + TOUR_TRAVEL);
    };
    timer = window.setTimeout(next, TOUR_FIRST);
    return () => window.clearTimeout(timer);
  }, [touring, aim]);

  const mergeAt = (clientX: number) => {
    const svg = root.current?.querySelector("svg");
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    return mergeAtX(((clientX - box.left) / box.width) * WIDTH);
  };

  const hold = () => {
    setIdle(false);
    setPoke((count) => count + 1);
  };

  const follow = (clientX: number) => {
    const merge = mergeAt(clientX);
    if (merge !== null) aim(merge, FOLLOW);
  };

  const stepBy = (by: number) => roundMerge(goal.current + by);

  const bindBlade = (index: number) => ({
    group: (node: SVGGElement | null) => {
      blades.current[index]!.group = node;
    },
    path: (key: "fill" | "top" | "crease" | "outline" | "line") => (node: SVGPathElement | null) => {
      blades.current[index]![key] = node;
    },
    shade: (shade: number) => (node: SVGPathElement | null) => {
      blades.current[index]!.shades[shade] = node;
    },
  });

  return (
    <div
      ref={(node) => {
        root.current = node;
        anchor.current = node;
      }}
      className="ml"
      role="slider"
      tabIndex={0}
      aria-label="Merge, in pixels"
      aria-valuemin={MERGE_LEAST}
      aria-valuemax={MERGE_MOST}
      aria-valuenow={value}
      aria-valuetext={spokenOf(value)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovering(true);
      }}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse" || event.currentTarget.hasPointerCapture(event.pointerId)) {
          hold();
          follow(event.clientX);
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") event.currentTarget.setPointerCapture(event.pointerId);
        hold();
        follow(event.clientX);
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        setHovering(false);
        aim(MERGE, GLIDE);
      }}
      onFocus={() => {
        setFocused(true);
        aim(roundMerge(shown.current), FOLLOW);
      }}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => {
        let next: number | null = null;
        const big = event.shiftKey ? 4 : 1;
        if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = stepBy(-MERGE_STEP * big);
        else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = stepBy(MERGE_STEP * big);
        else if (event.key === "PageDown") next = stepBy(-MERGE_STEP * 8);
        else if (event.key === "PageUp") next = stepBy(MERGE_STEP * 8);
        else if (event.key === "Home") next = MERGE_LEAST;
        else if (event.key === "End") next = MERGE_MOST;
        if (next === null) return;
        event.preventDefault();
        hold();
        aim(next, FOLLOW);
      }}
    >
      <IsoFigure width={WIDTH} height={HEIGHT} label={label}>
        {back}
        {rows.map((shape) => (
          <Row key={shape.row} shape={shape} />
        ))}
        {deck}
        <g>
          <g>
            <path ref={(node) => void (halo.current = node)} className="iso-halo ml-fan-halo" d={rest.halo} />
            {rest.blades.map((blade, index) => {
              const bind = bindBlade(index);
              const isLead = index === ROWS;
              return (
                <g
                  key={index}
                  ref={bind.group}
                  className="iso-solid ml-blade"
                  data-lead={isLead ? "" : undefined}
                  data-lit={isLead ? "" : undefined}
                  data-out={!isLead && rest.out[index] ? "" : undefined}
                >
                  <path ref={bind.path("fill")} className="iso-fill" d={blade.fill} />
                  {[0, 1, 2, 3].map((shade) => (
                    <path key={shade} ref={bind.shade(shade)} className="iso-shade" data-shade={shade} d={blade.shades[shade] ?? ""} />
                  ))}
                  <path ref={bind.path("top")} className="iso-top" d={blade.top} />
                  <path ref={bind.path("crease")} className="iso-line" data-tone="faint" d={blade.crease} />
                  <path ref={bind.path("outline")} className="iso-line iso-edge" data-tone={isLead ? "hi" : "mid"} d={blade.outline} />
                  <path ref={bind.path("line")} className="iso-line ml-blade-line" data-tone={isLead ? "lit" : "lo"} d={blade.line} />
                </g>
              );
            })}
          </g>
        </g>
        {front}
      </IsoFigure>
    </div>
  );
}
```

### examples/spot-plate/rig.ts

```ts
import { cameraOf, type Flat, iso, type Plan, type Point3, type Projection } from "../../kit/iso-kit";

export const RADII = [30, 22] as const;
export const GAPS = [4, 10, 16, 24, 32, 44] as const;
export const MERGE = 20;
export const MERGE_LEAST = 0;
export const MERGE_MOST = 48;
export const MERGE_STEP = 1;

const UNIFORM = 2;
const SIDE = 0.35;
const FACING = 0.65;
const DEPTH = 0.25;

export const [RA, RB] = RADII;
export const ROWS = GAPS.length;
const FAR = GAPS[ROWS - 1];

export const spanOf = (gap: number) => RA + gap + RB;
export const reachOf = (merge: number) => merge * UNIFORM;
export const sideOf = (merge: number) => Math.round(reachOf(merge) * SIDE * 10) / 10;
export const seenGapOf = (gap: number, merge: number) => (gap >= 2 * merge ? gap : gap <= merge ? 0 : 2 * Math.sqrt(merge * (gap - merge)));
export const joinedAt = (merge: number) => GAPS.filter((gap) => gap < merge);

export type Field = (u: number, v: number) => number;

export function fieldOf(gap: number, merge: number): Field {
  const span = spanOf(gap);
  const most = reachOf(merge);
  return (u, v) => {
    const qu = u - span;
    const la = Math.sqrt(u * u + v * v);
    const lb = Math.sqrt(qu * qu + v * v);
    const a = la - RA;
    const b = lb - RB;
    const nearest = a < b ? a : b;
    if (most <= 0) return nearest;
    const spread = a < b ? b - a : a - b;
    if (spread >= most) return nearest;
    const raw = 0.5 - (0.5 * (u * qu + v * v)) / Math.max(la * lb, 0.0001);
    const facing = raw < 0 ? 0 : raw > 1 ? 1 : raw;
    const reach = most * (SIDE + FACING * facing);
    const h = Math.max(reach - spread, 0) / reach;
    return nearest - h * h * reach * DEPTH;
  };
}

function halfWidth(field: Field, u: number) {
  if (field(u, 0) >= 0) return 0;
  let low = 0;
  let high = RA + 12;
  for (let round = 0; round < 30; round++) {
    const mid = (low + high) / 2;
    if (field(u, mid) < 0) low = mid;
    else high = mid;
  }
  return low;
}

export function neckOf(gap: number, merge: number) {
  if (gap >= merge) return 0;
  const field = fieldOf(gap, merge);
  const from = RA - 8;
  const to = RA + gap + 8;
  const coarse = 48;
  let best = Infinity;
  let at = (from + to) / 2;
  for (let step = 0; step <= coarse; step++) {
    const u = from + ((to - from) * step) / coarse;
    const width = halfWidth(field, u);
    if (width > 0 && width < best) {
      best = width;
      at = u;
    }
  }
  const golden = (Math.sqrt(5) - 1) / 2;
  let low = Math.max(from, at - (to - from) / coarse);
  let high = Math.min(to, at + (to - from) / coarse);
  for (let round = 0; round < 24; round++) {
    const c = high - golden * (high - low);
    const d = low + golden * (high - low);
    if (halfWidth(field, c) < halfWidth(field, d)) high = d;
    else low = c;
  }
  return 2 * halfWidth(field, (low + high) / 2);
}

export const WIDTH = 600;
export const HEIGHT = 340;
const PAD_X = 80;
const PAD_Y = 34;
export const AZIMUTH = 50;

export const MARGIN = 6;
export const PITCH = 84;
export const WELL_HALF = RA + MARGIN;
export const BIG_Y = MARGIN + RA;
export const DATUM_Y = BIG_Y + RA;
export const WELL_D = DATUM_Y + FAR + 2 * RB + MARGIN;
export const BORDER = 14;

export const COLS = 3;
export const ROW_RIM = 16;
export const rowX = (row: number) => (row % COLS) * PITCH;
export const rowY = (row: number) => Math.floor(row / COLS) * (WELL_D + ROW_RIM);

export const WELLS: Plan[] = GAPS.map((_, row) => ({ x: rowX(row) - WELL_HALF, y: rowY(row), w: WELL_HALF * 2, d: WELL_D, r: WELL_HALF }));

export const TRAY: Plan = {
  x: -WELL_HALF - BORDER,
  y: -BORDER,
  w: rowX(COLS - 1) + (WELL_HALF + BORDER) * 2,
  d: rowY(ROWS - 1) + WELL_D + BORDER * 2,
  r: 16,
};
export const TRAY_H = 13;
export const WELL_SINK = 3;
export const FLOOR = TRAY_H - WELL_SINK;
export const THICK = 8;
export const GLASS_TOP = FLOOR + THICK;

export const DECK: Plan = { x: TRAY.x + TRAY.w + 10, y: TRAY.y, w: 172, d: TRAY.d, r: 12 };
export const DECK_H = 6;
export const PIVOT: [number, number] = [DECK.x + 22, DECK.y + DECK.d / 2 + 6];
export const BLADE_LONG = 104;
export const LEAD_LONG = 113;
export const STOP_R = 111;
export const SCALE_R = 120;
export const SWEEP = 180;
export const WASHER_H = 0.8;
export const STACK_Z = DECK_H + WASHER_H;
export const thicknessOf = (gap: number) => 0.45 + gap / 20;
export const LEAD_H = 1.1;

export const BLADE_Z: number[] = (() => {
  const out: number[] = [];
  let z = STACK_Z;
  for (const gap of GAPS) {
    out.push(z);
    z += thicknessOf(gap) + 0.12;
  }
  out.push(z);
  return out;
})();
export const STACK_TOP = BLADE_Z[ROWS]! + LEAD_H;

export const angleOf = (merge: number) => (Math.min(Math.max(merge, MERGE_LEAST), MERGE_MOST) / MERGE_MOST) * SWEEP;

export const BOTTLE: [number, number] = [DECK.x + DECK.w - 33, DECK.y + 35];
export const BOTTLE_TOP = DECK_H + 64;

export const BASE: Plan = { x: TRAY.x - 14, y: TRAY.y - 14, w: DECK.x + DECK.w + 14 - (TRAY.x - 14), d: TRAY.d + 28, r: 10 };
export const BASE_H = 10;
export const FOOT_H = 5;

const RADIANS = Math.PI / 180;

function fit(points: Point3[]): Projection {
  const unitView: Projection = { origin: [0, 0], scale: 1, azimuth: AZIMUTH };
  const flat = points.map((point) => iso(point, unitView));
  const xs = flat.map(([x]) => x);
  const ys = flat.map(([, y]) => y);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const up = Math.min(...ys);
  const down = Math.max(...ys);
  const scale = Math.min((WIDTH - PAD_X * 2) / (right - left), (HEIGHT - PAD_Y * 2) / (down - up));
  return { origin: [WIDTH / 2 - ((left + right) / 2) * scale, HEIGHT / 2 - ((up + down) / 2) * scale], scale, azimuth: AZIMUTH };
}

const box = ({ x, y, w, d }: Plan, z0: number, z1: number): Point3[] => {
  const out: Point3[] = [];
  for (const px of [x, x + w]) for (const py of [y, y + d]) for (const pz of [z0, z1]) out.push([px, py, pz]);
  return out;
};

export const P = fit([...box(BASE, -BASE_H - FOOT_H, 0), ...box(DECK, 0, STACK_TOP + 6), [BOTTLE[0], BOTTLE[1], BOTTLE_TOP]]);
export const at = (point: Point3): Flat => iso(point, P);

const CAMERA = cameraOf(P);
export const VIEW: [number, number] = [CAMERA.cosA, CAMERA.sinA];
export const LIGHT: [number, number] = [-CAMERA.sinA, CAMERA.cosA];
export const CLIMB = CAMERA.sinE / CAMERA.cosE;
export const K = CAMERA.k;
export const SIN_A = Math.sin(AZIMUTH * RADIANS);
export const COS_A = Math.cos(AZIMUTH * RADIANS);

const SLIDE_FROM = 0.16;
const SLIDE_TO = 0.84;

export function mergeAtX(x: number) {
  const share = (x / WIDTH - SLIDE_FROM) / (SLIDE_TO - SLIDE_FROM);
  return MERGE_LEAST + Math.min(1, Math.max(0, share)) * (MERGE_MOST - MERGE_LEAST);
}

export const roundMerge = (merge: number) => Math.min(MERGE_MOST, Math.max(MERGE_LEAST, Math.round(merge)));

const listOf = (values: readonly (number | string)[]) =>
  values.length < 2 ? values.join("") : `${values.slice(0, -1).join(", ")} and ${values[values.length - 1]}`;

export function readoutOf(merge: number) {
  const shown = roundMerge(merge);
  return `merge ${shown} px · ${joinedAt(shown).length} of ${ROWS} joined`;
}

export function joinedListOf(merge: number) {
  const joined = joinedAt(roundMerge(merge));
  if (!joined.length) return "none of the six";
  if (joined.length === ROWS) return "all six";
  return `${listOf(joined)} px`;
}

export function bladesOutOf(merge: number) {
  const out = joinedAt(roundMerge(merge)).length;
  if (!out) return "no blade is out";
  if (out === ROWS) return "all six blades are out";
  return out === 1 ? "one blade is out" : `${["", "", "two", "three", "four", "five"][out]} blades are out`;
}

export function spokenOf(merge: number) {
  const shown = roundMerge(merge);
  const joined = joinedAt(shown);
  const apart = GAPS.filter((gap) => gap >= shown);
  const head = `merge ${shown} px: ${joined.length} of ${ROWS} pairs joined`;
  if (!joined.length) return `${head}, all six apart`;
  if (!apart.length) return `${head}, every gap from ${GAPS[0]} to ${FAR} px`;
  return `${head}, gaps ${listOf(joined)} px; ${listOf(apart)} px ${apart.length > 1 ? "stay" : "stays"} apart`;
}

export const listText = listOf;
```

### examples/spot-plate/spot-plate.css

```css
.ml {
  --ml-plate-top: #1c1c1c;
  --ml-floor: #121212;
  --ml-wall: #0b0b0b;
  --ml-glass-top: #202020;
  --ml-glass-joined: #262626;
  --ml-blade-top: #1b1b1b;
  --ml-blade-out: #232323;
  border-radius: 10px;
  cursor: ew-resize;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
}

.ml:focus-visible {
  outline: 1px solid var(--anatomy-muted);
  outline-offset: 6px;
}

.iso[data-theme="light"] .ml {
  --ml-plate-top: #fbfbfa;
  --ml-floor: #f2f2f1;
  --ml-wall: #e4e4e3;
  --ml-glass-top: #fdfdfc;
  --ml-glass-joined: #fefefd;
  --ml-blade-top: #fbfbf9;
  --ml-blade-out: #fefefc;
}

.ml .iso-svg {
  overflow: visible;
}

.ml-plate > .iso-top {
  fill: var(--ml-plate-top);
}

.ml-floor {
  fill: var(--ml-floor);
  stroke: none;
}

.ml-wall {
  fill: var(--ml-wall);
  stroke: none;
}

.ml-bottle > .iso-top,
.ml-glass > .iso-top {
  fill: var(--ml-glass-top);
}

.ml-glass[data-joined] > .iso-top {
  fill: var(--ml-glass-joined);
}

.ml-blade > .iso-top {
  fill: var(--ml-blade-top);
}

.ml-blade[data-out] > .iso-top {
  fill: var(--ml-blade-out);
}

.ml-blade[data-out] > .iso-edge {
  stroke: var(--anatomy-hi);
}

.ml-fan-halo {
  filter: blur(4px);
  opacity: 0.8;
  transform: translateY(1.5px);
}

@media (prefers-reduced-motion: reduce) {
  .ml * {
    transition: none !important;
  }
}

@media (max-width: 640px) {
  .ml {
    overflow: hidden;
  }

  .iso-plate .ml .iso-svg {
    width: 130%;
    margin: -10% -15% -8%;
  }
}
```

### examples/test-rig/art.tsx

```tsx
import * as React from "react";
import { Dots, FaceText, Line, Solid } from "../../kit/react/draw";
import { BASE_ART, CARRIAGE_ART, DIAL_ART, FINGER_ART, FRAME_ART, PLUNGER_ART, PROBE_ART, RAIL_ART, REST_OUTLINE, RIDER, RODS } from "./geometry";
import { StretchLive } from "./live";

const BASE = (
  <g key="base">
    <path className="iso-halo" d={BASE_ART.halo} />
    {BASE_ART.feet.map((parts, index) => (
      <g key={index}>
        {parts.map((paths, part) => (
          <Solid key={part} paths={paths} tone={part ? "mid" : "lo"} crease="faint" />
        ))}
      </g>
    ))}
    <Solid paths={BASE_ART.slab} tone="mid" crease="faint" />
    <Line d={BASE_ART.groove} tone="lo" />
    <Line d={BASE_ART.screwRings} tone="lo" />
    <Dots points={BASE_ART.screws} size={0.5} tone="mid" />
    <Solid paths={BASE_ART.plate} tone="lo" crease="none" />
    <Line d={BASE_ART.plateLine} tone="faint" />
    <Line d={BASE_ART.plateRule} tone="lo" />
    <Dots points={BASE_ART.plateScrews} size={0.45} tone="mid" />
  </g>
);

const RAIL = (
  <g key="rail">
    {RAIL_ART.feet.map((paths, index) => (
      <Solid key={index} paths={paths} tone="lo" crease="faint" />
    ))}
    <Dots points={RAIL_ART.footScrews} size={0.45} tone="mid" />
    {RAIL_ART.posts.map((paths, index) => (
      <Solid key={index} paths={paths} tone="mid" crease="faint" />
    ))}
    <Line d={RAIL_ART.postLines} tone="faint" />
    <Solid paths={RAIL_ART.rail} tone="mid" crease="faint" />
    <Line d={RAIL_ART.ruleBase} tone="faint" />
    <Line d={RAIL_ART.ruleMinor} tone="lo" />
    <Line d={RAIL_ART.ruleMajor} tone="mid" />
    <Dots points={RAIL_ART.railScrews} size={0.5} tone="mid" />
    {RAIL_ART.stops.map((paths, index) => (
      <Solid key={index} paths={paths} tone="mid" crease="faint" />
    ))}
  </g>
);

const RIDER_ART = (
  <g key="rider-art">
    <Solid paths={RIDER.body} tone="hi" crease="faint" />
    <Line d={RIDER.tick} tone="hi" />
  </g>
);

const BLOCK = (
  <g key="block">
    <Solid paths={PROBE_ART.block} tone="mid" crease="faint" />
    <Line d={PROBE_ART.blockLine} tone="faint" />
    <Dots points={PROBE_ART.blockScrews} size={0.45} tone="mid" />
    <Solid paths={PROBE_ART.thumb} tone="mid" crease="faint" />
    <Line d={PROBE_ART.thumbKnurl} tone="lo" />
    <Solid paths={PROBE_ART.pointer} tone="mid" crease="none" />
    <Line d={PROBE_ART.index} tone="lit" />
  </g>
);

const FRAME_BACK = (
  <g key="frame-back">
      <Solid paths={FRAME_ART.back} tone="mid" crease="faint" />
      <Dots points={FRAME_ART.backScrews} size={0.5} tone="mid" />
      <Solid paths={FRAME_ART.left} tone="mid" crease="faint" />
      <Dots points={FRAME_ART.leftScrews} size={0.5} tone="mid" />
      <Solid paths={FRAME_ART.floor} tone="lo" crease="none" flat />
      <Line d={FRAME_ART.grid} tone="faint" />
      <Line d={FRAME_ART.leftBores} tone="lo" />
  </g>
);

const RODS_ART = (
  <g key="rods-art">
    {RODS.map((paths, index) => (
      <Solid key={index} paths={paths} tone="mid" crease="none" />
    ))}
  </g>
);

const CARRIAGE = (
  <g key="carriage">
    <path className="iso-halo ms-shadow" d={CARRIAGE_ART.halo} />
    <Solid paths={CARRIAGE_ART.plate} tone="mid" crease="faint" />
    <Line d={CARRIAGE_ART.seatInner} tone="faint" />
    <Line d={CARRIAGE_ART.seat} tone="lo" />
    <Dots points={CARRIAGE_ART.rivets} size={0.4} tone="lo" />
    {CARRIAGE_ART.bushes.map((paths, index) => (
      <Solid key={index} paths={paths} tone="mid" crease="faint" />
    ))}
    <Dots points={CARRIAGE_ART.bushScrews} size={0.45} tone="mid" />
    <Line d={CARRIAGE_ART.bushBores} tone="lo" />
    <Solid paths={CARRIAGE_ART.contact} tone="mid" crease="faint" />
  </g>
);

const PLUNGER = (
  <g key="plunger">
    <Solid paths={PLUNGER_ART.rod} tone="mid" crease="none" />
    <Solid paths={PLUNGER_ART.collar} tone="mid" crease="faint" />
  </g>
);

const REST = <Line key="rest" d={REST_OUTLINE} tone="mid" dotted />;

const FRAME_FRONT = (
  <g key="frame-front">
      <Solid paths={FRAME_ART.right} tone="mid" crease="faint" />
      <Dots points={FRAME_ART.rightScrews} size={0.5} tone="mid" />
      <Line d={FRAME_ART.rodEnds} tone="lo" />
      <Dots points={FRAME_ART.rodNuts} size={0.55} tone="mid" />
      <Line d={FRAME_ART.bore} tone="lo" />
      <Solid paths={FRAME_ART.front} tone="mid" crease="faint" />
      <Dots points={FRAME_ART.frontScrews} size={0.5} tone="mid" />
      <Line d={FRAME_ART.ticksMinor} tone="lo" />
      <Line d={FRAME_ART.ticksMajor} tone="mid" />
      <Line d={FRAME_ART.zero} tone="hi" />
  </g>
);

const DIAL = (
  <g key="dial">
    <Solid paths={DIAL_ART.stand} tone="lo" crease="faint" />
    <Dots points={DIAL_ART.standScrews} size={0.45} tone="mid" />
    <Solid paths={DIAL_ART.sleeve} tone="mid" crease="faint" />
    <Solid paths={DIAL_ART.clamp} tone="mid" crease="none" />
    <Solid paths={DIAL_ART.lug} tone="mid" crease="faint" />
    <Solid paths={DIAL_ART.puck} tone="mid" crease="faint" />
    <Line d={DIAL_ART.band} tone="faint" />
    <Line d={DIAL_ART.knurl} tone="faint" />
    <Line d={DIAL_ART.bezel} tone="lo" />
    <Line d={DIAL_ART.face} tone="faint" />
    <Line d={DIAL_ART.minor} tone="lo" />
    <Line d={DIAL_ART.major} tone="mid" />
    <Dots points={DIAL_ART.give} size={0.55} tone="hi" />
    <FaceText transform={DIAL_ART.label} size={2.6} tone="lo" anchor="middle">
      px
    </FaceText>
    <Solid paths={DIAL_ART.crown} tone="mid" crease="faint" />
    <Solid paths={DIAL_ART.crownCap} tone="mid" crease="faint" />
  </g>
);

const FINGER = (
  <g key="finger">
    <Solid paths={FINGER_ART.stem} tone="mid" crease="none" />
    <Line d={FINGER_ART.stemMarks} tone="lo" />
    <Solid paths={FINGER_ART.collar} tone="mid" crease="faint" />
    <Solid paths={FINGER_ART.pad} tone="hi" crease="faint" />
    <Line d={FINGER_ART.padRing} tone="lo" />
  </g>
);

const ARM = (
  <g key="arm">
    <Solid paths={PROBE_ART.collar} tone="mid" crease="faint" />
    <Solid paths={PROBE_ART.housing} tone="mid" crease="faint" />
    <Line d={PROBE_ART.housingSeam} tone="faint" />
    <Solid paths={PROBE_ART.lock} tone="mid" crease="none" />
    <Solid paths={PROBE_ART.lockHead} tone="mid" crease="faint" />
    <Solid paths={PROBE_ART.cap} tone="mid" crease="faint" />
    <Solid paths={PROBE_ART.arm} tone="mid" crease="faint" />
    <Line d={PROBE_ART.armLine} tone="faint" />
    <Dots points={PROBE_ART.armScrews} size={0.45} tone="mid" />
  </g>
);

const LABEL =
  "A test rig for a glass button. A 120 × 32 capsule of glass sits on a carriage that slides on two guide rods inside a frame, held at rest by four coil springs, two at each end. A finger probe hangs from a carriage on a rail behind it: it comes down to press the glass, which swells, then slides along the rail to pull, and the glass leans after it, giving less the further it goes. A dial gauge at the end of the frame reads the lean. Let go and the springs bring it back, once past rest.";

export function StretchArt() {
  return (
    <StretchLive
      label={LABEL}
      base={BASE}
      rail={RAIL}
      rider={RIDER_ART}
      block={BLOCK}
      frameBack={FRAME_BACK}
      rods={RODS_ART}
      carriage={CARRIAGE}
      plunger={PLUNGER}
      rest={REST}
      frameFront={FRAME_FRONT}
      dial={DIAL}
      finger={FINGER}
      arm={ARM}
    />
  );
}
```

### examples/test-rig/figure.tsx

```tsx
import { Plate } from "../../kit/react/draw";
import { StretchArt } from "./art";
import { readoutOf, PULLED } from "./rig";
import "./stretch.css";

export function TestRigFigure() {
  return (
    <Plate
      fig="Fig 6"
      title="Press and pull"
      hint="Press, then pull ← →"
      readout="120.0 × 32.0 · lean 0.0 px"
      keys={[
        { mark: "raised", label: "The glass while it is held" },
        { mark: "dotted", label: "Where it rests" },
        { mark: "edge", label: "The pull, from where I pressed to the finger" },
      ]}
      caption={`A 120 × 32 glass button on a test rig: a carriage on two guide rods held by four springs, a finger probe on a rail behind it, and a dial gauge that reads the lean. Pulled 80 px it leans ${readoutOf(PULLED).split("lean ")[1]}.`}
    >
      <StretchArt />
    </Plate>
  );
}
```

### examples/test-rig/geometry.ts

```ts
import { circleRing, extrude, insetPlan, onTop, pathOf, planOutline, slabOf, topMatrix, type Flat, type Plan, type Plane, type Point3 } from "../../kit/iso-kit";
import {
  BAR,
  BAR_H,
  BASE,
  BASE_H,
  BUSH_D,
  BUSH_END,
  BUSH_W,
  CARRIAGE,
  CARRIAGE_H,
  CARRIAGE_TOP,
  CARRIAGE_Z,
  DIAL,
  DIAL_H,
  DIAL_R,
  DIAL_SPAN,
  DIAL_TOP,
  DIAL_Z,
  FOOT_H,
  FRAME_X,
  FRAME_Y,
  GLASS_TOP,
  HOUSING_H,
  HOUSING_R,
  HOUSING_Z,
  P,
  PAD_H,
  PAD_R,
  PLUNGER_Z,
  POST,
  POST_L,
  POST_R,
  PROBE_HOME,
  RAIL_D,
  RAIL_H,
  RAIL_Y,
  RAIL_Z,
  ROD_HALF,
  ROD_Y,
  ROD_Z,
  STEM,
  at,
} from "./view";

const solid = (plan: Plan, z: number, h: number, steps = 6, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const cylinder = (cx: number, cy: number, r: number, z: number, h: number, steps = 32) => extrude(circleRing(cx, cy, r, steps), z, h, P, { convex: true });
const ring = (cx: number, cy: number, r: number, z: number, steps = 40) => onTop(circleRing(cx, cy, r, steps), z, P, true);
const segment = (a: Point3, b: Point3) => pathOf([at(a), at(b)]);
const join = (paths: string[]) => paths.join("");
const RADIANS = Math.PI / 180;

function knurl(cx: number, cy: number, r: number, z0: number, z1: number, count: number) {
  const lines: string[] = [];
  for (let index = 0; index < count; index++) {
    const angle = (index / count) * Math.PI * 2;
    const nx = Math.cos(angle);
    const ny = Math.sin(angle);
    if (nx * Math.cos(57 * RADIANS) + ny * Math.sin(57 * RADIANS) < 0.15) continue;
    lines.push(segment([cx + r * nx, cy + r * ny, z0 + 0.4], [cx + r * nx, cy + r * ny, z1 - 0.4]));
  }
  return join(lines);
}

function sideArc(cx: number, cy: number, r: number, z: number, steps = 24) {
  const points: Flat[] = [];
  for (let step = 0; step <= steps; step++) {
    const angle = (57 - 90 + (step / steps) * 180) * RADIANS;
    points.push(at([cx + r * Math.cos(angle), cy + r * Math.sin(angle), z]));
  }
  return pathOf(points);
}

function faceRing(x: number, cy: number, cz: number, r: number, steps = 20) {
  const points: Flat[] = [];
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * Math.PI * 2;
    points.push(at([x, cy + r * Math.cos(angle), cz + r * Math.sin(angle)]));
  }
  return pathOf(points, true);
}

const FEET: Plane[] = [
  [BASE.x + 18, BASE.y + 16],
  [BASE.x + BASE.w - 18, BASE.y + 16],
  [BASE.x + 18, BASE.y + BASE.d - 16],
  [BASE.x + BASE.w - 18, BASE.y + BASE.d - 16],
];

const BASE_SCREWS: Plane[] = [
  [BASE.x + 8, BASE.y + 8],
  [BASE.x + BASE.w - 8, BASE.y + 8],
  [BASE.x + 8, BASE.y + BASE.d - 8],
  [BASE.x + BASE.w - 8, BASE.y + BASE.d - 8],
];

const PLATE: Plan = { x: BASE.x + 20, y: FRAME_Y + BAR + 6, w: 56, d: 11, r: 2 };

export const BASE_ART = {
  halo: solid(BASE, -BASE_H - FOOT_H, BASE_H).fill,
  feet: FEET.map(([x, y]) => [cylinder(x, y, 7, -BASE_H - FOOT_H, 1.6), cylinder(x, y, 5.5, -BASE_H - FOOT_H + 1.6, FOOT_H - 1.6)]),
  slab: solid(BASE, -BASE_H, BASE_H, 8, 1.6),
  groove: planOutline(insetPlan(BASE, 4.5), 0, P),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  screwRings: join(BASE_SCREWS.map(([x, y]) => ring(x, y, 2.2, 0, 16))),
  plate: solid(PLATE, 0, 0.8, 4),
  plateLine: planOutline(insetPlan(PLATE, 1.6), 0.8, P),
  plateScrews: [at([PLATE.x + 3.5, PLATE.y + PLATE.d / 2, 0.8]), at([PLATE.x + PLATE.w - 3.5, PLATE.y + PLATE.d / 2, 0.8])],
  plateRule: join([0, 1, 2].map((row) => onTop([[PLATE.x + 8, PLATE.y + 3.4 + row * 2.1], [PLATE.x + (row === 1 ? 34 : 44), PLATE.y + 3.4 + row * 2.1]], 0.8, P))),
};

const POST_PLANS: Plan[] = [POST_L, POST_R].map((x) => ({ x, y: RAIL_Y - POST / 2, w: POST, d: POST, r: 2 }));
const RAIL: Plan = { x: POST_L - 5, y: RAIL_Y - RAIL_D / 2, w: POST_R + POST - POST_L + 10, d: RAIL_D, r: 2 };
const RAIL_FACE = RAIL_Y + RAIL_D / 2;
const RAIL_TOP = RAIL_Z + RAIL_H;
const RULE_FROM = POST_L + POST + 4;
const RULE_TO = POST_R - 4;

function ruler() {
  const minor: string[] = [];
  const major: string[] = [];
  for (let x = Math.ceil(RULE_FROM / 5) * 5; x <= RULE_TO; x += 5) {
    const big = x % 25 === 0;
    (big ? major : minor).push(segment([x, RAIL_FACE, RAIL_TOP - 1.2], [x, RAIL_FACE, RAIL_TOP - (big ? 5 : 3)]));
  }
  return { minor: join(minor), major: join(major) };
}

const RULE = ruler();

export const RAIL_ART = {
  feet: POST_PLANS.map((plan) => solid(insetPlan(plan, -3), 0, 2, 4)),
  footScrews: POST_PLANS.flatMap((plan) => [at([plan.x - 1, plan.y + POST / 2, 2]), at([plan.x + POST + 1, plan.y + POST / 2, 2])]),
  posts: POST_PLANS.map((plan) => solid(plan, 2, RAIL_Z - 2, 4)),
  postLines: join(POST_PLANS.map((plan) => segment([plan.x + POST, plan.y + POST, 6], [plan.x + POST, plan.y + POST, RAIL_Z - 4]))),
  rail: solid(RAIL, RAIL_Z, RAIL_H, 4, 0.8),
  railScrews: POST_PLANS.map((plan) => at([plan.x + POST / 2, RAIL_Y, RAIL_TOP])),
  ruleMinor: RULE.minor,
  ruleMajor: RULE.major,
  ruleBase: segment([RULE_FROM, RAIL_FACE, RAIL_TOP - 1.2], [RULE_TO, RAIL_FACE, RAIL_TOP - 1.2]),
  stops: [RULE_FROM - 2, RULE_TO + 2].map((x) => solid({ x: x - 1.5, y: RAIL_Y - RAIL_D / 2 - 0.5, w: 3, d: RAIL_D + 1, r: 0.8 }, RAIL_TOP, 2.2, 3)),
};

export const RIDER = {
  body: solid({ x: -1.6, y: RAIL_Y - RAIL_D / 2 - 0.6, w: 3.2, d: RAIL_D + 1.2, r: 0.8 }, RAIL_TOP, 1.4, 3),
  tick: segment([0, RAIL_FACE + 0.6, RAIL_TOP + 1.4], [0, RAIL_FACE + 0.6, RAIL_TOP - 3]),
};

const H = PROBE_HOME;
const BLOCK: Plan = { x: H - 11, y: RAIL_Y - 7, w: 22, d: 14, r: 2.5 };
const BLOCK_Z = RAIL_TOP;
const BLOCK_H = 9;
const ARM_Z = BLOCK_Z + 3;
const ARM_H = 5;
const ARM: Plan = { x: H - 3.5, y: BLOCK.y + BLOCK.d - 1, w: 7, d: -(BLOCK.y + BLOCK.d - 1) + 2, r: 1.5 };

export const PROBE_ART = {
  block: solid(BLOCK, BLOCK_Z, BLOCK_H, 5, 0.8),
  blockLine: planOutline(insetPlan(BLOCK, 2), BLOCK_Z + BLOCK_H, P),
  blockScrews: [at([BLOCK.x + 3, BLOCK.y + 3, BLOCK_Z + BLOCK_H]), at([BLOCK.x + BLOCK.w - 3, BLOCK.y + 3, BLOCK_Z + BLOCK_H])],
  thumb: cylinder(H - 5, RAIL_Y - 1, 2.6, BLOCK_Z + BLOCK_H, 3.2, 20),
  thumbKnurl: knurl(H - 5, RAIL_Y - 1, 2.6, BLOCK_Z + BLOCK_H, BLOCK_Z + BLOCK_H + 3.2, 16),
  pointer: solid({ x: H - 2, y: BLOCK.y + BLOCK.d, w: 4, d: 1, r: 0.4 }, RAIL_TOP - 4, 4 + 2, 2),
  index: segment([H, BLOCK.y + BLOCK.d + 1, RAIL_TOP + 1.5], [H, BLOCK.y + BLOCK.d + 1, RAIL_TOP - 3.6]),
  arm: solid(ARM, ARM_Z, ARM_H, 4, 0.6),
  armLine: onTop([[H, ARM.y + 3], [H, -9]], ARM_Z + ARM_H, P),
  armScrews: [at([H, ARM.y + 2, ARM_Z + ARM_H]), at([H, -2, ARM_Z + ARM_H])],
  housing: cylinder(H, 0, HOUSING_R, HOUSING_Z, HOUSING_H - 2, 32),
  cap: cylinder(H, 0, HOUSING_R + 0.8, HOUSING_Z + HOUSING_H - 2, 2, 32),
  collar: cylinder(H, 0, HOUSING_R + 0.8, HOUSING_Z, 2.4, 32),
  housingSeam: join([HOUSING_Z + 6, HOUSING_Z + 11].map((z) => sideArc(H, 0, HOUSING_R, z))),
  lock: solid({ x: H - 1.6, y: HOUSING_R - 0.5, w: 3.2, d: 3.5, r: 0.8 }, HOUSING_Z + 8, 3.2, 2),
  lockHead: cylinder(H, HOUSING_R + 4.4, 2.2, HOUSING_Z + 7.4, 4.4, 16),
};

const PAD_Z = GLASS_TOP;
export const FINGER_ART = {
  stem: cylinder(H, 0, 1.5, PAD_Z + PAD_H + 2, STEM, 16),
  stemMarks: join([8, 11, 14].map((rise) => sideArc(H, 0, 1.5, PAD_Z + PAD_H + 2 + rise, 12))),
  collar: cylinder(H, 0, 2.6, PAD_Z + PAD_H, 2, 20),
  pad: cylinder(H, 0, PAD_R, PAD_Z, PAD_H, 32),
  padRing: ring(H, 0, PAD_R - 1.2, PAD_Z + PAD_H, 28),
};

const BARS: Plan[] = [
  { x: -FRAME_X - BAR, y: -FRAME_Y - BAR, w: (FRAME_X + BAR) * 2, d: BAR, r: 1.5 },
  { x: -FRAME_X - BAR, y: -FRAME_Y, w: BAR, d: FRAME_Y * 2, r: 0.6 },
  { x: FRAME_X, y: -FRAME_Y, w: BAR, d: FRAME_Y * 2, r: 0.6 },
  { x: -FRAME_X - BAR, y: FRAME_Y, w: (FRAME_X + BAR) * 2, d: BAR, r: 1.5 },
];

const barScrews = (plan: Plan): Flat[] =>
  plan.w > plan.d
    ? [-1, 1].map((side) => at([side * (FRAME_X + BAR / 2), plan.y + BAR / 2, BAR_H]))
    : [-1, 1].map((side) => at([plan.x + BAR / 2, side * (FRAME_Y - 6), BAR_H]));

const FLOOR: Plan = { x: -FRAME_X, y: -FRAME_Y, w: FRAME_X * 2, d: FRAME_Y * 2, r: 0 };

function floorGrid() {
  const lines: string[] = [];
  for (let x = -FRAME_X + 10; x < FRAME_X; x += 10) lines.push(onTop([[x, -FRAME_Y], [x, FRAME_Y]], 0.8, P));
  for (let y = -FRAME_Y + 7.4; y < FRAME_Y; y += 7.4) lines.push(onTop([[-FRAME_X, y], [FRAME_X, y]], 0.8, P));
  return join(lines);
}

function barTicks() {
  const minor: string[] = [];
  const major: string[] = [];
  const y = FRAME_Y + 1;
  for (let x = -40; x <= 40; x += 2) {
    const big = x % 10 === 0;
    (big ? major : minor).push(onTop([[x, y], [x, y + (big ? 3.2 : 1.8)]], BAR_H, P));
  }
  return { minor: join(minor), major: join(major) };
}

const TICKS = barTicks();

export const FRAME_ART = {
  back: solid(BARS[0]!, 0, BAR_H, 4, 0.8),
  left: solid(BARS[1]!, 0, BAR_H, 3, 0.8),
  right: solid(BARS[2]!, 0, BAR_H, 3, 0.8),
  front: solid(BARS[3]!, 0, BAR_H, 4, 0.8),
  backScrews: barScrews(BARS[0]!),
  leftScrews: barScrews(BARS[1]!),
  rightScrews: barScrews(BARS[2]!),
  frontScrews: barScrews(BARS[3]!),
  floor: solid(FLOOR, 0, 0.8, 2),
  grid: floorGrid(),
  ticksMinor: TICKS.minor,
  ticksMajor: TICKS.major,
  zero: onTop([[0, FRAME_Y + 0.6], [0, FRAME_Y + BAR - 0.6]], BAR_H, P),
  rodEnds: join([-ROD_Y, ROD_Y].map((y) => faceRing(FRAME_X + BAR, y, ROD_Z, 3, 16))),
  rodNuts: [-ROD_Y, ROD_Y].map((y) => at([FRAME_X + BAR, y, ROD_Z])),
  bore: faceRing(FRAME_X + BAR, 0, PLUNGER_Z, 2.2, 14),
  leftBores: join([-ROD_Y, ROD_Y].map((y) => faceRing(-FRAME_X, y, ROD_Z, 3, 16))),
};

export const RODS = [-ROD_Y, ROD_Y].map((y) => solid({ x: -FRAME_X, y: y - ROD_HALF, w: FRAME_X * 2, d: ROD_HALF * 2, r: ROD_HALF - 0.2 }, ROD_Z - ROD_HALF, ROD_HALF * 2, 3));

const SEAT: Plan = { x: -63, y: -18, w: 126, d: 36, r: 18 };
const BUSHES: Plan[] = [-1, 1].flatMap((side) =>
  [-ROD_Y, ROD_Y].map((y) => ({ x: side < 0 ? -BUSH_END : BUSH_END - BUSH_W, y: y - BUSH_D / 2, w: BUSH_W, d: BUSH_D, r: 2 })),
);

export const CARRIAGE_ART = {
  halo: solid(insetPlan(CARRIAGE, 3), 0.8, 0.1).fill,
  plate: solid(CARRIAGE, CARRIAGE_Z, CARRIAGE_H, 6, 0.8),
  seat: planOutline(SEAT, CARRIAGE_TOP, P, 10),
  seatInner: planOutline(insetPlan(SEAT, 2.4), CARRIAGE_TOP, P, 10),
  bushes: BUSHES.map((plan) => solid(plan, CARRIAGE_Z - 1, CARRIAGE_H + 4, 3, 0.6)),
  bushScrews: BUSHES.flatMap((plan) => [at([plan.x + 3, plan.y + plan.d / 2, CARRIAGE_TOP + 3]), at([plan.x + plan.w - 3, plan.y + plan.d / 2, CARRIAGE_TOP + 3])]),
  bushBores: join([-ROD_Y, ROD_Y].map((y) => faceRing(BUSH_END, y, ROD_Z, 2.8, 14))),
  contact: solid({ x: BUSH_END - 8, y: -4, w: 8, d: 8, r: 2 }, CARRIAGE_Z, CARRIAGE_H, 3, 0.4),
  rivets: [-56, -28, 0, 28, 56].map((x) => at([x, CARRIAGE.y + CARRIAGE.d - 2.4, CARRIAGE_TOP])),
};

export const PLUNGER_ART = {
  rod: solid({ x: BUSH_END, y: -1.1, w: 44, d: 2.2, r: 1 }, PLUNGER_Z - 1.1, 2.2, 3),
  collar: solid({ x: BUSH_END + 0.4, y: -2.2, w: 2.4, d: 4.4, r: 1 }, PLUNGER_Z - 2.2, 4.4, 3, 0.3),
};

const [DX, DY] = DIAL;
const STAND: Plan = { x: DX - 15, y: DY - 14, w: 30, d: 28, r: 3 };

function dialTicks() {
  const minor: string[] = [];
  const major: string[] = [];
  for (let step = 0; step < DIAL_SPAN; step++) {
    const angle = (step / DIAL_SPAN) * Math.PI * 2;
    const big = step % 5 === 0;
    const sx = Math.sin(angle);
    const sy = -Math.cos(angle);
    const outer = DIAL_R - 2.4;
    const inner = outer - (big ? 2.6 : 1.4);
    (big ? major : minor).push(onTop([[DX + sx * inner, DY + sy * inner], [DX + sx * outer, DY + sy * outer]], DIAL_TOP, P));
  }
  return { minor: join(minor), major: join(major) };
}

const DIAL_TICKS = dialTicks();
const GIVE_ANGLE = (14 / DIAL_SPAN) * Math.PI * 2;
const R_GIVE = DIAL_R - 1.4;

export const DIAL_ART = {
  stand: solid(STAND, 0, DIAL_Z, 4, 0.6),
  standScrews: [at([STAND.x + 3.4, STAND.y + 3.4, DIAL_Z]), at([STAND.x + STAND.w - 3.4, STAND.y + STAND.d - 3.4, DIAL_Z]), at([STAND.x + 3.4, STAND.y + STAND.d - 3.4, DIAL_Z]), at([STAND.x + STAND.w - 3.4, STAND.y + 3.4, DIAL_Z])],
  sleeve: solid({ x: FRAME_X + BAR, y: -2.6, w: DX - DIAL_R - FRAME_X - BAR + 0.6, d: 5.2, r: 1 }, PLUNGER_Z - 2.6, 5.2, 3),
  clamp: cylinder(FRAME_X + BAR + 3.2, 0, 1.6, PLUNGER_Z + 2.6, 2, 12),
  puck: cylinder(DX, DY, DIAL_R, DIAL_Z, DIAL_H, 56),
  bezel: ring(DX, DY, DIAL_R - 1, DIAL_TOP, 56),
  face: ring(DX, DY, DIAL_R - 2.4, DIAL_TOP, 56),
  knurl: knurl(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 3, DIAL_Z + DIAL_H, 56),
  band: sideArc(DX, DY, DIAL_R, DIAL_Z + DIAL_H - 3, 40),
  minor: DIAL_TICKS.minor,
  major: DIAL_TICKS.major,
  give: [-1, 1].map((side) => at([DX + Math.sin(side * GIVE_ANGLE) * R_GIVE, DY - Math.cos(side * GIVE_ANGLE) * R_GIVE, DIAL_TOP])),
  crown: solid({ x: DX + DIAL_R - 0.6, y: -2.4, w: 4.4, d: 4.8, r: 1.2 }, DIAL_Z + 2, 4, 3),
  crownCap: solid({ x: DX + DIAL_R + 3.6, y: -3.2, w: 2.6, d: 6.4, r: 1.2 }, DIAL_Z + 1.2, 5.6, 3),
  lug: solid({ x: DX - 3, y: DY - DIAL_R - 3.4, w: 6, d: 4, r: 1.2 }, DIAL_Z + 1.5, 5, 3),
  label: topMatrix([DX, DY + 5.2], DIAL_TOP, P, "x"),
};

const REST_GLASS = { x: -60, y: -16, w: 120, d: 32, r: 16 };
export const REST_OUTLINE = planOutline(REST_GLASS, GLASS_TOP, P, 12);
```

### examples/test-rig/live.tsx

```tsx
"use client";

import * as React from "react";
import { IsoFigure } from "../../kit/react/draw";
import { asksForStillness, useReadout } from "../../kit/react/live";
import { frameOf, type Frame } from "./pose";
import { HALF, REST, memberAt, one, poseOf, readoutOf, settled, sizeText, step, type Member, type Pose } from "./rig";
import { EX, FINGER_MOST, GRAB_MOST, HEIGHT, HOVER, PROBE_HOME, PROBE_MAX, PROBE_MIN, WIDTH, at } from "./view";

const FOLLOW = 0.09;
const DOWN = 0.07;
const UP = 0.16;
const NUDGE = 10;
const TOUR_FIRST = 1.4;
const TOUR_BACK = 3600;
const LOOP = 7.6;
const MOST_DT = 1 / 30;

interface Hand {
  held: boolean;
  grab: number;
  finger: number;
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const ease = (t: number) => {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
};

function tour(t: number): Hand {
  const at = t % LOOP;
  if (at < 0.6) return { held: false, grab: PROBE_HOME, finger: PROBE_HOME };
  if (at < 3.7) return { held: true, grab: PROBE_HOME, finger: PROBE_HOME - 80 * ease((at - 1.2) / 1.2) };
  return { held: false, grab: PROBE_HOME, finger: PROBE_HOME - 80 + 80 * ease((at - 4.4) / 1.2) };
}

interface Nodes {
  glass: SVGGElement | null;
  fill: SVGPathElement | null;
  shades: (SVGPathElement | null)[];
  top: SVGPathElement | null;
  crease: SVGPathElement | null;
  bevel: SVGPathElement | null;
  edge: SVGPathElement | null;
  rim: SVGPathElement | null;
  shine: SVGPathElement | null;
  coilsBack: SVGPathElement | null;
  coilsLeft: SVGPathElement | null;
  coilsRightBack: SVGPathElement | null;
  coilsRightFront: SVGPathElement | null;
  carriage: SVGGElement | null;
  plunger: SVGGElement | null;
  needle: SVGPathElement | null;
  pull: SVGPathElement | null;
  grab: SVGCircleElement | null;
  touch: SVGCircleElement | null;
  rider: SVGGElement | null;
  probe: SVGGElement | null;
  arm: SVGGElement | null;
  tip: SVGGElement | null;
  rest: SVGGElement | null;
}

function apply(nodes: Nodes, frame: Frame, held: boolean) {
  const { glass } = frame;
  nodes.fill?.setAttribute("d", glass.fill);
  glass.shades?.forEach((d, index) => nodes.shades[index]?.setAttribute("d", d));
  nodes.top?.setAttribute("d", glass.top);
  nodes.crease?.setAttribute("d", glass.crease);
  nodes.bevel?.setAttribute("d", glass.bevel ?? "");
  nodes.edge?.setAttribute("d", glass.outline);
  nodes.rim?.setAttribute("d", glass.rim);
  nodes.shine?.setAttribute("d", glass.shine);
  if (nodes.glass) {
    if (held) nodes.glass.dataset.lit = "";
    else delete nodes.glass.dataset.lit;
  }
  nodes.coilsBack?.setAttribute("d", frame.coilsBack);
  nodes.coilsLeft?.setAttribute("d", frame.coilsLeft);
  nodes.coilsRightBack?.setAttribute("d", frame.coilsRightBack);
  nodes.coilsRightFront?.setAttribute("d", frame.coilsRightFront);
  nodes.carriage?.setAttribute("transform", frame.carriage);
  nodes.plunger?.setAttribute("transform", frame.carriage);
  nodes.needle?.setAttribute("d", frame.needle);
  nodes.pull?.setAttribute("d", frame.pull);
  for (const [node, point] of [
    [nodes.grab, frame.grab],
    [nodes.touch, frame.finger],
  ] as const) {
    if (!node) continue;
    node.setAttribute("cx", `${point[0]}`);
    node.setAttribute("cy", `${point[1]}`);
    node.style.opacity = frame.pull ? "" : "0";
  }
  nodes.rider?.setAttribute("transform", frame.rider);
  nodes.probe?.setAttribute("transform", frame.probe);
  nodes.arm?.setAttribute("transform", frame.probe);
  nodes.tip?.setAttribute("transform", frame.tip);
}

function restShown(pose: Pose) {
  const off = Math.max(Math.abs(pose.mid - pose.half[0] + HALF[0]), Math.abs(pose.mid + pose.half[0] - HALF[0]), Math.abs(pose.half[1] - HALF[1]));
  return `${Math.round(clamp((off - 0.4) / 1.6, 0, 1) * 100) / 100}`;
}

function spokenOf(member: Member, pull: number, held: boolean) {
  const pose = poseOf(member);
  const size = sizeText(pose).replace(" × ", " by ");
  const state = held ? "Pressed" : member.swell.at === 0 && member.lean.at === 0 ? "At rest" : "Springing back";
  return `${state}: ${size} pixels, pulled ${one(Math.abs(pull))} px, leaning ${one(Math.abs(pose.lean))} px`;
}

const RESTING_TEXT = spokenOf(memberAt(), 0, false);

interface Props {
  label: string;
  base: React.ReactNode;
  rail: React.ReactNode;
  rider: React.ReactNode;
  block: React.ReactNode;
  frameBack: React.ReactNode;
  rods: React.ReactNode;
  carriage: React.ReactNode;
  plunger: React.ReactNode;
  rest: React.ReactNode;
  frameFront: React.ReactNode;
  dial: React.ReactNode;
  finger: React.ReactNode;
  arm: React.ReactNode;
}

export function StretchLive(props: Props) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const root = React.useRef<HTMLDivElement | null>(null);
  const nodes = React.useRef<Nodes>({
    glass: null,
    fill: null,
    shades: [null, null, null, null],
    top: null,
    crease: null,
    bevel: null,
    edge: null,
    rim: null,
    shine: null,
    coilsBack: null,
    coilsLeft: null,
    coilsRightBack: null,
    coilsRightFront: null,
    carriage: null,
    plunger: null,
    needle: null,
    pull: null,
    grab: null,
    touch: null,
    rider: null,
    probe: null,
    arm: null,
    tip: null,
    rest: null,
  });
  const member = React.useRef<Member>(memberAt());
  const hand = React.useRef<Hand>({ held: false, grab: PROBE_HOME, finger: PROBE_HOME });
  const local = React.useRef(PROBE_HOME);
  const finger = React.useRef(PROBE_HOME);
  const lift = React.useRef(1);
  const frame = React.useRef(0);
  const last = React.useRef(0);
  const clock = React.useRef(0);
  const script = React.useRef<((t: number) => Hand) | null>(null);
  const [pressing, setPressing] = React.useState(false);
  const user = React.useRef(false);
  const [hovering, setHovering] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [idle, setIdle] = React.useState(true);
  const [poke, setPoke] = React.useState(0);

  const rest = React.useMemo(() => frameOf(REST, 0, PROBE_HOME, PROBE_HOME, HOVER, PROBE_HOME), []);

  const grip = React.useCallback((next: Hand) => {
    const was = hand.current;
    if (next.held && !was.held) {
      const pose = poseOf(member.current);
      local.current = (next.grab - pose.mid) / (pose.half[0] / HALF[0]);
    }
    hand.current = next;
  }, []);

  const draw = React.useCallback(() => {
    const pose = poseOf(member.current);
    const now = hand.current;
    apply(nodes.current, frameOf(pose, member.current.lean.at, local.current, finger.current, HOVER * lift.current, PROBE_HOME, now.held), now.held);
    say(readoutOf(pose));
    const restNode = nodes.current.rest;
    const shownRest = restShown(pose);
    if (restNode && restNode.style.opacity !== shownRest) restNode.style.opacity = shownRest;
    const pulled = now.held ? finger.current - now.grab : 0;
    const node = root.current;
    if (node) {
      const value = `${Math.round(pulled)}`;
      if (node.getAttribute("aria-valuenow") !== value) node.setAttribute("aria-valuenow", value);
      const spoken = spokenOf(member.current, pulled, now.held);
      if (node.getAttribute("aria-valuetext") !== spoken) node.setAttribute("aria-valuetext", spoken);
    }
  }, [say]);

  const stop = React.useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }, []);

  const run = React.useCallback(() => {
    if (frame.current) return;
    last.current = 0;
    const tick = (now: number) => {
      const dt = last.current ? Math.min((now - last.current) / 1000, MOST_DT) : 1 / 60;
      last.current = now;
      const calm = asksForStillness();
      if (script.current) {
        clock.current += dt;
        grip(script.current(clock.current));
      }
      const want = hand.current;
      const follow = calm ? 1 : 1 - Math.exp(-dt / FOLLOW);
      finger.current += (want.finger - finger.current) * follow;
      if (Math.abs(want.finger - finger.current) < 0.02) finger.current = want.finger;
      const goal = want.held ? 0 : 1;
      const drop = calm ? 1 : 1 - Math.exp(-dt / (want.held ? DOWN : UP));
      lift.current += (goal - lift.current) * drop;
      if (Math.abs(goal - lift.current) < 0.002) lift.current = goal;
      const pulled = want.held ? finger.current - want.grab : 0;
      step(member.current, want.held, pulled, dt, calm);
      draw();
      const done = !script.current && settled(member.current, want.held, pulled) && finger.current === want.finger && lift.current === goal;
      frame.current = done ? 0 : requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [draw, grip]);

  const steer = React.useCallback(
    (next: Hand) => {
      script.current = null;
      grip(next);
      run();
    },
    [grip, run],
  );

  React.useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => setVisible(Boolean(entries.at(-1)?.isIntersecting)));
    observer.observe(node);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [stop]);

  const engaged = hovering || focused || pressing;

  React.useEffect(() => {
    if (engaged) {
      setIdle(false);
      return;
    }
    const timer = window.setTimeout(() => setIdle(true), TOUR_BACK);
    return () => window.clearTimeout(timer);
  }, [engaged, poke]);

  const touring = visible && idle && !engaged;

  React.useEffect(() => {
    if (!visible) {
      script.current = null;
      stop();
      return;
    }
    if (touring && !asksForStillness()) {
      const timer = window.setTimeout(
        () => {
          clock.current = 0;
          script.current = tour;
          run();
        },
        TOUR_FIRST * 1000,
      );
      return () => {
        window.clearTimeout(timer);
        script.current = null;
      };
    }
    script.current = null;
    if (user.current) {
      run();
      return;
    }
    steer({ held: false, grab: hand.current.grab, finger: hovering ? hand.current.finger : PROBE_HOME });
  }, [visible, touring, hovering, run, steer, stop]);

  const xAt = (clientX: number) => {
    const svg = root.current?.querySelector("svg");
    const box = svg?.getBoundingClientRect();
    if (!box || !box.width) return null;
    const sx = ((clientX - box.left) / box.width) * WIDTH;
    const origin = at([0, 0, 0]);
    return (sx - origin[0]) / EX[0];
  };

  const wake = () => {
    setIdle(false);
    setPoke((count) => count + 1);
  };

  const hoverTo = (x: number) => steer({ held: false, grab: hand.current.grab, finger: clamp(x, PROBE_MIN, PROBE_MAX) });

  const hold = (on: boolean) => {
    user.current = on;
    setPressing(on);
  };

  const pressAt = (x: number) => {
    hold(true);
    const grab = clamp(x, -GRAB_MOST, GRAB_MOST);
    steer({ held: true, grab, finger: grab });
  };

  const pullTo = (x: number) => steer({ held: true, grab: hand.current.grab, finger: clamp(x, -FINGER_MOST, FINGER_MOST) });

  const release = () => {
    hold(false);
    steer({ held: false, grab: hand.current.grab, finger: hand.current.finger });
  };

  const bind = <K extends keyof Nodes>(key: K) => (node: Nodes[K]) => {
    nodes.current[key] = node;
  };

  const shown = rest.glass;

  return (
    <div
      ref={(node) => {
        root.current = node;
        anchor.current = node;
      }}
      className="ms"
      role="slider"
      tabIndex={0}
      aria-label="Glass button on a test rig: Space presses or lets go, arrow keys move the finger and pull"
      aria-valuemin={-FINGER_MOST - GRAB_MOST}
      aria-valuemax={FINGER_MOST + GRAB_MOST}
      aria-valuenow={0}
      aria-valuetext={RESTING_TEXT}
      data-held={pressing ? "" : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovering(true);
      }}
      onPointerMove={(event) => {
        const x = xAt(event.clientX);
        if (x === null) return;
        if (user.current && event.currentTarget.hasPointerCapture(event.pointerId)) {
          wake();
          pullTo(x);
        } else if (event.pointerType === "mouse" && !user.current) {
          wake();
          hoverTo(x);
        }
      }}
      onPointerDown={(event) => {
        const x = xAt(event.clientX);
        if (x === null) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        wake();
        pressAt(x);
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        if (user.current) release();
      }}
      onPointerCancel={() => {
        if (user.current) release();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse" || user.current) return;
        setHovering(false);
        hoverTo(PROBE_HOME);
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => {
        setFocused(false);
        if (user.current) release();
      }}
      onKeyDown={(event) => {
        const now = hand.current;
        const by = event.shiftKey ? NUDGE * 3 : NUDGE;
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          if (event.repeat) return;
          wake();
          if (user.current) release();
          else pressAt(now.finger);
          return;
        }
        let x: number | null = null;
        if (event.key === "ArrowLeft" || event.key === "ArrowDown") x = now.finger - by;
        else if (event.key === "ArrowRight" || event.key === "ArrowUp") x = now.finger + by;
        else if (event.key === "Home") x = -Infinity;
        else if (event.key === "End") x = Infinity;
        else if (event.key === "Escape") {
          if (user.current) release();
          return;
        }
        if (x === null) return;
        event.preventDefault();
        wake();
        if (user.current) pullTo(x);
        else hoverTo(x);
      }}
    >
      <IsoFigure width={WIDTH} height={HEIGHT} label={props.label}>
        {props.base}
        <g>
          <g>
            {props.rail}
            <g ref={bind("rider")} transform={rest.rider}>
              {props.rider}
            </g>
            <g ref={bind("probe")} transform={rest.probe}>
              {props.block}
            </g>
          </g>
        </g>
        {props.frameBack}
        <g>
          <g>
            <path ref={bind("coilsBack")} className="iso-line ms-coil" data-tone="lo" d={rest.coilsBack} />
            {props.rods}
            <path ref={bind("coilsLeft")} className="iso-line ms-coil" data-tone="mid" d={rest.coilsLeft} />
            <g ref={bind("carriage")} transform={rest.carriage}>
              {props.carriage}
            </g>
          </g>
        </g>
        <g>
          <g ref={bind("glass")} className="iso-solid ms-glass">
            <path ref={bind("fill")} className="iso-fill" d={shown.fill} />
            {[0, 1, 2, 3].map((index) => (
              <path
                key={index}
                ref={(node) => {
                  nodes.current.shades[index] = node;
                }}
                className="iso-shade"
                data-shade={index}
                d={shown.shades?.[index] ?? ""}
              />
            ))}
            <path ref={bind("top")} className="iso-top" d={shown.top} />
            <path ref={bind("crease")} className="iso-line" data-tone="lo" d={shown.crease} />
            <path ref={bind("bevel")} className="iso-line iso-bevel" data-tone="lo" d={shown.bevel ?? ""} />
            <path ref={bind("rim")} className="iso-line ms-rim" data-tone="mid" d={shown.rim} />
            <path ref={bind("shine")} className="iso-line ms-shine" data-tone="hi" d={shown.shine} />
            <path ref={bind("edge")} className="iso-line iso-edge" data-tone="hi" d={shown.outline} />
          </g>
        </g>
        <g>
          <g ref={bind("rest")} style={{ opacity: 0 }}>
            {props.rest}
          </g>
        </g>
        <g>
          <g className="iso-wire ms-pull" data-tone="hi">
            <path ref={bind("pull")} className="iso-line" data-tone="lit" d={rest.pull} />
            <circle ref={bind("grab")} className="iso-wire-end" cx={rest.grab[0]} cy={rest.grab[1]} r={1.2} style={{ opacity: 0 }} />
            <circle ref={bind("touch")} className="iso-wire-end" cx={rest.finger[0]} cy={rest.finger[1]} r={1.2} style={{ opacity: 0 }} />
          </g>
        </g>
        <g>
          <path ref={bind("coilsRightBack")} className="iso-line ms-coil" data-tone="mid" d={rest.coilsRightBack} />
        </g>
        <g>
          <g ref={bind("plunger")} transform={rest.carriage}>
            {props.plunger}
          </g>
        </g>
        <g>
          <path ref={bind("coilsRightFront")} className="iso-line ms-coil" data-tone="mid" d={rest.coilsRightFront} />
        </g>
        {props.frameFront}
        <g>
          <g>
            {props.dial}
            <path ref={bind("needle")} className="iso-line ms-needle" data-tone="hi" d={rest.needle} />
          </g>
        </g>
        <g>
          <g ref={bind("tip")} transform={rest.tip}>
            {props.finger}
          </g>
        </g>
        <g>
          <g ref={bind("arm")} transform={rest.probe}>
            {props.arm}
          </g>
        </g>
      </IsoFigure>
    </div>
  );
}
```

### examples/test-rig/pose.ts

```ts
import { insetPlan, onTop, pathOf, planOutline, slabOf, type Flat, type SolidPaths } from "../../kit/iso-kit";
import { carried, type Pose } from "./rig";
import { AZIMUTH, BUSH_END, COIL_R, COIL_TURNS, DIAL, DIAL_SPAN, DIAL_TOP, DIAL_R, FRAME_X, GLASS_H, GLASS_TOP, GLASS_Z, P, ROD_Y, ROD_Z, at, shift } from "./view";

export interface GlassPaths extends SolidPaths {
  rim: string;
  shine: string;
}

export interface Frame {
  glass: GlassPaths;
  coilsBack: string;
  coilsLeft: string;
  coilsRightBack: string;
  coilsRightFront: string;
  carriage: string;
  needle: string;
  grab: Flat;
  finger: Flat;
  pull: string;
  rider: string;
  probe: string;
  tip: string;
}

const RADIANS = Math.PI / 180;
const SIN_A = Math.sin(AZIMUTH * RADIANS);
const COS_E = Math.cos(30 * RADIANS);
const SIN_E = Math.sin(30 * RADIANS);
const PER_TURN = 16;
const tenth = (value: number) => Math.round(value * 10) / 10;

export function glassOf(pose: Pose): GlassPaths {
  const [hx, hy] = pose.half;
  const plan = { x: pose.mid - hx, y: -hy, w: hx * 2, d: hy * 2, r: hy };
  const paths = slabOf(plan, GLASS_Z, GLASS_H, P, 10, 1.2);
  const inner = insetPlan(plan, 3.2);
  const shine = [
    onTop([[pose.mid - hx * 0.62, -hy + 5.4], [pose.mid + hx * 0.18, -hy + 5.4]], GLASS_TOP, P),
    onTop([[pose.mid + hx * 0.3, -hy + 5.4], [pose.mid + hx * 0.42, -hy + 5.4]], GLASS_TOP, P),
  ].join("");
  return { ...paths, rim: planOutline(inner, GLASS_TOP, P, 10), shine };
}

function coil(from: number, to: number, y: number) {
  const count = COIL_TURNS * PER_TURN;
  const back: Flat[][] = [];
  const front: Flat[][] = [];
  let run: Flat[] = [];
  let facing: boolean | null = null;
  for (let index = 0; index <= count; index++) {
    const share = index / count;
    const angle = share * COIL_TURNS * Math.PI * 2;
    const cy = Math.cos(angle);
    const cz = Math.sin(angle);
    const point = at([from + (to - from) * share, y + COIL_R * cy, ROD_Z + COIL_R * cz]);
    const near = cy * SIN_A * COS_E + cz * SIN_E > 0;
    if (facing === null) facing = near;
    if (near !== facing) {
      run.push(point);
      (facing ? front : back).push(run);
      run = [point];
      facing = near;
      continue;
    }
    run.push(point);
  }
  if (run.length > 1) (facing ? front : back).push(run);
  return { back: back.map((points) => pathOf(points)).join(""), front: front.map((points) => pathOf(points)).join("") };
}

function needleOf(lean: number) {
  const angle = (-lean / DIAL_SPAN) * Math.PI * 2;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = DIAL;
  const point = (along: number, across: number) => at([cx + ux * along - uy * across, cy + uy * along + ux * across, DIAL_TOP + 0.1]);
  return pathOf([point(DIAL_R - 3.4, 0), point(0, 0.75), point(-3, 0.35), point(-3, -0.35), point(0, -0.75)], true);
}

export function frameOf(pose: Pose, lean: number, grab: number, finger: number, lift: number, home: number, held = false): Frame {
  const left = ROD_Y;
  const coils = [
    coil(-FRAME_X, -BUSH_END + lean, -left),
    coil(-FRAME_X, -BUSH_END + lean, left),
    coil(BUSH_END + lean, FRAME_X, -left),
    coil(BUSH_END + lean, FRAME_X, left),
  ];
  const grabX = carried(pose, grab);
  const grabAt = at([grabX, 0, GLASS_TOP]);
  const fingerAt = at([finger, 0, GLASS_TOP + lift]);
  return {
    glass: glassOf(pose),
    coilsBack: coils.map((one) => one.back).join(""),
    coilsLeft: coils[0]!.front + coils[1]!.front,
    coilsRightBack: coils[2]!.front,
    coilsRightFront: coils[3]!.front,
    carriage: shift(lean),
    needle: needleOf(lean),
    grab: [tenth(grabAt[0]), tenth(grabAt[1])],
    finger: [tenth(fingerAt[0]), tenth(fingerAt[1])],
    pull: !held || Math.abs(grabX - finger) < 0.6 ? "" : pathOf([grabAt, fingerAt]),
    rider: shift(grab),
    probe: shift(finger - home),
    tip: shift(finger - home, lift),
  };
}
```

### examples/test-rig/rig.ts

```ts
export type Pair = [number, number];
export type Tuning = readonly [number, number];

export interface Spring {
  at: number;
  rate: number;
}

export interface Member {
  swell: Spring;
  lean: Spring;
}

export interface Pose {
  mid: number;
  half: Pair;
  lean: number;
  press: number;
}

export const HALF: Pair = [60, 16];
export const SWELL = 0.08;
export const SWELL_MOST = 6;
export const SWELL_FLOOR = -0.25;
export const RUBBER = 0.55;
const STRETCH = 0.35;
export const STRETCH_MOST = 0.08;
const THIN = 0.5;
const SOFT = 1;
export const GIVE = 14;
export const REACH = 0.15;
export const GIVE_MOST = 0.25;
const QUIET = 0.0005;
const SUB_RATE = 240;
export const FRAME = 1 / 60;

export const PRESS_SPRING: Tuning = [700, 32];
export const HOLD_SPRING: Tuning = [540, 40];
export const RELEASE_SPRING: Tuning = [320, 16];

const LONGEST = Math.max(HALF[0], HALF[1]);
export const SHARE = Math.min(SWELL, SWELL_MOST / LONGEST);
export const GIVEN = Math.min(GIVE, REACH * 2 * LONGEST);
export const ACROSS = (GIVEN * HALF[1]) / LONGEST;

export const zeta = ([stiff, drag]: Tuning) => drag / (2 * Math.sqrt(stiff));

function spring(held: Spring, want: number, dt: number, [stiff, drag]: Tuning, calm: boolean) {
  const damping = calm ? 2 * Math.sqrt(stiff) : drag;
  const steps = Math.max(Math.ceil(dt * SUB_RATE), 1);
  const slice = dt / steps;
  for (let step = 0; step < steps; step++) {
    held.rate += (want - held.at) * stiff * slice - held.rate * damping * slice;
    held.at += held.rate * slice;
  }
  if (Math.abs(want - held.at) < QUIET && Math.abs(held.rate) < QUIET) {
    held.at = want;
    held.rate = 0;
  }
}

export function rubberBand(distance: number, limit: number) {
  return limit <= 0 ? 0 : limit * (1 - 1 / (1 + (RUBBER * distance) / limit));
}

const softened = (value: number) => Math.hypot(value, SOFT) - SOFT;

function stretched(lean: number, half: number, grow: number) {
  const most = STRETCH_MOST * grow * half;
  return most * Math.tanh((STRETCH * softened(lean)) / most);
}

export const grownOf = (member: Member) => 1 + SHARE * Math.max(member.swell.at, SWELL_FLOOR);

export const memberAt = (swell = 0, lean = 0): Member => ({ swell: { at: swell, rate: 0 }, lean: { at: lean, rate: 0 } });

export function step(member: Member, held: boolean, pull: number, dt: number, calm = false) {
  spring(member.swell, held ? 1 : 0, dt, held ? PRESS_SPRING : RELEASE_SPRING, calm);
  const want = held && !calm ? Math.sign(pull) * rubberBand(Math.abs(pull), GIVEN) : 0;
  spring(member.lean, want, dt, held ? HOLD_SPRING : RELEASE_SPRING, calm);
}

export function poseOf(member: Member): Pose {
  const grow = grownOf(member);
  const lean = member.lean.at;
  const stretch = stretched(lean, HALF[0], grow);
  const ratio = 1 + stretch / (grow * HALF[0]);
  return {
    mid: lean - Math.sign(lean) * stretch,
    half: [grow * HALF[0] * ratio, grow * HALF[1] * Math.pow(ratio, -THIN)],
    lean,
    press: Math.min(Math.max(member.swell.at, 0), 1.2),
  };
}

export const carried = (pose: Pose, x: number) => pose.mid + (pose.half[0] / HALF[0]) * x;

export const settled = (member: Member, held: boolean, pull: number) =>
  member.swell.rate === 0 && member.lean.rate === 0 && member.swell.at === (held ? 1 : 0) && (held || member.lean.at === 0) && (held || pull === 0);

export const one = (value: number) => {
  const text = (Math.round(value * 10) / 10).toFixed(1);
  return text === "-0.0" ? "0.0" : text;
};

export const two = (value: number) => (Math.round(value * 100) / 100).toFixed(2);

export const sizeText = (pose: Pose) => `${one(pose.half[0] * 2)} × ${one(pose.half[1] * 2)}`;

export function steady(pull: number) {
  const member = memberAt();
  for (let frame = 0; frame < 360; frame++) step(member, true, pull, FRAME);
  return poseOf(member);
}

function pressRun() {
  const member = memberAt();
  let peak = 0;
  let peakAt = 0;
  for (let frame = 1; frame <= 120; frame++) {
    step(member, true, 0, FRAME);
    const tall = poseOf(member).half[1] * 2;
    if (tall > peak) {
      peak = tall;
      peakAt = frame * FRAME;
    }
  }
  return { peak, peakAt };
}

export const STILL_ENOUGH = 0.1;

function releaseRun(pull: number) {
  const member = memberAt();
  for (let frame = 0; frame < 360; frame++) step(member, true, pull, FRAME);
  let swing = 0;
  let swingAt = 0;
  let dip = 0;
  let still = 0;
  for (let frame = 1; frame <= 300; frame++) {
    step(member, false, 0, FRAME);
    const lean = member.lean.at;
    if (-Math.sign(pull) * lean > swing) {
      swing = -Math.sign(pull) * lean;
      swingAt = frame * FRAME;
    }
    dip = Math.max(dip, (1 - grownOf(member)) * 100);
    const pose = poseOf(member);
    const edges = [pose.mid - pose.half[0], pose.mid + pose.half[0], -pose.half[1], pose.half[1]];
    const rest = [-HALF[0], HALF[0], -HALF[1], HALF[1]];
    const off = Math.max(...edges.map((edge, index) => Math.abs(edge - rest[index]!)));
    if (off > STILL_ENOUGH) still = (frame + 1) * FRAME;
  }
  return { swing, swingAt, dip, still };
}

export const DRAG = 80;
export const PULL_MOST = 110;
export const REST: Pose = { mid: 0, half: [HALF[0], HALF[1]], lean: 0, press: 0 };
export const PRESSED = steady(0);
export const PULLED = steady(-DRAG);
export const PULLED_MOST = steady(-PULL_MOST);
export const PRESS_RUN = pressRun();
export const RELEASE_RUN = releaseRun(-DRAG);
export const DIP_MOST = -SWELL_FLOOR * SHARE * 100;
export const SIDE_GROWTH = SHARE * HALF[0];

export function readoutOf(pose: Pose) {
  return `${sizeText(pose)} · lean ${one(Math.abs(pose.lean))} px`;
}
```

### examples/test-rig/stretch.css

```css
.ms {
  --ms-glass-top: #262626;
  --ms-glass-lit-top: #2e2e2e;
  border-radius: 10px;
  cursor: grab;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
}

.iso[data-theme="light"] .ms {
  --ms-glass-top: #fefefd;
  --ms-glass-lit-top: #fffffe;
}

.ms[data-held] {
  cursor: grabbing;
}

.ms:focus-visible {
  outline: 1px solid var(--anatomy-muted);
  outline-offset: 6px;
}

.ms .iso-svg {
  overflow: visible;
}

.ms-glass > .iso-top {
  fill: var(--ms-glass-top);
}

.ms-glass[data-lit] > .iso-top {
  fill: var(--ms-glass-lit-top);
}

.ms-glass[data-lit] > .iso-edge {
  stroke: var(--anatomy-lit);
}

.ms-shine {
  stroke-linecap: round;
  opacity: 0.55;
}

.ms-shadow {
  filter: blur(4px);
  opacity: 0.8;
  transform: translateY(1px);
}

.ms-coil {
  stroke-linejoin: round;
}

.ms-needle {
  fill: var(--anatomy-lit-top);
}

.ms-pull .iso-wire-end {
  transition: opacity 160ms var(--anatomy-ease);
}

@media (prefers-reduced-motion: reduce) {
  .ms * {
    transition: none !important;
  }
}

@media (max-width: 640px) {
  .ms {
    overflow: hidden;
  }

  .iso-plate .ms .iso-svg {
    width: 118%;
    margin: -4% -9% -3%;
  }
}
```

### examples/test-rig/view.ts

```ts
import { iso, type Flat, type Plan, type Point3, type Projection } from "../../kit/iso-kit";

export const WIDTH = 600;
export const HEIGHT = 340;
const PAD = 34;
export const AZIMUTH = 57;

export const BASE: Plan = { x: -134, y: -82, w: 298, d: 150, r: 9 };
export const BASE_H = 9;
export const FOOT_H = 5;

export const FRAME_X = 101;
export const FRAME_Y = 37;
export const BAR = 9;
export const BAR_H = 12;

export const ROD_Y = 18;
export const ROD_Z = 6;
export const ROD_HALF = 2;
export const COIL_R = 4.2;
export const COIL_TURNS = 6;

export const CARRIAGE: Plan = { x: -72, y: -26, w: 144, d: 52, r: 4 };
export const CARRIAGE_Z = 3;
export const CARRIAGE_H = 5;
export const CARRIAGE_TOP = CARRIAGE_Z + CARRIAGE_H;
export const BUSH_END = 80;
export const BUSH_W = 14;
export const BUSH_D = 12;

export const GLASS_Z = CARRIAGE_TOP;
export const GLASS_H = 10;
export const GLASS_TOP = GLASS_Z + GLASS_H;

export const PLUNGER_Z = 6;
export const DIAL: Flat = [131, 0];
export const DIAL_R = 15;
export const DIAL_Z = 3;
export const DIAL_H = 8;
export const DIAL_TOP = DIAL_Z + DIAL_H;
export const DIAL_SPAN = 20;

export const RAIL_Y = -66;
export const RAIL_D = 8;
export const RAIL_Z = 50;
export const RAIL_H = 8;
export const POST_L = -124;
export const POST_R = 66;
export const POST = 12;

export const PROBE_HOME = 45;
export const PROBE_MIN = -98;
export const PROBE_MAX = 48;
export const HOUSING_R = 5.5;
export const HOUSING_Z = 44;
export const HOUSING_H = 20;
export const PAD_R = 4.4;
export const PAD_H = 3;
export const HOVER = 12;
export const STEM = 28;

export const GRAB_MOST = 52;
export const FINGER_MOST = 62;

function fit(points: Point3[]): Projection {
  const unit: Projection = { origin: [0, 0], scale: 1, azimuth: AZIMUTH };
  const flat = points.map((point) => iso(point, unit));
  const xs = flat.map(([x]) => x);
  const ys = flat.map(([, y]) => y);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const up = Math.min(...ys);
  const down = Math.max(...ys);
  const scale = Math.min((WIDTH - PAD * 2) / (right - left), (HEIGHT - PAD * 2) / (down - up));
  return { origin: [WIDTH / 2 - ((left + right) / 2) * scale, HEIGHT / 2 - ((up + down) / 2) * scale], scale, azimuth: AZIMUTH };
}

const corners = ({ x, y, w, d }: Plan, z0: number, z1: number): Point3[] => {
  const out: Point3[] = [];
  for (const px of [x, x + w]) for (const py of [y, y + d]) for (const z of [z0, z1]) out.push([px, py, z]);
  return out;
};

export const P = fit([
  ...corners(BASE, -BASE_H - FOOT_H, 0),
  ...corners({ x: POST_L, y: RAIL_Y - RAIL_D / 2, w: POST_R + POST - POST_L, d: RAIL_D, r: 0 }, RAIL_Z, RAIL_Z + RAIL_H + 6),
]);

export const at = (point: Point3) => iso(point, P);

const ORIGIN = at([0, 0, 0]);
const minus = (a: Flat, b: Flat): Flat => [a[0] - b[0], a[1] - b[1]];
export const EX = minus(at([1, 0, 0]), ORIGIN);
export const EZ = minus(at([0, 0, 1]), ORIGIN);

const fine = (value: number) => Math.round(value * 100) / 100;

export const shift = (x: number, z = 0) => `translate(${fine(EX[0] * x + EZ[0] * z)} ${fine(EX[1] * x + EZ[1] * z)})`;
```

### examples/turning-dial/build.mjs

```js
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import * as G from "../../kit/lathe.mjs";
import * as A from "../../kit/audit.mjs";
import { turning } from "../../kit/turn-build.mjs";
import * as TA from "../../kit/turn-audit.mjs";
import { turnScript, glScript } from "../../scripts/inline-kit.mjs";
import { glCamera } from "../../kit/gl.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const theme = argv.includes("--light") ? "light" : "dark";

const WIDTH = 640;
const HEIGHT = 470;
const AZIMUTH = 40;
const ELEVATION = 31;

const BASE = { x: -82, y: -78, w: 164, d: 156, r: 8 };
const BASE_H = 12;
const FOOT_H = 5;
const PLATE = { x: -72, y: -68, w: 144, d: 136, r: 6 };
const PLATE_Z0 = 8;
const PLATE_Z1 = 10;
const DIAL_R = 50;
const SKIRT_TOP = 14.4;
const FACE_Z = 17.6;
const FACE_R = 46;
const HUB_R = 12;
const HUB_TOP = 19.4;
const PALM = { x: -18.5, y: -16.5, w: 30, d: 33, r: 3.2 };
const PALM_TOP = HUB_TOP + 8;
const COVER = { x: -15.5, y: -13.2, w: 26.6, d: 26.4, r: 2.6 };
const COVER_TOP = PALM_TOP + 1.2;
const INDEX_AT = ((AZIMUTH + 180) * Math.PI) / 180;

export const P = k.fitProjection([...k.boxCorners(BASE, -BASE_H - FOOT_H, 0), [0, 0, 40]], WIDTH, HEIGHT, { pad: 22, azimuth: AZIMUTH, elevation: ELEVATION });
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const VERT = (x, y) => G.frameOf([x, y, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

export const R = A.recorder(P);
const put = (item) => R.put({ ...item, shapes: item.shapes.map((shape, index) => R.solid(Object.assign(shape, { name: shape.name ?? (index ? `${item.name}#${index + 1}` : item.name) }))) });

function base() {
  for (const [x, y] of k.corners(BASE, 22)) {
    const svg = S(k.cylinder(x, y, 7, -BASE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }) + S(k.cylinder(x, y, 5.4, -BASE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" });
    put({ name: `stand.foot.${x}.${y}`, layer: "back", at: [x, y, -BASE_H - FOOT_H], svg, shapes: [A.cylinder(x, y, 7, -BASE_H - FOOT_H, 1.6, { ground: true }), A.cylinder(x, y, 5.4, -BASE_H - FOOT_H + 1.6, FOOT_H - 1.6)] });
  }
  const screws = k.corners(BASE, 7);
  const svg = S(k.slabOf(BASE, -BASE_H, BASE_H, P, 8, 1.6), { tone: "mid", inner: L(k.sideSeam(BASE, -BASE_H + 4, P, 8), { tone: "faint" }) }) + L(screws.map(([x, y]) => k.ring(x, y, 2.1, 0, P, 16)).join(""), { tone: "lo" }) + D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 });
  put({ name: "stand.base", layer: "back", at: [0, 0, -BASE_H], bias: 4, svg, shapes: [A.slab(BASE, -BASE_H, BASE_H, { ground: true })] });
}

const WHEEL_AT = [40 * Math.cos((AZIMUTH * Math.PI) / 180), 40 * Math.sin((AZIMUTH * Math.PI) / 180)];
const WHEEL_R = 32;
const PINION_R = 8;
const LOCK_Z0 = 3.2;
const LOCK_Z1 = 7.2;
const WINDOW = { x: 42.4, y: 35.6, w: 12.6, d: 10.4, r: 2.2 };

function backPosts() {
  const out = [];
  const V = [Math.cos((AZIMUTH * Math.PI) / 180), Math.sin((AZIMUTH * Math.PI) / 180)];
  for (const [x, y] of byDepth(k.corners(PLATE, 12))) {
    const front = x * V[0] + y * V[1] > 0;
    const svg = S(k.cylinder(x, y, 3.4, 0, PLATE_Z0, P, 28), { tone: "mid", crease: "none" });
    put({ name: `stand.post.${x}.${y}`, layer: front ? "mid" : "back", at: [x, y, 0], svg, shapes: [A.cylinder(x, y, 3.4, 0, PLATE_Z0)] });
  }
  for (const [name, [x, y], r] of [["stand.washer.dial", [0, 0], 4.2], ["stand.washer.wheel", WHEEL_AT, 6.4]]) {
    const svg = S(k.cylinder(x, y, r, 0, LOCK_Z0, P, 32), { tone: "lo" });
    put({ name, layer: "back", at: [x, y, 0], svg, shapes: [A.cylinder(x, y, r, 0, LOCK_Z0)] });
  }
}

function windowed() {
  const slab = k.slabOf(PLATE, PLATE_Z0, PLATE_Z1 - PLATE_Z0, P, 8, 1);
  const ring = k.roundedPlan(WINDOW, 4);
  const hole = k.onTop(ring, PLATE_Z1, P, true);
  const V = [Math.cos((AZIMUTH * Math.PI) / 180), Math.sin((AZIMUTH * Math.PI) / 180)];
  const lx = -Math.sin((AZIMUTH * Math.PI) / 180);
  const ly = Math.cos((AZIMUTH * Math.PI) / 180);
  const n = ring.length;
  const walls = [[], [], [], []];
  const bottoms = [];
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    if (nx * V[0] + ny * V[1] <= 1e-9) continue;
    const shade = Math.min(3, Math.max(0, Math.floor(((nx * lx + ny * ly + 1) / 2) * 4)));
    walls[shade].push(k.pathOf([at([a[0], a[1], PLATE_Z1]), at([b[0], b[1], PLATE_Z1]), at([b[0], b[1], PLATE_Z0]), at([a[0], a[1], PLATE_Z0])], true));
    bottoms.push([a, b]);
  }
  const clip = `<clipPath id="td-window"><path d="${hole}"/></clipPath>`;
  const wallSvg = walls.map((list, shade) => (list.length ? `<path class="iso-shade" data-shade="${shade}" d="${list.join("")}"/>` : "")).join("");
  const under = bottoms.map(([a, b]) => k.pathOf([at([a[0], a[1], PLATE_Z0]), at([b[0], b[1], PLATE_Z0])])).join("");
  const screws = byDepth(k.corners(PLATE, 12));
  const inner = [
    `<g clip-path="url(#td-window)">${wallSvg}${L(under, { tone: "lo" })}</g>`,
    L(k.planOutline(k.insetPlan(PLATE, 4), PLATE_Z1, P), { tone: "faint" }),
    L(screws.map(([x, y]) => k.ring(x, y, 2.4, PLATE_Z1, P, 18)).join(""), { tone: "lo" }),
    L(k.planOutline(k.insetPlan(WINDOW, -1.4), PLATE_Z1, P, 4), { tone: "faint" }),
  ].join("");
  const body = `<defs>${clip}</defs><g class="iso-solid"><path class="iso-fill" fill-rule="evenodd" d="${slab.fill}${hole}"/>${slab.shades.map((d, shade) => (d ? `<path class="iso-shade" data-shade="${shade}" d="${d}"/>` : "")).join("")}<path class="iso-top" fill-rule="evenodd" d="${slab.top}${hole}"/><path class="iso-line iso-crease" data-tone="faint" d="${slab.crease}"/><path class="iso-line iso-bevel" data-tone="faint" d="${slab.bevel}"/>${inner}<path class="iso-line iso-edge" data-tone="mid" d="${slab.outline}${hole}"/></g>`;
  const dots = D(screws.map(([x, y]) => at([x, y, PLATE_Z1])), { size: 0.5 });
  return `<path class="iso-halo" d="${k.haloOf(k.insetPlan(PLATE, 4), PLATE_Z0, 0.1, P)}" style="filter:blur(5px)"/>${body}${dots}`;
}

function midStatic() {
  const svg = windowed();
  const corners = k.roundedPlan(PLATE, 8);
  void corners;
  put({ name: "stand.plate", layer: "mid", at: [0, 0, PLATE_Z0], svg, shapes: [A.slab(PLATE, PLATE_Z0, PLATE_Z1 - PLATE_Z0)] });
  const c = Math.cos(INDEX_AT);
  const s = Math.sin(INDEX_AT);
  const wedge = [[DIAL_R + 1.2, -0.7], [DIAL_R + 1.2, 0.7], [DIAL_R + 7.4, 2.6], [DIAL_R + 7.4, -2.6]].map(([r, t]) => [c * r - s * t, s * r + c * t]);
  const wedgeSvg = S(k.extrude(wedge, PLATE_Z1, 3, P, { bevel: 0.35 }), { tone: "hi", lit: true });
  put({ name: "stand.index", layer: "mid", at: [c * 48, s * 48, PLATE_Z1], svg: `<g data-mat="brass">${wedgeSvg}</g>`, shapes: [A.extruded(wedge, PLATE_Z1, 3)] });
}


export const T = turning(P, { recorder: R });
const dial = T.group("dial", { turn: { pivot: [0, 0] } });
const wheel = T.group("wheel", { turn: { pivot: WHEEL_AT } });
const PAWL_AT = [0, DIAL_R + 8.3];
const pawl = T.group("pawl", { hinge: { point: [PAWL_AT[0], PAWL_AT[1], 0], axis: [0, 0, 1], range: [-4, 4] } });
const lock = T.layer("lock");
const face = T.layer("dial");
const hand = T.layer("hand");
T.stack(["back", "lock", "mid", "dial", "hand", "front"]);
export const follow = (values) => ({ ...values, wheel: -(values.dial ?? 0) / 4, pawl: 4 * Math.sin(((values.dial ?? 0) * Math.PI) / 18), "f2.mcp": -22 * (values.lift ?? 0), "f2.pip": -14 * (values.lift ?? 0), "f2.dip": -9 * (values.lift ?? 0) });
export const tapAt = (time) => {
  const phase = ((time % 4) + 4) % 4;
  const up = Math.min(1, Math.max(0, (phase - 0.4) / 0.9));
  const down = Math.min(1, Math.max(0, (phase - 2.2) / 1.1));
  const ease = (x) => x * x * (3 - 2 * x);
  return ease(up) * (1 - ease(down));
};
export const breakAt = (time) => {
  if (!(time > 0)) return null;
  const flight = 0.79888;
  const c = 1.0;
  let phi = 0;
  let psi = 0;
  let y = 0;
  let z = 0;
  if (time < flight) {
    const s = time / flight;
    phi = 2 * Math.PI * s * s * (3 - 2 * s);
    y = 16 * time;
    z = 25 * time - 49 * time * time;
  } else {
    const k = 1 - Math.exp(-(time - flight) / 0.25);
    phi = 2 * Math.PI;
    y = 16 * flight + 1.5 * k;
    z = -11.3;
    psi = (40 * Math.PI * k) / 180;
  }
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const cz = Math.cos(psi);
  const sz = Math.sin(psi);
  const R = [cz, -sz * cp, sz * sp, sz, cz * cp, -cz * sp, 0, sp, cp];
  return { R, t: [-R[2] * c, y - R[5] * c, z + c - R[8] * c] };
};
export const BREAK_END = 2.2;
export const poses = () => {
  const out = Array.from({ length: 1440 }, (_, deg) => follow({ dial: deg, lift: tapAt(deg / 30) }));
  for (let start = 0; start < 360; start += 45) for (let f = 0; f <= 66; f++) out.push(follow({ dial: start + f * 0.6, lift: tapAt(f / 30), pod: breakAt(f / 30) }));
  return out;
};

const DIAL_PROFILE = [[PLATE_Z1, DIAL_R], [SKIRT_TOP, DIAL_R], [FACE_Z, FACE_R]];
const DIAL_F = VERT(0, 0);
const tick = (angle, from, to) => `M${(Math.sin(angle) * from).toFixed(3)} ${(-Math.cos(angle) * from).toFixed(3)}L${(Math.sin(angle) * to).toFixed(3)} ${(-Math.cos(angle) * to).toFixed(3)}`;
const ringPath = (r, steps) => Array.from({ length: steps }, (_, j) => `${j ? "L" : "M"}${(r * Math.cos((j / steps) * Math.PI * 2)).toFixed(3)} ${(r * Math.sin((j / steps) * Math.PI * 2)).toFixed(3)}`).join("") + "Z";
const faceMarkup = () => {
  const rim = FACE_R - 0.8;
  const minor = [];
  const major = [];
  for (let i = 0; i < 100; i++) {
    const angle = (i / 100) * Math.PI * 2;
    (i % 10 ? minor : major).push(tick(angle, rim - (i % 10 ? 1.4 : 2.6), rim));
  }
  const numerals = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const r = rim - 5.4;
    return `<text class="iso-face-text" data-tone="lo" font-size="3.4" text-anchor="middle" transform="translate(${(Math.sin(angle) * r).toFixed(3)} ${(-Math.cos(angle) * r).toFixed(3)}) rotate(${(i * 36).toFixed(1)}) translate(0 1.2)">${i * 10}</text>`;
  }).join("");
  return `<path class="iso-line" data-tone="lo" d="${ringPath(rim, 160)}"/><path class="iso-line" data-tone="lo" d="${minor.join("")}"/><path class="iso-line" data-tone="mid" d="${major.join("")}"/>${numerals}<path class="iso-line" data-tone="faint" d="${ringPath(33.5, 140)}"/>`;
};
const dialBody = T.round({ name: "dial.body", group: dial, layer: face, F: DIAL_F, s0: PLATE_Z1, s1: SKIRT_TOP, r: DIAL_R, tone: "hi", crease: "lo", material: "steel", details: { ribs: { s0: PLATE_Z1 + 0.9, s1: SKIRT_TOP - 0.7, count: 150, fade: [0.08, 0.5], seams: true, tone: "lo" } } });
const dialBevel = T.round({ name: "dial.bevel", group: dial, layer: face, F: DIAL_F, s0: SKIRT_TOP, s1: FACE_Z, r: [DIAL_R, FACE_R], tone: "hi", crease: "lo", material: "steel" });
T.plane({ part: dialBevel, o: [0, 0, FACE_Z], u: [1, 0, 0], v: [0, 1, 0], svg: faceMarkup(), fade: [0.04, 0.3] });
void dialBody;
T.round({ name: "dial.hub", group: dial, layer: hand, F: DIAL_F, s0: FACE_Z, s1: HUB_TOP, r: HUB_R, tone: "mid", material: "chrome", details: { seams: [FACE_Z + 0.9] } });

const wheelFace = () => {
  const minor = [];
  const major = [];
  for (let i = 0; i < 100; i++) {
    const angle = (i / 100) * Math.PI * 2;
    (i % 10 ? minor : major).push(tick(angle, WHEEL_R - 3.2 - (i % 10 ? 1.2 : 2.4), WHEEL_R - 3.2));
  }
  const numerals = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const r = WHEEL_R - 9.4;
    return `<text class="iso-face-text" data-tone="mid" font-size="4.2" text-anchor="middle" transform="translate(${(Math.sin(angle) * r).toFixed(3)} ${(-Math.cos(angle) * r).toFixed(3)}) rotate(${(i * 36).toFixed(1)}) translate(0 1.5)">${i}</text>`;
  }).join("");
  return `<path class="iso-line" data-tone="lo" d="${ringPath(WHEEL_R - 3.2, 180)}"/><path class="iso-line" data-tone="lo" d="${minor.join("")}"/><path class="iso-line" data-tone="mid" d="${major.join("")}"/>${numerals}`;
};
T.round({ name: "lock.pinion", group: dial, layer: lock, F: VERT(0, 0), s0: LOCK_Z0, s1: LOCK_Z1, r: PINION_R, tone: "mid", material: "brass", details: { ribs: { s0: LOCK_Z0 + 0.5, s1: LOCK_Z1 - 0.5, count: 48, seams: true, tone: "lo" } } });
const wheelDisc = T.round({ name: "lock.wheel", group: wheel, layer: lock, F: VERT(WHEEL_AT[0], WHEEL_AT[1]), s0: LOCK_Z0, s1: LOCK_Z1, r: WHEEL_R, tone: "hi", crease: "lo", material: "brass", details: { ribs: { s0: LOCK_Z0 + 0.5, s1: LOCK_Z1 - 0.5, count: 192, seams: true, tone: "lo" } } });
T.plane({ part: wheelDisc, o: [WHEEL_AT[0], WHEEL_AT[1], LOCK_Z1], u: [1, 0, 0], v: [0, 1, 0], svg: wheelFace() });
T.round({ name: "lock.wheel.hub", group: wheel, layer: lock, F: VERT(WHEEL_AT[0], WHEEL_AT[1]), s0: LOCK_Z1, s1: LOCK_Z1 + 0.5, r: 6, tone: "mid", material: "steel", details: { bolts: [{ s: LOCK_Z1 + 0.5, r: 3.8, count: 4, size: 0.5, phase: 0.4 }] } });

T.round({ name: "pawl.post", layer: face, F: VERT(PAWL_AT[0], PAWL_AT[1]), s0: PLATE_Z1, s1: PLATE_Z1 + 1, r: 2.4, tone: "mid", material: "gunmetal" });
const pawlRing = [];
for (let j = 0; j <= 10; j++) pawlRing.push([PAWL_AT[0] + 2.2 * Math.cos((j / 10) * Math.PI), PAWL_AT[1] + 2.2 * Math.sin((j / 10) * Math.PI)]);
pawlRing.push([PAWL_AT[0] - 0.6, DIAL_R + 0.4], [PAWL_AT[0], DIAL_R + 0.15], [PAWL_AT[0] + 0.6, DIAL_R + 0.4]);
T.prism({ name: "pawl.arm", group: pawl, layer: face, F: { o: [0, 0, 0], a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, polygon: pawlRing, s0: PLATE_Z1 + 1, s1: PLATE_Z1 + 2.6, tone: "hi", crease: "lo", bevel: 0.3, material: "chrome" });
T.round({ name: "pawl.pin", group: pawl, layer: face, F: VERT(PAWL_AT[0], PAWL_AT[1]), s0: PLATE_Z1 + 2.6, s1: PLATE_Z1 + 3.3, r: 1.1, tone: "mid", material: "steel", details: { bolts: [{ s: PLATE_Z1 + 3.3, r: 0, count: 1, size: 0.45 }] } });

const H = { group: dial, layer: hand };
const plan = (name, rect, z, h, extra = {}) => T.prism({ name, ...H, plan: rect, z, h, steps: extra.steps ?? 2, tone: "mid", ...extra });
const along = (name, F, s0, s1, r, extra = {}) => T.round({ name, ...H, F, s0, s1, r, tone: "mid", ...extra });
const frameOf = (o, a, u) => {
  const axis = G.unit3(a);
  const uu = u ? G.unit3(G.sub3(u, G.mul3(axis, G.dot3(u, axis)))) : G.frameAlong(o, axis).u;
  return { o, a: axis, u: uu, v: G.cross3(axis, uu) };
};

const sideScrews = [];
for (const [y, ny] of [[PALM.y, -1], [PALM.y + PALM.d, 1]]) for (const x of [-11, 3]) sideScrews.push({ at: [HUB_TOP + 5.2, x, y], normal: [0, ny, 0], size: 0.45, tone: "mid" });
for (const y of [-7, 7]) sideScrews.push({ at: [HUB_TOP + 5.2, PALM.x, y], normal: [-1, 0, 0], size: 0.45, tone: "mid" });
T.prism({ name: "hand.palm", ...H, plan: PALM, z: HUB_TOP, h: PALM_TOP - HUB_TOP, steps: 4, bevel: 0.9, tone: "hi", crease: "lo", material: "gold", details: { seams: [HUB_TOP + 2.6], dots: sideScrews, rings: sideScrews.map((d) => ({ at: d.at, normal: d.normal, r: 0.95, tone: "lo" })) } });
const coverScrews = [[-13.7, -11.4], [-13.7, 11.4], [9.3, -11.4], [9.3, 11.4]].map(([x, y]) => ({ at: [COVER_TOP, x, y], normal: [0, 0, 1], size: 0.48, tone: "mid" }));
T.prism({ name: "hand.cover", ...H, plan: COVER, z: PALM_TOP, h: COVER_TOP - PALM_TOP, steps: 3, bevel: 0.45, tone: "mid", material: "gold", details: { dots: coverScrews, rings: coverScrews.map((d) => ({ at: d.at, normal: [0, 0, 1], r: 1.1, tone: "lo" })) } });
const CONN = { x: -15.1, y: -10.4, w: 4.4, d: 20.8, r: 0.9 };
plan("hand.connector", CONN, COVER_TOP, 5.2, { bevel: 0.35, material: "gunmetal", details: { seams: [COVER_TOP + 1.2] } });
const CABLE_Z = COVER_TOP + 1.9;
const PORT_X = CONN.x + CONN.w;
const PORTS = { red: -8.6, green: -5.4, blue: 8.6 };
const CLAMP_X = -2.3;
const CLAMP_R = 1.45;
for (const [colour, y] of Object.entries(PORTS)) along(`hand.port.${colour}`, frameOf([PORT_X, y, CABLE_Z], [1, 0, 0], [0, 0, 1]), 0, 0.7, 1.15, { owner: `cable.${colour}`, material: "brass" });
const CLAMP_T = 1.1;
for (const colour of Object.keys(PORTS)) along(`hand.clamp.${colour}`, frameOf([CLAMP_X, PORTS[colour], CABLE_Z], [1, 0, 0], [0, 0, 1]), -CLAMP_T / 2, CLAMP_T / 2, CLAMP_R, { owner: `cable.${colour}`, material: "brass" });
plan("hand.clamp.left", { x: CLAMP_X - 1.3, y: -10.4, w: 2.6, d: 6.6, r: 0.6 }, COVER_TOP, CABLE_Z - CLAMP_R - COVER_TOP, { material: "gunmetal" });
plan("hand.clamp.right", { x: CLAMP_X - 1.3, y: 6.9, w: 2.6, d: 3.4, r: 0.6 }, COVER_TOP, CABLE_Z - CLAMP_R - COVER_TOP, { material: "gunmetal" });
const TERM = { x: 7.3, y: PORTS.green - 1.6, w: 2.6, d: 3.2, r: 0.5 };
plan("hand.terminal", TERM, COVER_TOP, CABLE_Z + 1.8 - COVER_TOP, { bevel: 0.3, material: "gunmetal" });

const PIST_Y = 0;
const BODY_R = 2.4;
const SADDLE_H = 0.9;
const PIST_Z = COVER_TOP + SADDLE_H + BODY_R;
const PIST_F = frameOf([0, PIST_Y, PIST_Z], [1, 0, 0], [0, 0, 1]);
const BODY = [-6.1, 2.9];
for (const [index, x] of [-5.1, 0.1].entries()) plan(`hand.saddle.${index}`, { x, y: PIST_Y - 1.9, w: 2.4, d: 3.8, r: 0.5 }, COVER_TOP, SADDLE_H, { material: "gunmetal" });
along("hand.piston.body", PIST_F, BODY[0], BODY[1], BODY_R, { tone: "hi", crease: "lo", material: "gunmetal", details: { seams: [BODY[0] + 1.6, BODY[1] - 1.6] } });
const GLAND = [BODY[1], BODY[1] + 1.4];
const glandRadius = (sv) => 2.3 + 0.55 * Math.sqrt(Math.max(0, 1 - ((sv - GLAND[0]) / (GLAND[1] - GLAND[0])) ** 2));
const glandSlope = (sv) => {
  const x = Math.min(0.999, (sv - GLAND[0]) / (GLAND[1] - GLAND[0]));
  return (-0.55 * x) / ((GLAND[1] - GLAND[0]) * Math.sqrt(1 - x * x));
};
T.lathe({ name: "hand.piston.gland", ...H, F: PIST_F, profile: [[GLAND[0], glandRadius(GLAND[0])], [GLAND[1], glandRadius(GLAND[1])]], radius: glandRadius, slope: glandSlope, tone: "mid", material: "brass", details: { bolts: [{ s: GLAND[1], r: 1.75, count: 6, phase: 0.3, size: 0.34, tone: "mid" }] } });
const ROD_END = 8.9;
along("hand.piston.rod", PIST_F, GLAND[1], ROD_END, 0.95, { tone: "hi", material: "chrome" });
plan("hand.clevis", { x: ROD_END, y: PIST_Y - 1.9, w: 2.4, d: 3.8, r: 0.5 }, COVER_TOP, PIST_Z + 2.4 - COVER_TOP, { bevel: 0.3, material: "steel", details: { dots: [-1, 1].map((side) => ({ at: [PIST_Z, ROD_END + 1.2, PIST_Y + side * 1.9], normal: [0, side, 0], size: 0.42 })) } });
const BALL_R = 2.2;
const BALL = [BODY[0] - BALL_R, PIST_Y, PIST_Z];
T.ball({ name: "hand.ball", ...H, c: BALL, r: BALL_R, tone: "hi", material: "chrome" });
along("hand.ball.post", VERT(BALL[0], BALL[1]), COVER_TOP, BALL[2] - BALL_R, 1.3, { material: "steel" });

const FINGERS = [
  { id: 1, y: -9.2, psi: -13, port: true, cable: "red" },
  { id: 2, y: 0, psi: 0, guide: true, flex: true },
  { id: 3, y: 9.2, psi: 13, port: true, cable: "blue" },
];
const D2R = Math.PI / 180;
const FZ = HUB_TOP + 4;
const RL = 2.35;
const LENGTHS = [7.4, 5.8, 3.6];
const GAP = 0.6;
const DISC_T = 1.2;
const PITCH = 8 * D2R;
const JUNCTION_H = 6;
export const TIPS = [];
export const LINKS = [];
export const LED = [];
const FINGER_PORTS = {};
for (const finger of FINGERS) {
  const psi = finger.psi * D2R;
  const d1 = [Math.cos(psi), Math.sin(psi), 0];
  const w = [-Math.sin(psi), Math.cos(psi), 0];
  const pitch = (a) => [Math.cos(a) * Math.cos(psi), Math.cos(a) * Math.sin(psi), -Math.sin(a)];
  const B = [PALM.x + PALM.w, finger.y, FZ];
  const R0 = 3.7;
  const e0 = R0 + Math.abs(Math.tan(psi)) * (RL + DISC_T);
  const C1 = G.add3(B, G.mul3(d1, e0));
  const E1 = G.add3(C1, G.mul3(d1, LENGTHS[0]));
  const d2 = pitch(PITCH);
  const C2 = G.add3(E1, G.mul3(G.unit3(G.add3(d1, d2)), 2 * RL + GAP));
  const J1 = G.mul3(G.add3(E1, C2), 0.5);
  const E2 = G.add3(C2, G.mul3(d2, LENGTHS[1]));
  const tipOf = (a3) => {
    const d3 = pitch(a3);
    const C3 = G.add3(E2, G.mul3(G.unit3(G.add3(d2, d3)), 2 * RL + GAP));
    return { d3, C3, E3: G.add3(C3, G.mul3(d3, LENGTHS[2])), J2: G.mul3(G.add3(E2, C3), 0.5) };
  };
  let lo = 0;
  let hi = 70 * D2R;
  for (let it = 0; it < 60; it++) {
    const mid = (lo + hi) / 2;
    if (tipOf(mid).E3[2] - RL > FACE_Z) lo = mid;
    else hi = mid;
  }
  const { C3, E3, J2 } = tipOf(hi);
  TIPS.push(E3);
  const tag = `hand.f${finger.id}`;
  const g1 = finger.flex ? T.group(`f${finger.id}.mcp`, { parent: dial, hinge: { point: C1, axis: w, range: [-22, 0] } }) : dial;
  const g2 = finger.flex ? T.group(`f${finger.id}.pip`, { parent: g1, hinge: { point: J1, axis: w, range: [-14, 0] } }) : dial;
  const g3 = finger.flex ? T.group(`f${finger.id}.dip`, { parent: g2, hinge: { point: J2, axis: w, range: [-9, 0] } }) : dial;
  if (finger.flex) LINKS.push({ tip: E3, dip: J2, groups: [g1.name, g2.name, g3.name], d3: G.unit3(G.sub3(E3, C3)), w });
  const link = (name, C, E, seams, group) => T.round({ name: `${tag}.${name}`, group, layer: hand, F: frameOf(C, G.sub3(E, C), [0, 0, 1]), s0: 0, s1: G.len3(G.sub3(E, C)), r: RL, ends: ["dome", "dome"], tone: "hi", crease: "lo", material: "gold", details: { seams } });
  link("p1", C1, E1, [1.2, LENGTHS[0] - 1.2], g1);
  link("p2", C2, E2, [1.0, LENGTHS[1] - 1.0], g2);
  const tipLink = link("p3", C3, E3, [0.9], g3);
  if (finger.flex) {
    const d3 = G.unit3(G.sub3(E3, C3));
    const led = G.add3(E3, G.mul3(d3, RL));
    LED.push({ at: led, normal: d3, part: tipLink.name, group: g3.name });
    T.billboard({ part: tipLink, at: led, normal: d3, fade: [0.02, 0.3], svg: `<g class="td-led"><circle r="1.15" class="td-led-halo"/><circle r="0.62" class="td-led-body"/><circle r="0.26" class="td-led-core"/></g>` });
  }
  const discs = (name, J, rDisc, group) => {
    for (const side of [-1, 1]) {
      const centre = G.add3(J, G.mul3(w, side * (RL + DISC_T / 2)));
      const F = frameOf(centre, G.mul3(w, side), [0, 0, 1]);
      T.round({ name: `${tag}.${name}${side > 0 ? "+" : "-"}`, group, layer: hand, F, s0: -DISC_T / 2, s1: DISC_T / 2, r: rDisc, tone: "mid", material: "chrome", details: { dots: [{ at: [DISC_T / 2, 0, 0], normal: G.mul3(w, side), size: 0.42 }], rings: [{ at: [DISC_T / 2, 0, 0], normal: G.mul3(w, side), r: 0.85, tone: "lo" }] } });
    }
  };
  discs("k0", C1, R0, dial);
  discs("k1", J1, 3.5, g1);
  discs("k2", J2, 3.3, g2);
  if (finger.port) {
    const M = G.mul3(G.add3(C1, E1), 0.5);
    void M;
    const ring = [[-2.1, -1.7], [2.1, -1.7], [2.1, 1.7], [-2.1, 1.7]].map(([a, b]) => [M[0] + d1[0] * a + w[0] * b, M[1] + d1[1] * a + w[1] * b]);
    const z0 = M[2] + RL;
    T.prism({ name: `${tag}.junction`, ...H, F: { o: [0, 0, 0], a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, polygon: ring, s0: z0, s1: z0 + JUNCTION_H, tone: "mid", bevel: 0.3, material: "gunmetal", details: { seams: [z0 + 1] } });
    const back = [M[0] - d1[0] * 2.1, M[1] - d1[1] * 2.1, z0 + JUNCTION_H * 0.62];
    along(`${tag}.port`, frameOf(back, G.mul3(d1, -1), [0, 0, 1]), 0, 0.6, 0.95, { owner: `cable.${finger.cable}`, material: "brass" });
    FINGER_PORTS[finger.id] = { face: back, d1 };
  }
  if (finger.guide) {
    const n = G.unit3(G.cross3(d2, w));
    const up = n[2] > 0 ? n : G.mul3(n, -1);
    T.prism({ name: `${tag}.guide`, group: g2, layer: hand, F: { o: C2, a: d2, u: w, v: up }, polygon: [[-1.5, RL], [1.5, RL], [1.15, RL + 0.9], [-1.15, RL + 0.9]], s0: 1.1, s1: LENGTHS[1] - 1.1, tone: "mid", bevel: 0.25, material: "gunmetal" });
  }
}

const CABLE_R = 0.7;
const BEND = 8 * CABLE_R;
const portStart = (colour) => [PORT_X, PORTS[colour], CABLE_Z];
const cable = (colour, waypoints, ends = [0.7, 0]) => {
  const points = G.fillet(waypoints, BEND, 12);
  const at = (x) => {
    let walked = 0;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const length = G.len3(G.sub3(b, a));
      if ((a[0] - x) * (b[0] - x) <= 0 && Math.abs(b[0] - a[0]) > 1e-9) return walked + (length * (x - a[0])) / (b[0] - a[0]);
      walked += length;
    }
    return null;
  };
  const hit = at(CLAMP_X);
  const total = G.pathLength(points);
  const gaps = [[0, ends[0]], ...(hit === null ? [] : [[hit - CLAMP_T / 2, hit + CLAMP_T / 2]]), ...(ends[1] ? [[total - ends[1], total]] : [])];
  T.tube({ name: `cable.${colour}`, ...H, route: points, r: CABLE_R, chunk: 6, gaps, hue: colour, tone: "hi", material: "rubber" });
};
const approach = (port, length, rise) => G.add3(G.add3(port.face, G.mul3(port.d1, -length)), [0, 0, rise]);
cable("red", [portStart("red"), [-0.4, PORTS.red, CABLE_Z], approach(FINGER_PORTS[1], 7.6, 0.3), FINGER_PORTS[1].face], [0.7, 0.6]);
cable("green", [portStart("green"), [TERM.x, PORTS.green, CABLE_Z]]);
cable("blue", [portStart("blue"), [-0.4, PORTS.blue, CABLE_Z], approach(FINGER_PORTS[3], 7.6, 0.3), FINGER_PORTS[3].face], [0.7, 0.6]);
const HOSE_R = 0.9;
const HOSE_Y = 4.6;
const HOSE_Z = COVER_TOP + 3.3;
const VALVE = { x: 3.4, y: HOSE_Y - 1.8, w: 3.4, d: 3.6, r: 0.6 };
plan("hand.valve", VALVE, COVER_TOP, HOSE_Z + 1.9 - COVER_TOP, { bevel: 0.3, material: "gunmetal", details: { seams: [COVER_TOP + 1.2], dots: [[VALVE.x + 0.8, VALVE.y + 0.8], [VALVE.x + VALVE.w - 0.8, VALVE.y + VALVE.d - 0.8]].map(([x, y]) => ({ at: [HOSE_Z + 1.9, x, y], normal: [0, 0, 1], size: 0.4 })) } });
const FERRULE = 1.3;
const hoseFrom = [PORT_X, HOSE_Y, HOSE_Z];
const hoseTo = [VALVE.x, HOSE_Y, HOSE_Z];
along("hand.hose.ferrule.0", frameOf(hoseFrom, [1, 0, 0], [0, 0, 1]), 0, FERRULE, 1.25, { owner: "hand.hose", material: "brass", details: { seams: [0.45] } });
along("hand.hose.ferrule.1", frameOf(hoseTo, [-1, 0, 0], [0, 0, 1]), 0, FERRULE, 1.25, { owner: "hand.hose", material: "brass", details: { seams: [0.45] } });
const hoseLength = G.len3(G.sub3(hoseTo, hoseFrom));
T.tube({ name: "hand.hose", ...H, route: [hoseFrom, hoseTo], r: HOSE_R, chunk: 6, gaps: [[0, FERRULE], [hoseLength - FERRULE, hoseLength]], rings: { pitch: 1.5, twist: 1.6, cross: true, fade: [0.1, 0.55], tone: "lo" }, tone: "hi", material: "steel" });

const KNUCKLE_R = 3.2;
const KNUCKLE_D = 2.6;
const KNUCKLE = [-4, PALM.y - KNUCKLE_D, FZ];
T.ball({ name: "hand.thumb.knuckle", ...H, c: KNUCKLE, r: KNUCKLE_R, flats: [{ n: [0, 1, 0], d: KNUCKLE_D }, { n: [0, -1, 0], d: KNUCKLE_D }], tone: "hi", material: "chrome" });
const THUMB_F = frameOf([KNUCKLE[0], KNUCKLE[1] - KNUCKLE_D, KNUCKLE[2]], [0, -1, 0], [0, 0, 1]);
T.round({ name: "hand.thumb.cone", ...H, F: THUMB_F, s0: 0, s1: 3, r: [1.8, 1.25], tone: "mid", material: "steel" });
const THUMB_R = 1.9;
T.round({ name: "hand.thumb.link", ...H, F: frameOf(G.pointOf(THUMB_F, 3 + THUMB_R, 0, 0), [0, -1, 0], [0, 0, 1]), s0: 0, s1: 6.5, r: THUMB_R, ends: ["dome", "dome"], tone: "hi", crease: "lo", material: "gold", details: { seams: [1.2, 5.3] } });

const POD = [-7, 11.4];
const POD_Z = COVER_TOP + 0.3;
T.round({ name: "hand.pod.socket", ...H, F: VERT(POD[0], POD[1]), s0: COVER_TOP, s1: POD_Z, r: 1.7, tone: "mid", material: "gunmetal" });
const podGroup = T.group("pod", { parent: dial, free: { origin: [POD[0], POD[1], POD_Z] } });
const hex = Array.from({ length: 6 }, (_, j) => [1.35 * Math.cos(((2 * j + 1) * Math.PI) / 6), 1.35 * Math.sin(((2 * j + 1) * Math.PI) / 6)]);
T.prism({ name: "hand.pod.nut", group: podGroup, layer: hand, F: { o: [POD[0], POD[1], 0], a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, polygon: hex, s0: POD_Z, s1: POD_Z + 1.4, tone: "hi", crease: "lo", bevel: 0.2, material: "brass" });
T.round({ name: "hand.pod.cap", group: podGroup, layer: hand, F: VERT(POD[0], POD[1]), s0: POD_Z + 1.4, s1: POD_Z + 2.0, r: 0.9, tone: "mid", material: "chrome", details: { bolts: [{ s: POD_Z + 2.0, r: 0, count: 1, size: 0.4 }] } });
export const POD_AT = [POD[0], POD[1], POD_Z];

base();
backPosts();
midStatic();
const verify = argv.includes("--verify");
const out = T.build({ statics: R.items, poses, verify });
A.settle(R, P);
const layerOf = (name) => R.items.filter((item) => item.layer === name).sort((a, b) => a.key - b.key).map((item) => item.svg);
const BACK = [`<path class="iso-halo" d="${k.haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P)}"/>`, ...layerOf("back")];
const MID = layerOf("mid");
const FRONT = layerOf("front");
if (argv.includes("--audit")) {
  A.auditOrExit(R, P);
  TA.orbitOrExit(T, R, P, {
    sweep: { at: (x) => follow({ dial: x }), from: 0, to: 1440, frame: 0.3 },
    clips: [
      { name: "tap", at: (t) => follow({ dial: 40 + 12 * t, lift: tapAt(t) }), from: 0, to: 4, frame: 1 / 60 },
      { name: "break", at: (t) => follow({ dial: 100 + 12 * t, lift: 0.3, pod: breakAt(t) }), from: 0, to: BREAK_END, frame: 1 / 60 },
    ],
    crowd: [["cable.red", "hand.f1.p2"], ["cable.red", "hand.f2.p1"], ["cable.red", "hand.f2.p2"], ["cable.red", "hand.thumb.link"], ["cable.blue", "hand.f2.p1"], ["cable.blue", "hand.f3.p2"]], quick: argv.includes("--quick"), only: argv.find((a) => a.startsWith("--only="))?.slice(7).split(",") ?? null, log: argv.includes("--verbose") ? (text) => console.log(`  … ${text}`) : null });
}

const LABEL = "A combination dial on a raised door plate. A small robot hand lies on the dial's hub and turns with it: a palm with a cover plate, a connector block, a piston on two saddles with a ball joint, three jointed fingers whose tips rest on the dial face, and a thumb on a ball knuckle.";
const backSvg = k.figureSvg({ width: WIDTH, height: HEIGHT, label: LABEL, body: BACK });
const staticSvg = (list) => `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg iso-layer" viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true">${list.join("")}</svg>`;
const frontSvg = staticSvg(FRONT);
const canvas = (name) => `<canvas class="iso-layer td-gl" data-canvas="${name}" aria-hidden="true"></canvas>`;
const stage = `<div class="iso-stage iso-turn td-stage" tabindex="0" role="slider" aria-label="Combination dial: drag around the dial or use the arrow keys to turn it, press B to break the pod off" aria-valuemin="0" aria-valuemax="99" aria-valuenow="0" aria-valuetext="dial at 0">${backSvg}${out.layerSvg("lock", { width: WIDTH, height: HEIGHT })}${staticSvg(MID)}${out.layerSvg("dial", { width: WIDTH, height: HEIGHT })}${canvas("back")}${out.layerSvg("hand", { width: WIDTH, height: HEIGHT })}${canvas("front")}${frontSvg}</div>`;

const DATA = { turn: out.data, index: INDEX_AT, pod: POD_AT, breakEnd: BREAK_END, links: LINKS, gl: { W: WIDTH, H: HEIGHT, camera: glCamera(P), led: LED[0], faceZ: FACE_Z, faceR: FACE_R, hubR: HUB_R, socket: [POD_AT[0], POD_AT[1], POD_AT[2]] } };
const FOLLOW = `const follow = ${follow.toString()};\nconst tapAt = ${tapAt.toString()};\nconst breakAt = ${breakAt.toString()};`;
const CSS = out.css + "\n" + readFileSync(join(HERE, "dial.css"), "utf8");
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", JSON.stringify(DATA)).replace("const follow = null;", FOLLOW);
const body = k.plateHtml({
  fig: "Fig 3D",
  title: "Turning dial",
  hint: "Drag the dial · arrow keys · B breaks the pod",
  readout: "dial 0 · 0.0°",
  keys: [
    { mark: "raised", label: "The dial and the hand on it: one rigid group" },
    { mark: "lit", label: "The index" },
  ],
  caption: "The optional 3D mode: every part on the dial is re-projected and re-shaded each frame by the kit's own rules, and painted in an order solved from separating planes.",
  body: `<style>${CSS}</style>${stage}`,
});
const page = k.pageHtml({ title: "Turning dial", theme, body, script: turnScript() + glScript() + (verify ? `window.__isoVerify = ${JSON.stringify(out.verify)};\n` : "") + LIVE, width: 680 });
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const name = `turning-dial${verify ? "-verify" : ""}${theme === "light" ? "-light" : ""}.html`;
  writeFileSync(join(HERE, name), page);
  console.log(`wrote ${name} · ${(page.length / 1024).toFixed(0)} KB · ${out.report.parts} parts · ${out.report.layers.map((l) => `${l.name}: ${l.planar} planes, ${l.dynamic} dynamic`).join(" · ")} · build ${out.report.seconds.toFixed(1)} s`);
}

export { out };
```

### examples/turning-dial/dial.css

```css
.td-stage{touch-action:pan-y;cursor:grab;outline:none;border-radius:8px}
.td-stage:focus-visible{outline:1px solid var(--anatomy-muted);outline-offset:6px}
.td-stage[data-drag]{cursor:grabbing}
.td-gl{display:block}
.td-led{--td-led:#2fb36f;--td-led-pale:#e9fff2}
.iso[data-theme="dark"] .td-led{--td-led:#5cf0a0;--td-led-pale:#f2fff7}
.td-led-halo{fill:var(--td-led);opacity:.18}
.td-led-body{fill:var(--td-led)}
.td-led-core{fill:var(--td-led-pale)}
.td-stage[data-gl] .td-led{opacity:var(--td-fallback,0)}
```

### examples/turning-dial/live.js

```js
const DATA = __DATA__;
const follow = null;
const stage = document.querySelector(".td-stage");
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const INDEX = (DATA.index * 180) / Math.PI;
let angle = 0;
let target = 0;
let frame = 0;
let last = 0;
let visible = false;
let touring = !still.matches;
let idle = 0;
let drawn = null;
let clock = 0;
let lift = 0;
let broken = 0;
let breaking = null;
let podHook;
const SPEED = 18;
const readingOf = (turn) => ((((INDEX + 90 - turn) / 3.6) % 100) + 100) % 100;
const describe = () => {
  const reading = Math.round(readingOf(target)) % 100;
  stage.setAttribute("aria-valuenow", String(reading));
  stage.setAttribute("aria-valuetext", `dial at ${reading}${broken ? ", the pod has broken off" : ""}`);
};
const hold = () => {
  touring = false;
  clearTimeout(idle);
  idle = setTimeout(() => {
    touring = !still.matches;
    run();
  }, 3600);
};
let own = false;
const show = (value) => {
  const text = `dial ${Math.round(readingOf(value)) % 100} · ${(((value % 360) + 360) % 360).toFixed(1)}°${broken ? " · pod off" : ""}`;
  if (readout.textContent !== text) readout.textContent = text;
};
const podAt = () => {
  if (!breaking && podHook !== undefined) return podHook;
  if (!breaking) return broken ? breakAt(DATA.breakEnd) : null;
  const t = Math.min(DATA.breakEnd, breaking.time);
  return breakAt(breaking.reverse ? DATA.breakEnd - t : t);
};
let paint = () => {};
const controller = TURN.mount(stage, DATA.turn, {
  follow,
  onHold: () => {
    touring = false;
    clearTimeout(idle);
  },
  onFrame: (turned) => {
    const value = turned.values.dial;
    if (!own) {
      angle = target = drawn = value;
      lift = turned.values.lift ?? lift;
      if ("pod" in turned.values) podHook = turned.values.pod;
      describe();
    }
    show(value);
    paint();
  },
});
const GLD = DATA.gl;
const LIGHT = (stage.closest("[data-theme]")?.getAttribute("data-theme") ?? "dark") !== "dark" ? 1 : 0;
const INK = `
uniform float uLight;
vec4 over(vec4 top,vec4 under){return top+under*(1.-top.a);}
vec4 inkFor(vec3 seen,float cover){vec3 absorbed=1.-seen;float a=max(max(absorbed.r,max(absorbed.g,absorbed.b)),cover);return vec4(vec3(a)-absorbed,a);}
vec4 finish(vec4 ink,vec2 frag){ink.rgb=min(ink.rgb,vec3(ink.a));float n=(hash12(frag)-.5)/255.*smoothstep(0.,1.5/255.,ink.a);return clamp(ink+vec4(n),0.,1.);}
`;
const BACK = `${glslPose("Dial")}${INK}
uniform vec3 uLed;
uniform vec3 uLedDir;
uniform float uOn;
const float FACE_Z=${GLD.faceZ.toFixed(3)};
const float FACE_R=${GLD.faceR.toFixed(3)};
const float HUB_R=${GLD.hubR.toFixed(3)};
void main(){
  vec2 vb=viewOf(gl_FragCoord.xy);
  vec3 p=onFloor(vb,FACE_Z);
  vec3 q=toDial(p);
  float r=length(q.xy);
  float face=(1.-smoothstep(FACE_R-3.,FACE_R-1.,r))*smoothstep(HUB_R+.2,HUB_R+1.6,r);
  vec3 v=p-uLed;
  float d2=dot(v,v);
  float d=sqrt(d2);
  float lens=.3+.7*pow(max(0.,dot(v/d,uLedDir)),1.5);
  float lambert=max(0.,(uLed.z-FACE_Z+.6)/d);
  float grain=.84+.16*noise2(vec2(atan(q.y,q.x)*180.,r*.6));
  float e=420.*lens*lambert/(d2+10.)*grain*face;
  float lit=1.-exp(-e);
  vec3 tint=vec3(.40,.84,.60);
  vec4 light=inkFor(mix(vec3(1.),tint,.7*lit),0.);
  vec3 glow=vec3(.25,1.,.58)*lit*.55;
  vec4 dark=vec4(glow,max(glow.r,max(glow.g,glow.b)));
  gl_FragColor=finish(mix(dark,light,uLight)*uOn,gl_FragCoord.xy);
}`;
const FRONT = `${GLSL_TURN}${INK}
uniform vec2 uLedVb;
uniform float uLedR;
uniform float uLedFace;
uniform float uOn;
uniform vec4 uSpark[24];
uniform float uSparkHeat[24];
vec4 sparkInk(float heat,float along,float young){
  vec3 tail=mix(vec3(.78,.2,.04),vec3(1.,.55,.08),smoothstep(.35,.8,heat));
  vec3 head=mix(tail,vec3(1.,.74,.2),smoothstep(.55,.9,heat)*smoothstep(.5,1.,along));
  vec3 seen=mix(head,vec3(1.,.95,.82),young*smoothstep(.8,1.,along));
  float a=.88*smoothstep(0.,.3,along)*smoothstep(.12,.45,heat);
  vec4 light=vec4(seen*a,a);
  vec3 hot=mix(vec3(1.,.35,.05),vec3(1.,.9,.6),young*along)*(.4+.6*heat);
  vec4 dark=vec4(hot*a,a);
  return mix(dark,light,uLight);
}
void main(){
  vec2 vb=viewOf(gl_FragCoord.xy);
  float px=uView.x/uCanvas.x;
  float soft=.7*px;
  float d=length(vb-uLedVb);
  float body=1.-smoothstep(uLedR-.6*px,uLedR+.6*px,d);
  float core=1.-smoothstep(uLedR*.32,uLedR*.55+.5*px,d);
  float rim=smoothstep(uLedR*.55,uLedR,d);
  vec3 seen=mix(mix(vec3(.18,.70,.43),vec3(.11,.52,.31),rim),vec3(.90,1.,.94),core);
  vec4 lightLed=inkFor(seen,.92)*body;
  vec3 hot=mix(vec3(.2,1.,.55),vec3(.92,1.,.95),core)*body;
  vec4 darkLed=vec4(hot,body);
  vec4 led=mix(darkLed,lightLed,uLight)*smoothstep(.02,.3,uLedFace)*uOn;
  vec4 sparks=vec4(0.);
  float w=max(.35+.6*px,1.25*px);
  for(int i=0;i<24;i++){
    float heat=uSparkHeat[i];
    if(heat<=0.)continue;
    vec4 s=uSpark[i];
    vec2 a=s.zw;
    vec2 b=s.xy;
    vec2 ab=b-a;
    float l2=max(dot(ab,ab),1e-6);
    float t=clamp(dot(vb-a,ab)/l2,0.,1.);
    float dist=length(vb-a-ab*t);
    float cover=1.-smoothstep(w*.5-.5*px,w*.5+.5*px,dist);
    if(cover<=0.)continue;
    sparks=over(sparkInk(heat,t,step(.65,heat))*cover,sparks);
  }
  vec4 ink=over(sparks,led)*(1.-coverOf(vb,soft));
  gl_FragColor=finish(ink,gl_FragCoord.xy);
}`;
const canvasOf = (name) => stage.querySelector(`[data-canvas="${name}"]`);
const view = [GLD.W, GLD.H];
const backLayer = glLayer({ canvas: canvasOf("back"), fragment: BACK, view, camera: GLD.camera, uniforms: ["uLed", "uLedDir", "uOn", "uDialX", "uDialY", "uDialZ", "uDialT"], fixed: { uLight: LIGHT } });
const frontLayer = backLayer ? glLayer({ canvas: canvasOf("front"), fragment: FRONT, view, camera: GLD.camera, uniforms: ["uLedVb", "uLedR", "uLedFace", "uOn", "uSpark", "uSparkHeat", "uCoverEdge", "uCoverCount"], fixed: { uLight: LIGHT } }) : null;
const roomy = frontLayer ? frontLayer.gl.getParameter(frontLayer.gl.MAX_FRAGMENT_UNIFORM_VECTORS) >= 128 : false;
if (backLayer && frontLayer && roomy) stage.setAttribute("data-gl", "");
const SPARKS = 24;
const sparkData = new Float32Array(SPARKS * 4);
const sparkHeat = new Float32Array(SPARKS);
const sparks = [];
let first = { x: 0, v: 0 };
let glClock = 0;
let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ignite = () => {
  const at = controller.anchor("dial", GLD.socket).world;
  const spin = ((angle - (drawn ?? angle)) * Math.PI) / 180;
  void spin;
  for (let i = 0; i < SPARKS; i++) {
    const a = random() * Math.PI * 2;
    const tilt = 0.35 + random() * 0.9;
    const speed = 16 + random() * 22;
    sparks[i] = { p: at.slice(), v: [Math.cos(a) * Math.sin(tilt) * speed, Math.sin(a) * Math.sin(tilt) * speed, Math.cos(tilt) * speed], age: -random() * 0.08, life: 0.3 + random() * 0.45 };
  }
};
const stepSparks = (dt) => {
  let live = false;
  for (let i = 0; i < SPARKS; i++) {
    const s = sparks[i];
    sparkHeat[i] = 0;
    if (!s) continue;
    s.age += dt;
    if (s.age < 0) {
      live = true;
      continue;
    }
    if (s.age > s.life) {
      sparks[i] = null;
      continue;
    }
    s.v[2] -= 98 * dt;
    for (let c = 0; c < 3; c++) s.p[c] += s.v[c] * dt;
    if (s.p[2] < GLD.faceZ) {
      sparks[i] = null;
      continue;
    }
    live = true;
  }
  return live;
};
const writeSparks = () => {
  const w = controller.cams().world;
  const project = (p) => [w.ox + w.m[0] * p[0] + w.m[1] * p[1] + w.m[2] * p[2], w.oy + w.m[3] * p[0] + w.m[4] * p[1] + w.m[5] * p[2]];
  for (let i = 0; i < SPARKS; i++) {
    const s = sparks[i];
    if (!s || s.age < 0) {
      sparkHeat[i] = 0;
      continue;
    }
    const head = project(s.p);
    const tail = project([s.p[0] - s.v[0] * 0.05, s.p[1] - s.v[1] * 0.05, s.p[2] - s.v[2] * 0.05]);
    sparkData.set([head[0], head[1], tail[0], tail[1]], 4 * i);
    sparkHeat[i] = 1 - s.age / s.life;
  }
};
paint = () => {
  if (!stage.hasAttribute("data-gl")) return;
  const led = controller.anchor(GLD.led.group, GLD.led.at, GLD.led.normal);
  const world = controller.cams().world;
  const facing = led.direction[0] * world.V[0] + led.direction[1] * world.V[1] + led.direction[2] * world.V[2];
  const on = first.x;
  backLayer.draw({ uLed: led.world, uLedDir: led.direction, uOn: on, ...TURN.poseUniforms(controller, "dial", "uDial") }, glClock);
  writeSparks();
  const live = sparks.some(Boolean);
  const cover = TURN.cover(controller, live ? [[GLD.led.part], ["hand.pod.socket"]] : [GLD.led.part]);
  frontLayer.draw({ uLedVb: led.screen, uLedR: 0.52 * world.k, uLedFace: facing, uOn: on, uSpark: sparkData, uSparkHeat: sparkHeat, uCoverEdge: cover.uCoverEdge, uCoverCount: cover.uCoverCount }, glClock);
  const u = on;
  const alpha = 0.92;
  stage.style.setProperty("--td-fallback", String(Math.max(0, (1 - u) / (1 - u * alpha + 1e-6))));
};
const draw = () => {
  own = true;
  controller.set({ dial: angle, lift, pod: podAt() });
  own = false;
  drawn = angle;
};
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  const calm = still.matches;
  if (calm) {
    touring = false;
    clearTimeout(idle);
  }
  if (touring) {
    target += SPEED * dt;
    clock += dt;
  }
  angle = calm ? target : angle + (target - angle) * (1 - Math.exp(-dt / 0.12));
  if (Math.abs(target - angle) < 1e-3) angle = target;
  const nextLift = calm ? 0 : touring ? lift + (tapAt(clock) - lift) * (1 - Math.exp(-dt / 0.15)) : lift;
  let moved = Math.abs(nextLift - lift) > 1e-5;
  lift = nextLift;
  glClock += dt;
  const before = first.x;
  const lighting = stage.hasAttribute("data-gl") && settle(first, 1, dt, 0.35, calm);
  if (first.x !== before) moved = true;
  const sparking = stage.hasAttribute("data-gl") && stepSparks(calm ? 1 : dt);
  if (lighting || sparking) moved = true;
  if (breaking) {
    if (!breaking.reverse && breaking.time === 0 && !calm) ignite();
    breaking.time += calm ? DATA.breakEnd : dt;
    moved = true;
    if (breaking.time >= DATA.breakEnd) {
      broken = breaking.reverse ? 0 : 1;
      breaking = null;
      describe();
    }
  }
  if (moved || drawn === null || Math.abs(angle - drawn) > 1e-4) draw();
  const settled = !touring && angle === target && !breaking && !lighting && !sparking;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => {
  if (!frame && visible) {
    last = 0;
    frame = requestAnimationFrame(tick);
  }
};
new IntersectionObserver(
  (entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) run();
    else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  },
  { rootMargin: "120px 0px" },
).observe(stage);
let drag = null;
stage.addEventListener("pointerdown", (event) => {
  hold();
  drag = { from: controller.angleAt(event.clientX, event.clientY, 17.2, "dial"), base: target, id: event.pointerId, captured: false };
});
stage.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  hold();
  const now = controller.angleAt(event.clientX, event.clientY, 17.2, "dial");
  const delta = now - drag.from;
  if (!drag.captured && Math.abs(delta) > 1.5) {
    drag.captured = true;
    stage.setPointerCapture(event.pointerId);
    stage.setAttribute("data-drag", "");
  }
  if (!drag.captured) return;
  target = drag.base + delta;
  describe();
  run();
});
const release = (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  drag = null;
  stage.removeAttribute("data-drag");
  try {
    stage.releasePointerCapture(event.pointerId);
  } catch {}
};
stage.addEventListener("pointerup", release);
stage.addEventListener("pointercancel", release);
stage.addEventListener("keydown", (event) => {
  if (event.key === "b" || event.key === "B") {
    event.preventDefault();
    podHook = undefined;
    if (breaking) breaking = { reverse: !breaking.reverse, time: DATA.breakEnd - breaking.time };
    else breaking = { reverse: Boolean(broken), time: 0 };
    run();
    return;
  }
  const step = event.shiftKey ? 36 : 3.6;
  let next = null;
  if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.round(target / 3.6) * 3.6 - step;
  if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.round(target / 3.6) * 3.6 + step;
  if (event.key === "Home") next = INDEX + 90 - 360 * Math.round((INDEX + 90 - target) / 360);
  if (next === null) return;
  event.preventDefault();
  hold();
  target = next;
  describe();
  run();
});
if (still.matches) touring = false;
draw();
describe();
```

### examples/turning-dial/stress.mjs

```js
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../kit/iso-kit.mjs";
import * as G from "../../kit/lathe.mjs";
import * as A from "../../kit/audit.mjs";
import { tubePieces, tubeSvg } from "../../kit/tube.mjs";
import { turning } from "../../kit/turn-build.mjs";
import * as TA from "../../kit/turn-audit.mjs";
import { turnScript } from "../../scripts/inline-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const theme = argv.includes("--light") ? "light" : "dark";
const WIDTH = 760;
const HEIGHT = 560;
const BENCH = { x: -120, y: -105, w: 240, d: 210, r: 6 };
const BENCH_TOP = -20;

export const P = k.fitProjection([...k.boxCorners(BENCH, BENCH_TOP - 6, BENCH_TOP), [0, 0, 30]], WIDTH, HEIGHT, { pad: 20, azimuth: 40, elevation: 31 });
export const R = A.recorder(P);
const put = (item) => R.put({ ...item, shapes: item.shapes.map((shape, index) => R.solid(Object.assign(shape, { name: shape.name ?? (index ? `${item.name}#${index + 1}` : item.name) }))) });
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const VERT = (x, y) => ({ o: [x, y, 0], a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] });
const mat = (name, svg) => `<g data-mat="${name}">${svg}</g>`;

function workshop() {
  put({ name: "stand.bench", layer: "back", at: [0, 0, BENCH_TOP - 6], bias: 8, svg: S(k.slabOf(BENCH, BENCH_TOP - 6, 6, P, 8, 1.2), { tone: "lo", inner: L(k.sideSeam(BENCH, BENCH_TOP - 2.4, P, 8), { tone: "faint" }) }), shapes: [A.slab(BENCH, BENCH_TOP - 6, 6, { ground: true })] });
  put({ name: "stand.base.flange", layer: "back", at: [0, 0, BENCH_TOP], svg: mat("gunmetal", S(k.cylinder(0, 0, 48, BENCH_TOP, 2, P, 96), { tone: "mid" })), shapes: [A.cylinder(0, 0, 48, BENCH_TOP, 2)] });
  put({ name: "stand.base", layer: "back", at: [0, 0, BENCH_TOP + 2], svg: mat("gunmetal", S(k.cylinder(0, 0, 44, BENCH_TOP + 2, 14, P, 96), { tone: "mid", inner: L(G.arcOf(VERT(0, 0), BENCH_TOP + 9, 44, P, { least: 0 }), { tone: "faint" }) })), shapes: [A.cylinder(0, 0, 44, BENCH_TOP + 2, 14)] });
  const unit = { x: -104, y: -62, w: 34, d: 26, r: 2 };
  const vents = Array.from({ length: 9 }, (_, i) => k.pathOf([k.iso([unit.x + 4 + i * 3.2, unit.y, BENCH_TOP + 5], P), k.iso([unit.x + 4 + i * 3.2, unit.y, BENCH_TOP + 15], P)])).join("");
  put({ name: "stand.power", layer: "back", at: [unit.x + 17, unit.y + 13, BENCH_TOP], svg: mat("gunmetal", S(k.slabOf(unit, BENCH_TOP, 20, P, 4, 0.8), { tone: "hi", inner: L(vents, { tone: "faint" }) })), shapes: [A.slab(unit, BENCH_TOP, 20)] });
  for (const [i, x] of [-98, -90, -82].entries()) put({ name: `stand.power.knob.${i}`, layer: "back", at: [x, unit.y + unit.d + 0.6, BENCH_TOP + 22], svg: mat("brass", S(k.cylinder(x, unit.y + 8 + i * 5, 1.6, BENCH_TOP + 20, 1.6, P, 24), { tone: "hi" })), shapes: [A.cylinder(x, unit.y + 8 + i * 5, 1.6, BENCH_TOP + 20, 1.6)] });
  const rack = { x: -60, y: -100, w: 70, d: 10, r: 1 };
  put({ name: "stand.rack", layer: "back", at: [rack.x + 35, rack.y + 5, BENCH_TOP], svg: mat("steel", S(k.slabOf(rack, BENCH_TOP, 26, P, 2, 0.6), { tone: "mid" })), shapes: [A.slab(rack, BENCH_TOP, 26)] });
  for (let i = 0; i < 7; i++) {
    const x = rack.x + 6 + i * 9.4;
    const ring = [[x - 1, rack.y + rack.d], [x + 1, rack.y + rack.d], [x + 1, rack.y + rack.d + 1.4], [x - 1, rack.y + rack.d + 1.4]];
    put({ name: `stand.rack.tool.${i}`, layer: "back", at: [x, rack.y + rack.d, BENCH_TOP + 8], svg: mat(i % 2 ? "chrome" : "steel", S(k.extrude(ring, BENCH_TOP + 6 + (i % 3) * 2, 16, P), { tone: "hi" })), shapes: [A.extruded(ring, BENCH_TOP + 6 + (i % 3) * 2, 16)] });
  }
  const reel = [-88, 40];
  put({ name: "stand.reel", layer: "back", at: [reel[0], reel[1], BENCH_TOP], svg: mat("copper", S(k.cylinder(reel[0], reel[1], 9, BENCH_TOP, 4, P, 64), { tone: "hi" })), shapes: [A.cylinder(reel[0], reel[1], 9, BENCH_TOP, 4)] });
  const tray = { x: 62, y: 46, w: 36, d: 22, r: 2 };
  put({ name: "stand.tray", layer: "back", at: [tray.x + 18, tray.y + 11, BENCH_TOP], svg: mat("steel", S(k.slabOf(tray, BENCH_TOP, 3, P, 4, 0.5), { tone: "mid" })), shapes: [A.slab(tray, BENCH_TOP, 3)] });
  const wrench = [[70, -70], [96, -64], [97, -61], [71, -67]];
  put({ name: "stand.wrench", layer: "back", at: [84, -66, BENCH_TOP], svg: mat("chrome", S(k.extrude(wrench, BENCH_TOP, 0.9, P), { tone: "hi" })), shapes: [A.extruded(wrench, BENCH_TOP, 0.9)] });
  const cables = [
    { name: "stand.feed", r: 1.1, route: G.fillet([[unit.x + unit.w, unit.y + 8, BENCH_TOP + 1.1], [-60, unit.y + 8, BENCH_TOP + 1.1], [-46, -30, BENCH_TOP + 1.1], [-44 * Math.cos(0.6), -44 * Math.sin(0.6), BENCH_TOP + 1.1]], 9, 12), hue: "red" },
    { name: "stand.feed.2", r: 0.8, route: G.fillet([[unit.x + unit.w, unit.y + 16, BENCH_TOP + 0.8], [-62, unit.y + 16, BENCH_TOP + 0.8], [-50, -24, BENCH_TOP + 0.8], [-44 * Math.cos(0.5), -44 * Math.sin(0.5), BENCH_TOP + 0.8]], 7, 12), hue: "blue" },
    { name: "stand.loose", r: 0.7, route: G.fillet([[reel[0] + 9, reel[1], BENCH_TOP + 0.7], [-66, 52, BENCH_TOP + 0.7], [-60, 76, BENCH_TOP + 0.7], [-30, 84, BENCH_TOP + 0.7]], 6, 12), hue: "green" },
  ];
  for (const c of cables) {
    R.route(c.name, c.route, c.r, { owner: c.name, limp: true, ends: [true, c.name !== "stand.loose"], free: [false, c.name === "stand.loose"] });
    tubePieces(c.route, c.r, P, { maxLength: 30, spacing: 0.9 }).forEach((piece, index) => put({ name: `${c.name}:${index}`, layer: "back", route: c.name, chunk: index, at: piece.mid, svg: `<g data-mat="rubber">${tubeSvg(piece, { tone: "hi" }).replace('class="tb"', `class="tb" data-hue="${c.hue}"`)}</g>`, shapes: [A.tube(piece.points, piece.radii, { name: `${c.name}:${index}`, owner: c.name })] }));
  }
}

export const T = turning(P, { recorder: R });
const table = T.group("table", { turn: { pivot: [0, 0] } });
const W0 = [-30, 0, 12.5];
const wrist = T.group("wrist", { parent: table, hinge: { point: W0, axis: [0, 1, 0], range: [-3, 3] } });
const thumbBase = T.group("thumb", { parent: wrist, hinge: { point: [-8, -16, 0], axis: [0, 0, 1], range: [-10, 10] } });
const hand = T.layer("hand");
T.stack(["back", "hand", "front"]);

const groupsOf = [];
const H = (group) => ({ group, layer: hand });
const prismAt = (name, group, rect, z0, z1, extra = {}) => T.prism({ name, ...H(group), plan: rect, z: z0, h: z1 - z0, steps: extra.steps ?? 2, tone: extra.tone ?? "mid", ...extra });
const frameOf = (o, a, u) => {
  const axis = G.unit3(a);
  const uu = G.unit3(G.sub3(u, G.mul3(axis, G.dot3(u, axis))));
  return { o, a: axis, u: uu, v: G.cross3(axis, uu) };
};

T.round({ name: "table.platter", ...H(table), F: VERT(0, 0), s0: -4, s1: 0, r: 50, tone: "hi", crease: "lo", material: "steel", details: { ribs: { s0: -3.4, s1: -0.6, count: 160, seams: true, tone: "lo" } } });
T.round({ name: "table.hub", ...H(table), F: VERT(0, 0), s0: 0, s1: 1, r: 8, tone: "mid", material: "chrome" });
T.round({ name: "table.foot", ...H(table), F: VERT(W0[0], W0[1]), s0: 0, s1: 1.2, r: 8, tone: "mid", material: "gunmetal" });
T.round({ name: "table.column", ...H(table), F: VERT(W0[0], W0[1]), s0: 1.2, s1: 9.5, r: 4, tone: "hi", material: "chrome" });
for (let i = 0; i < 8; i++) {
  const t = (i / 8) * Math.PI * 2 + 0.2;
  T.round({ name: `table.bolt.${i}`, ...H(table), F: VERT(42 * Math.cos(t), 42 * Math.sin(t)), s0: 0, s1: 0.6, r: 1.1, tone: "mid", material: "brass" });
}
prismAt("table.term.a", table, { x: -11.5, y: -4.6, w: 2, d: 9.2, r: 0.4 }, 0, 1.3, { material: "gunmetal", bevel: 0.2 });
prismAt("table.term.b", table, { x: -21.5, y: -4.6, w: 2, d: 9.2, r: 0.4 }, 0, 1.3, { material: "gunmetal", bevel: 0.2 });
const tableCables = [];
for (let i = 0; i < 7; i++) {
  const y = -3.6 + i * 1.2;
  tableCables.push(T.tube({ name: `table.cable.${i}`, ...H(table), route: [[-11.5, y, 0.5], [-19.5, y, 0.5]], r: 0.42, chunk: 6, hue: ["red", "green", "blue"][i % 3], material: "rubber", bundle: "table.loom" }));
}

T.round({ name: "wrist.barrel", ...H(wrist), F: frameOf([W0[0], -13.2, W0[2]], [0, 1, 0], [0, 0, 1]), s0: 0, s1: 26.4, r: 2.9, tone: "hi", material: "chrome" });
for (const side of [-1, 1]) T.round({ name: `wrist.cap.${side}`, ...H(wrist), F: frameOf([W0[0], side * 13.2, W0[2]], [0, side, 0], [0, 0, 1]), s0: 0, s1: 0.8, r: 3.4, tone: "mid", material: "gunmetal" });
const PALM = { x: -27, y: -13, w: 36, d: 26, r: 2 };
const PALM_TOP = 14.5;
prismAt("palm.plate", wrist, PALM, 11, PALM_TOP, { steps: 4, bevel: 0.6, tone: "hi", material: "gold", details: { seams: [12.6] } });
prismAt("palm.manifold", wrist, { x: -26.8, y: -12, w: 3, d: 24, r: 0.6 }, PALM_TOP, 17, { material: "gunmetal", bevel: 0.25 });
for (let i = 0; i < 6; i++) prismAt(`palm.valve.${i}`, wrist, { x: -26.4, y: -11 + i * 4, w: 2.2, d: 2.4, r: 0.4 }, 17, 18.2, { material: "brass" });
prismAt("palm.knuckles", wrist, { x: 4, y: -13, w: 5, d: 26, r: 0.8 }, PALM_TOP, 18, { material: "gunmetal", bevel: 0.3 });
for (let i = 0; i < 10; i++) T.round({ name: `palm.bolt.${i}`, ...H(wrist), F: VERT(i % 2 ? 7.6 : 5.4, -11 + Math.floor(i / 2) * 5.5), s0: 18, s1: 18.4, r: 0.45, tone: "mid", material: "steel" });
const FINGER_Y = [-9.6, -3.2, 3.2, 9.6];
for (const [i, yk] of FINGER_Y.entries()) {
  const z = 16.5;
  const F = frameOf([0, yk, z], [1, 0, 0], [0, 0, 1]);
  for (const x of [-20, -12]) prismAt(`palm.ram${i}.saddle.${x}`, wrist, { x, y: yk - 1.2, w: 2, d: 2.4, r: 0.4 }, PALM_TOP, 15.1, { material: "gunmetal" });
  T.round({ name: `palm.ram${i}.cap`, ...H(wrist), F, s0: -22.6, s1: -22, r: 1.55, tone: "mid", material: "steel" });
  T.round({ name: `palm.ram${i}.body`, ...H(wrist), F, s0: -22, s1: -8, r: 1.4, tone: "hi", material: i % 2 ? "copper" : "gunmetal", details: { seams: [-20.5, -9.5] } });
  T.round({ name: `palm.ram${i}.gland`, ...H(wrist), F, s0: -8, s1: -6.6, r: 1.6, tone: "mid", material: "brass" });
  T.round({ name: `palm.ram${i}.rod`, ...H(wrist), F, s0: -6.6, s1: 1, r: 0.6, tone: "hi", material: "chrome" });
  prismAt(`palm.ram${i}.clevis`, wrist, { x: 1, y: yk - 1, w: 2, d: 2, r: 0.3 }, 15.1, 17.9, { material: "steel" });
}
const lanes = [[-12.5, -11.6], [-7.5, -6.4, -5.3], [-1.1, 0, 1.1], [5.3, 6.4, 7.5], [11.6, 12.5]];
const palmCables = [];
lanes.forEach((lane, l) =>
  lane.forEach((y, j) => {
    const r = Math.abs(y) > 11 ? 0.4 : 0.45;
    palmCables.push(T.tube({ name: `palm.cable.${l}.${j}`, ...H(wrist), route: [[-23.8, y, PALM_TOP + r + 0.05], [4, y, PALM_TOP + r + 0.05]], r, chunk: 6, hue: ["red", "green", "blue"][(l + j) % 3], material: "rubber", bundle: `palm.lane.${l}` }));
  }),
);

const LINK = [10, 8, 6];
const RL = 1.5;
function digit(tag, J0, d, w, parent, ranges) {
  const up = G.cross3(d, w);
  const at = (base, along, side, height) => G.add3(base, G.add3(G.mul3(d, along), G.add3(G.mul3(w, side), G.mul3(up, height))));
  const joints = [J0];
  for (const length of LINK) joints.push(G.add3(joints[joints.length - 1], G.mul3(d, length)));
  const groups = [];
  let g = parent;
  for (let i = 0; i < 3; i++) {
    g = T.group(`${tag}.j${i}`, { parent: g, hinge: { point: joints[i], axis: w, range: ranges[i] } });
    groups.push(g);
  }
  groupsOf.push(groups.map((group) => group.name));
  const owners = [parent, groups[0], groups[1]];
  const rect = (group, name, a0, a1, s0, s1, h0, h1, extra = {}) => {
    const F = { o: joints[0], a: up, u: d, v: w };
    void F;
    const o = at(joints[0], 0, 0, 0);
    T.prism({ name, ...H(group), F: { o, a: up, u: d, v: w }, polygon: [[a0, s0], [a1, s0], [a1, s1], [a0, s1]], s0: h0, s1: h1, tone: extra.tone ?? "mid", bevel: extra.bevel ?? 0, material: extra.material ?? "gunmetal" });
  };
  for (let i = 0; i < 3; i++) {
    const J = joints[i];
    const group = groups[i];
    const s = LINK.slice(0, i).reduce((sum, v) => sum + v, 0);
    const e = s + LINK[i];
    for (const side of [-1, 1]) T.round({ name: `${tag}.k${i}${side > 0 ? "+" : "-"}`, ...H(owners[i]), F: frameOf(G.add3(J, G.mul3(w, side * RL)), G.mul3(w, side), up), s0: 0, s1: 1, r: 2.2, tone: "mid", material: "chrome", details: { dots: [{ at: [1, 0, 0], normal: G.mul3(w, side), size: 0.45 }] } });
    T.round({ name: `${tag}.p${i}`, ...H(group), F: frameOf(at(J0, s + 1.8, 0, 0), d, up), s0: 0, s1: LINK[i] - 3.6, r: RL, ends: ["dome", "dome"], tone: "hi", crease: "lo", material: "gold", details: { seams: [0.8, LINK[i] - 4.4] } });
    const a0 = s + 2.4;
    const a1 = e - 2.4;
    for (const side of [-1, 1]) {
      rect(group, `${tag}.p${i}.plate${side > 0 ? "+" : "-"}`, a0, a1, side > 0 ? RL : -RL - 0.6, side > 0 ? RL + 0.6 : -RL, -1.2, 1.2, { material: "gold", tone: "hi", bevel: 0.15 });
      const count = Math.max(1, Math.floor((a1 - a0 - 0.8) / 1.2));
      for (let b = 0; b < count; b++) {
        const along = a0 + 0.8 + ((a1 - a0 - 1.6) * (b + 0.5)) / count;
        T.round({ name: `${tag}.p${i}.boss${side > 0 ? "+" : "-"}${b}`, ...H(group), F: frameOf(at(J0, along, side * (RL + 0.6), 0), G.mul3(w, side), up), s0: 0, s1: 0.4, r: 0.4, tone: "mid", material: "steel" });
      }
    }
    rect(group, `${tag}.p${i}.spine`, a0, a1, -0.9, 0.9, RL, RL + 0.8, { material: "gunmetal", bevel: 0.15 });
    const blocks = Math.max(1, Math.floor((a1 - a0 - 1.2) / 1.6));
    for (let b = 0; b < blocks; b++) {
      const c = a0 + 0.6 + ((a1 - a0 - 1.2) * (b + 0.5)) / blocks;
      rect(group, `${tag}.p${i}.block${b}`, c - 0.5, c + 0.5, -0.6, 0.6, RL + 0.8, RL + 1.5, { material: b % 2 ? "brass" : "steel" });
    }
    rect(group, `${tag}.p${i}.pad`, s + 2.6, e - 2.6, -0.8, 0.8, -RL - 0.6, -RL, { material: "rubber" });
    const cableSides = i === 0 ? [-1, 1] : i === 1 ? [-1, 1] : [];
    for (const side of cableSides) {
      const y0 = side * 1.8;
      rect(group, `${tag}.p${i}.clip${side > 0 ? "+" : "-"}0`, a0, a0 + 0.6, side > 0 ? RL : -RL - 0.6, side > 0 ? RL + 0.6 : -RL, 1.2, 2.0, { material: "brass" });
      rect(group, `${tag}.p${i}.clip${side > 0 ? "+" : "-"}1`, a1 - 0.6, a1, side > 0 ? RL : -RL - 0.6, side > 0 ? RL + 0.6 : -RL, 1.2, 2.0, { material: "brass" });
      T.tube({ name: `${tag}.p${i}.cable${side > 0 ? "+" : "-"}`, ...H(group), route: [at(J0, a0 + 0.6, y0, 1.55), at(J0, a1 - 0.6, y0, 1.55)], r: 0.35, chunk: 6, hue: side > 0 ? "red" : "blue", material: "rubber" });
    }
  }
  return groups;
}

const FZ = 16.25;
for (const [i, yk] of FINGER_Y.entries()) digit(`f${i}`, [11.5, yk, FZ], [1, 0, 0], [0, 1, 0], wrist, [[-5, 5], [-5, 5], [-5, 5]]);
T.round({ name: "thumb.turret", ...H(thumbBase), F: VERT(-8, -16), s0: 11, s1: 16.5, r: 3, tone: "hi", material: "chrome" });
prismAt("thumb.arm", thumbBase, { x: -9.4, y: -21.6, w: 2.8, d: 2.55, r: 0.3 }, 12.5, 15, { material: "gunmetal" });
digit("thumb", [-8, -21.5, 13.75], [0, -1, 0], [1, 0, 0], thumbBase, [[-5, 5], [-5, 5], [-5, 5]]);

const flexAt = (time, phase) => 0.5 + 0.5 * Math.sin(time * 1.3 + phase);
export const follow = (values) => {
  const out = { ...values };
  const lift = values.lift ?? 0;
  const t = values.time ?? 0;
  out.wrist = 3 * Math.sin(t * 0.7) * lift;
  out.thumb = 10 * Math.sin(t * 0.5) * lift;
  for (let f = 0; f < 5; f++) {
    const tag = f < 4 ? `f${f}` : "thumb";
    const curl = (Math.sin(t * 1.3 + f * 0.9) * 0.5 + 0.5) * lift;
    out[`${tag}.j0`] = -5 + 10 * curl;
    out[`${tag}.j1`] = -5 + 10 * curl;
    out[`${tag}.j2`] = -5 + 10 * curl;
  }
  return out;
};
void flexAt;
export const poses = () => {
  const out = [];
  for (let i = 0; i < 720; i++) out.push(follow({ table: i * 0.5, lift: 1, time: i * 0.11 }));
  for (let i = 0; i < 72; i++) out.push(follow({ table: i * 5, lift: 0 }));
  return out;
};

workshop();
const started = Date.now();
const out = T.build({ statics: R.items, poses, verify: argv.includes("--verify") });
A.settle(R, P);
if (argv.includes("--audit")) {
  A.auditOrExit(R, P);
  TA.orbitOrExit(T, R, P, {
    sweep: { at: (x) => follow({ table: x, lift: 0 }), from: 0, to: 360, frame: 0.3 },
    clips: [{ name: "flex", at: (t) => follow({ table: 30 + 18 * t, lift: 1, time: t }), from: 0, to: 6, frame: 1 / 30 }],
    quick: argv.includes("--quick"),
    only: argv.find((a) => a.startsWith("--only="))?.slice(7).split(",") ?? null,
    log: argv.includes("--verbose") ? (text) => console.log(`  … ${text}`) : null,
  });
}
const layerOf = (name) => R.items.filter((item) => item.layer === name).sort((a, b) => a.key - b.key).map((item) => item.svg);
const BACK = [`<path class="iso-halo" d="${k.haloOf(BENCH, BENCH_TOP - 6, 6, P)}"/>`, ...layerOf("back")];
const backSvg = k.figureSvg({ width: WIDTH, height: HEIGHT, label: "A dense robot hand on a turntable in a workshop: a stress scene for the 3D mode.", body: BACK });
const staticSvg = (list) => `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg iso-layer" viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true">${list.join("")}</svg>`;
const stage = `<div class="iso-stage iso-turn ts-stage" tabindex="0" role="img" aria-label="A dense robot hand turning on a turntable">${backSvg}${out.layerSvg("hand", { width: WIDTH, height: HEIGHT })}${staticSvg(layerOf("front"))}</div>`;
const LIVE = `const DATA = ${JSON.stringify(out.data)};
const follow = ${follow.toString()};
const stage = document.querySelector(".ts-stage");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let touring = !still.matches;
let angle = 0;
let time = 0;
let last = 0;
let frame = 0;
let visible = false;
let slow = 0;
let skip = false;
const controller = TURN.mount(stage, DATA, { follow, onHold: () => (touring = false) });
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  if (touring) {
    angle += 14 * dt;
    time += dt;
  }
  skip = !skip;
  if (!(slow > 14 && skip)) {
    const t0 = performance.now();
    controller.set({ table: angle, lift: 1, time });
    slow = slow * 0.9 + (performance.now() - t0) * 0.1;
    if (slow < 9) skip = false;
  }
  frame = visible && touring ? requestAnimationFrame(tick) : 0;
}
new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  if (visible && touring && !frame) frame = requestAnimationFrame(tick);
}).observe(stage);
`;
const body = k.plateHtml({ fig: "Fig 3D·S", title: "Stress hand", hint: "Tour only", readout: `${out.report.parts} live parts`, caption: "A stress scene for the 3D mode: a dense hand of hinge chains on a turntable among static workshop clutter.", body: `<style>${out.css}\n.ts-stage{outline:none}</style>${stage}` });
const page = k.pageHtml({ title: "Stress hand", theme, body, script: turnScript() + (out.verify ? `window.__isoVerify = ${JSON.stringify(out.verify)};\n` : "") + LIVE, width: WIDTH + 40 });
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const name = `turning-stress${out.verify ? "-verify" : ""}${theme === "light" ? "-light" : ""}.html`;
  writeFileSync(join(HERE, name), page);
  const routes = T.routes.length;
  console.log(`wrote ${name} · ${(page.length / 1024).toFixed(0)} KB · ${out.report.parts} parts · ${routes} routes · ${T.groups.length} groups · ${out.report.layers.map((l) => `${l.name}: ${l.planar} planes, ${l.dynamic} dynamic`).join(" · ")} · ${out.report.proofs.length} layer proofs · data ${(JSON.stringify(out.data).length / 1024).toFixed(0)} KB · build ${((Date.now() - started) / 1000).toFixed(1)} s`);
}
export { out };
```
