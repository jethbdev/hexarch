# Prompt: Generate a Skin Spritesheet with Decoupled Combat Animations + Shop Banner
### Version 4 — Theme Uniqueness Enforcement + Premium Model Standards

---

## Context & Files

You are producing **one file**:
1. `skins-spritesheet.html` — the interactive skin preview and animation testbed, with the shop bundle banner embedded at the top of the page

Study the two reference files before writing anything:

- **`new-default-model.html`** — the visual layout standard to match: dark card grid, ally/enemy orientations side-by-side, section titles, shadow ellipses, shared glow filters in a hidden SVG at top of body. Copy the **page structure and CSS exactly** (body bg, font stack, `.unit`, `.grid`, `.section`, `.label`, `.role`, `.orient-wrap`, `.orient-label` classes).
- **`skill-animations_5_.html`** — the animation architecture to mirror: `UNIT_SVGS` object keyed by `skinKey`, `placeUnitSkin()` function, hex grid helpers (`hexCenter`, `hexPts`, `el`, `makeSVG`, `drawGrid`), `after()` scheduler, animation tab system (`ability` / `attack` / `defend` / `reaction`), `animAttackTab` / `animDefendTab` / `animReactionTab` shared functions, CSS `@keyframes`.

---

## ⭐ ANIMATION PHILOSOPHY — Read This Before Any Code

This is the most important section of the prompt. Poor animation quality in previous outputs came from two root problems: (1) generic effects that could belong to any unit, and (2) low visual richness. Both are corrected here.

### Problem 1 — Generic effects that deviate from the unit's actual ability

Every unit in `skill-animations_5_.html` has a precisely defined **role, ability name, effect, and targeting behavior**. You must read and internalize this data before designing a single animation frame.

**The golden rule: The animation effect is a _reskin_ of the base unit's ability mechanics — not a replacement.**

| Base Unit | Ability | Core Mechanic to Preserve |
|---|---|---|
| Destroyer | SONAR PING | Expanding radial reveal rings, recon-hex lighting |
| Battleship | BROADSIDE | Multi-barrel volley → simultaneous hit on multiple adjacent hexes |
| Submarine | SILENT RUN | Unit vanishes, stealth-hex aura, question marks over enemy tiles |
| Carrier | DRONE RECON / AIRSTRIKE | Drone unit launches, sweeps across reveal zone |
| Corvette | EMP PULSE | Directed arc bolt disabling a single target |
| Hacker Ship | INTERCEPT SIGNALS | Data beams to multiple enemies, revealing CD counters |
| Dreadnought | APOCALYPSE CANNON | Massive charge → simultaneous multi-hex devastation (7+ tiles) |
| Tank | ARMOR PUSH | Self-buff → physical dash into target, push/displacement |
| Artillery | CLUSTER STRIKE | Multi-shell parabolic arc → cluster scatter on landing |
| Recon | MARK TARGET | Laser/sensor paint on a single enemy → allied damage buff marker |
| Land Hacker | RADAR BREACH | Data extraction beam to nearby enemies, revealing movement data |
| Anti-Air | DRONE JAM | Lock-on reticle → jamming signal → AA missile intercept |
| Flame Tank | NAPALM BURST | All-adjacent AoE ignition → burn pools on every surrounding hex |
| Combat Drone | RAPID DEPLOY | Speed-burst repositioning → drone strike on arrival |
| Marine Squad | BOARDING ACTION | Physical leap onto enemy hex → close-range clash |
| Hovercraft | AMPHIBIOUS RUSH | High-speed charge that crosses terrain boundaries |

**What "reskin" means in practice:**
- A Battleship skin with a "Volcanic" theme still fires multiple projectiles at multiple adjacent hexes simultaneously — but the projectiles are magma bolts and the impact is a lava column, not a naval shell splash.
- A Flame Tank skin with a "Frozen" theme still burns ALL adjacent hexes — but the effect is a cryo-frost burst coating all 6 surrounding hexes in ice, not fire.
- A Submarine skin with a "Ghost" theme still submerges/disappears — but the visual is a phase-shift dissolve with spectral trails, not water ripples.
- A Recon skin with a "Neon" theme still paints a single target — but the paint is a holographic laser-tag marker, not a traditional crosshair.

**What is NOT allowed:**
- Using a generic explosion or shockwave for a unit whose ability does not deal direct area damage.
- Using a generic energy beam for a unit that does physical displacement (Tank, Marine Squad).
- Using a single-target effect for a unit whose ability is multi-target or AoE (Battleship, Dreadnought, Flame Tank).
- Inventing a completely new ability mechanic that has nothing to do with the base unit's behavior.

### Problem 2 — Low visual richness and bland animations

Every animation must feel like a premium cosmetic, not a placeholder. Apply these standards to every phase:

**Layered visual construction:** Every effect must have at least 3 simultaneous visual layers happening:
- Background/ambient layer: hex tile highlighting, glows, environmental atmosphere
- Projectile/effect layer: the primary visual (missile, beam, shield, etc.)
- Detail/particle layer: sparks, secondary rings, debris, text, micro-details

**Phase sequencing:** Every animation must have a minimum of 3 distinct narrative phases:
- **Phase 1 — Anticipation:** The unit charges up, aims, or braces (glow builds, pivot animation, pre-fire shimmer)
- **Phase 2 — Action:** The primary effect fires/deploys (projectile travels, beam activates, shield rises)
- **Phase 3 — Resolution:** Impact, landing, absorption, or aftermath (explosion settles, shield flash fades, text floats)
- **Phase 4+ (encouraged):** Secondary effects, lingering indicators, status text confirmation

**No single-step animations.** An animation that is just "ring expands → done" is not acceptable. Every animation needs buildup, climax, and aftermath.

**Particle richness:** All particle effects (sparks, spores, crystals, embers, bubbles, etc.) must use ≥8 individual elements scattered across the canvas, not just 2–3.

**Unit identity in every frame:** The skin's primary color and motif must appear in every animation, in every phase. Never use default white or blue effects for a unit that has a distinctive palette.

---

## What You Are Building

**1 Control Point** skin + **2–3 Unit** skins for a single custom skin line.

You choose the skin line theme. Pick something that has a strong, coherent visual identity — a motif that makes every unit instantly recognizable as part of the same set. Decide before writing any code and state it explicitly in a comment block at the top of the `<script>`.

For each skin (control point + units):
- Design a **single base model** — no ally/enemy glow split, no mirror variation
- The model must be a **remodel**, not a repaint of the default geometry
- Implement **all four combat animations**: `ability`, `attack`, `defend`, `reaction`
- Each animation must be a **named, self-contained JavaScript function** that can be copy-pasted into the Svelte animation system without modification

---

## ⚠️ The Most Important Constraint — Decoupled Animation Functions

Every animation in this file must be **immediately portable** to the Svelte animation engine from Prompt 08.

### What "decoupled" means:

Each unit's four animations must be exported as standalone named functions at the bottom of the `<script>` block in this exact shape:

```js
// ─── SKIN_KEY animations ─────────────────────────────────────────────────────
// Prompt 08 integration: copy these four functions directly into
// src/lib/animations/providers/<skin-pack>/<category>/<unit-slug>.ts
// Replace: svg → ctx.svg, unit hex center → ctx.unit.{x,y}, target → ctx.target.{x,y}
// All animation helpers (after, el, floatText, animShockwave, etc.) already
// exist in src/lib/animations/engine/* — do not copy those.

function animate_<skinKey>_ability(svg, unitCx, unitCy, targetHexes) {
  // ... full implementation
}

function animate_<skinKey>_attack(svg, unitCx, unitCy, targetCx, targetCy) {
  // ... full implementation
}

function animate_<skinKey>_defend(svg, unitCx, unitCy, attackerCx, attackerCy) {
  // ... full implementation
}

function animate_<skinKey>_reaction(svg, unitCx, unitCy, triggerCx, triggerCy) {
  // ... full implementation
}
```

**Rules for decoupled functions:**
- No closure over DOM ids (`document.getElementById` is forbidden inside these functions)
- No references to the page's sidebar, buttons, or panel elements
- All SVG drawing uses only the `svg` argument passed in — never `currentSvg` or any global
- Timing uses only the local `after()` helper (already in Prompt 08 as `AnimationScheduler.after`)
- Helper calls like `animShockwave`, `floatText`, `fireMissile`, etc. call the page-local versions in this HTML; the integration comment above tells the agent which module to import from in Svelte
- Each function is completely self-contained: no shared mutable state between the four functions

### Why this matters:

In Prompt 08's `AnimationProvider` interface, the `attack(ctx)` method maps directly to `animate_<skinKey>_attack(ctx.svg, ctx.unit.x, ctx.unit.y, ctx.target.x, ctx.target.y)`. The developer integrating this skin pack only needs to rename params and add the correct import lines — zero logic rewrite.

---

## ⚠️ Theme Uniqueness — Mandatory Before Step 0

Every time this prompt is run it must produce a skin line that has **never appeared before**. The following themes are already taken and must not be used, remixed, or approached from an adjacent angle:

| Banned Theme | Also Banned Variants |
|---|---|
| Verdant Circuit | Bionic plant, neon forest, mycelium network, fungal tech |
| Abyssal Tide | Deep sea, ocean trench, bioluminescent water, kraken |
| Volcanic / Magma | Lava, molten rock, eruption, pyroclastic, ember forge |
| Arctic / Glacier | Ice, frost, cryo, tundra, snowstorm, permafrost |
| Cyber / Neon | Hacker grid, data stream, synthwave, circuit board, hologram |
| Ghost / Phantom | Specter, wraith, undead, shadow realm, void |
| Celestial / Astral | Stars, nebula, cosmos, void space, constellation |
| Samurai / Feudal | Shogun, katana, feudal Japan, oni, bushido |
| Medieval / Knight | Castle, crusader, paladin, dark ages, dragon |

**How to pick a theme that won't collide:**

Before committing to a theme, run this mental test:
1. Write the theme name and its 3 strongest visual associations.
2. Check each association against the banned table above — any match means start over.
3. Ask: "Would a player immediately recognize this as different from anything they've seen before in a naval/land tactics game skin?" If not, go deeper or weirder.

**Strong creative directions (not prescriptive — use as a jumping-off point, not a literal theme):**
- A specific real-world cultural craft tradition (e.g. Oaxacan woodcarving, Venetian glassblowing, Andean textile)
- A natural phenomenon at a scale rarely depicted (e.g. deep cave geology, thermocline layers, static electricity)
- An industrial or manufacturing process reimagined as an aesthetic (e.g. smelting, ceramics kiln, surgical precision)
- An animal behavior or biology rendered mechanically (e.g. mantis shrimp strike mechanics, tardigrade armor, electric eel bioelectricity)
- A weather system at an unusual altitude or medium (e.g. Jovian storm bands, ball lightning, St. Elmo's fire)
- An ancient or obscure cultural artifact type (e.g. Nazca geoglyphs, Benin bronze casting, Viking runestone carving)

**The theme must have:**
- A **one-word or two-word name** that would work as a shop skin line label
- A **single dominant color** that immediately reads differently from the banned palette (no teal, no blue-white, no red-orange lava, no green circuit)
- A **physical material or texture** that defines the skin surface — not just a color or glow effect
- A **motif element** (a shape, symbol, or structural feature) that appears on every unit and the control point

Write all four of these out explicitly at the top of the comment block in Step 0.

---

## Step 0 — Choose and Declare the Skin Line

At the very top of `<script>`, write this block before any other code:

```js
/*
 * ═══════════════════════════════════════════════════════════════════
 * SKIN LINE:   [NAME]
 * SKIN KEY:    [snake_case identifier, e.g. "abyssal_tide"]
 * THEME:       [1-sentence visual concept]
 * PALETTE:     [list 3–5 hex values with labels]
 * MOTIF:       [the one recurring element on every unit]
 *
 * UNIT ROSTER — base game unit → skin name mapping
 * ─────────────────────────────────────────────────
 * | Base Unit        | Skin Name              | skinKey                    |
 * |------------------|------------------------|----------------------------|
 * | Control Point    | [Skin CP Name]         | cp_[skinKey]               |
 * | [Base Unit A]    | [Skin Unit A Name]     | [unit_a_slug]_[skinKey]    |
 * | [Base Unit B]    | [Skin Unit B Name]     | [unit_b_slug]_[skinKey]    |
 * | [Base Unit C]    | [Skin Unit C Name]     | [unit_c_slug]_[skinKey]    |
 * ─────────────────────────────────────────────────
 *
 * ANIMATION DESIGN NOTES (write before coding, one entry per unit):
 * ─────────────────────────────────────────────────
 * For each unit, answer these questions BEFORE writing animation code:
 *   Q1. What is the base unit's ability mechanic? (copy from skill-animations_5_.html)
 *   Q2. What is the skin-line visual metaphor for that mechanic?
 *   Q3. What skin-line particle/effect replaces: missiles? rings? beams? shields?
 *   Q4. What does the attack/defend/reaction look like in this skin's visual language?
 *
 * - cp_[skinKey]:
 *     Q1: Capture ring + flagpole (control objective)
 *     Q2: [your answer]
 *     Q3: capture ring becomes [skin motif element]
 *     Q4: N/A (CP has ability only)
 *
 * - [unit_a_slug]_[skinKey]:
 *     Q1: [copy ability text from skill-animations_5_.html]
 *     Q2: [your answer]
 *     Q3: [projectile becomes X, impact becomes Y, shield becomes Z]
 *     Q4: attack=[describe], defend=[describe], reaction=[describe]
 *
 * (repeat for each unit)
 * ─────────────────────────────────────────────────
 * ═══════════════════════════════════════════════════════════════════
 */
```

Then for each unit model, write before its SVG code:
```js
// [SKIN UNIT NAME] (Base: [BASE UNIT NAME]) — This unit shares zero polygon coordinate values with the base model.
```

The UNIT ROSTER table is critical — it is the authoritative mapping that lets developers know exactly which base game unit each skin belongs to. **Never omit it.**

---

## Step 1 — Page Structure (copy from new-default-model.html)

Replicate the exact page structure from `new-default-model.html`:

- Same `<head>` with Google Fonts (Rajdhani, Share Tech Mono, Exo 2)
- Same CSS custom properties (`:root` block)
- Same global styles for `body`, `h1`, `.section`, `.section-title`, `.grid`, `.unit`, `.label`, `.role`, `.orient-wrap`, `.orient-label`
- **Remove** `.orient-ally` / `.orient-enemy` label styles — there is only one orientation per unit, so replace with a single `.orient-skin` label styled in the skin line's primary color
- Shared hidden SVG with `ally-glow` and `enemy-glow` filters at top of body (keep for potential future use, even if not applied to these models)
- Page title: `[Skin Line Name] — Skin Spritesheet`

---

## Step 2 — Card Layout per Unit

Each unit card follows this structure:

```html
<div class="unit skin-card" id="card-[skinKey]">

  <!-- Single skin model (no ally/enemy split) -->
  <div class="orient-wrap">
    <svg ...>
      <!-- skin SVG model -->
    </svg>
    <div class="orient-label orient-skin">[SKIN LINE NAME]</div>
  </div>

  <!-- Animation stage (same as skill-animations.html .anim-stage) -->
  <div class="anim-stage" id="stage-[skinKey]">
    <div class="stage-bg" id="stage-bg-[skinKey]"></div>
    <div id="hex-canvas-[skinKey]"></div>
    <div class="anim-progress">
      <div class="anim-progress-fill" id="progress-[skinKey]"></div>
    </div>
    <div class="play-controls">
      <button class="play-btn" onclick="playAnim('[skinKey]', currentTab_[skinKey])">▶ PLAY</button>
      <button class="loop-btn" id="loop-[skinKey]" onclick="toggleLoop('[skinKey]')">↻ LOOP</button>
    </div>
  </div>

  <!-- Action tabs (per card — not shared) -->
  <div class="action-tabs">
    <button class="action-tab active" data-tab="ability" onclick="switchCardTab('[skinKey]', 'ability')">✦ ABILITY</button>
    <button class="action-tab" data-tab="attack" onclick="switchCardTab('[skinKey]', 'attack')">⚔ ATTACK</button>
    <button class="action-tab" data-tab="defend" onclick="switchCardTab('[skinKey]', 'defend')">🛡 DEFEND</button>
    <button class="action-tab" data-tab="reaction" onclick="switchCardTab('[skinKey]', 'reaction')">⚡ REACTION</button>
  </div>

  <div class="label">[SKIN UNIT NAME]</div>
  <div class="unit-mapping">BASE: [BASE UNIT NAME]</div>
  <div class="role">[unit role]</div>
  <div class="skin-badge">◈ [SKIN LINE NAME] SKIN</div>

</div>
```

Note the `.unit-mapping` element — it shows which base game unit this skin belongs to. Style it as:
```css
.unit-mapping {
  font-family: var(--font-mono);
  font-size: 8px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.35);
  margin-top: 2px;
}
.unit-mapping::before { content: '↳ '; }
```

Each card manages its own state. Use per-card variables:
```js
const cardState = {
  [skinKey]: { tab: 'ability', loopEnabled: false, loopTimer: null }
};
```

The skin badge `.skin-badge` is styled in the skin line's primary color with a subtle border — it replaces the rarity badge from the spritesheet prompt.

---

## Step 3 — SVG Skin Models

> **The remodel standard: Would a player pay real money for this skin?**
> A premium skin is not a color swap or a shape simplification. It is a complete reimagining of the unit's form, built with layered geometry, micro-detail, animated elements, and a consistent visual material language. Every model in this file must meet that bar.

### Pre-draw checklist (complete for EACH unit before writing any SVG coordinates):

Before writing a single SVG element for a unit, answer these in a comment:

```js
// ─── [SKIN UNIT NAME] Model Pre-Draw ──────────────────────────────
// Theme material: [e.g. "hammered bronze with verdigris inlay"]
// Silhouette plan: [describe the overall shape in one sentence — no hull/turret words from the base]
// Layer 1 — outer shell: [what is the largest structural form? material + shape]
// Layer 2 — inner structure: [what visible internal framework or compartments exist?]
// Layer 3 — energy/core: [what is the glowing, pulsing, or luminous element at the unit's center?]
// Layer 4 — micro-detail: [what surface markings, rivets, runes, filigree, damage, or texture lines exist?]
// Animated element 1: [what animates, how, and at what speed?]
// Animated element 2: [what animates, how, and at what speed?]
// Animated element 3: [what animates, how, and at what speed?]
// Motif presence: [where does the skin line's signature motif appear on this unit?]
// ─────────────────────────────────────────────────────────────────
```

### Control Point

Design a control point that embodies the skin line theme. The control point in the base game is a hexagonal capture ring with a flagpole. Your skin must reimagine this completely — the shape, the structural concept, the animated element.

**Hard requirements:**
- `viewBox="-55 -55 110 110"`
- `<defs>` block with ≥2 gradients and ≥1 `feGaussianBlur` filter with a unique `id`
- ≥3 animated elements (each using a distinct `@keyframes`) — e.g. a rotating ring, a pulsing core, drifting particles
- A capture-progress indicator that uses the skin's visual language — not a plain stroke-dasharray ring
- The skin line's signature motif rendered as a structural element, not just a texture
- ≥25 individual SVG child elements (polygons, paths, circles, lines, rects, ellipses combined) — not counting `<defs>` internals

### Unit Models (2–3 units)

Pick units that complement the skin line thematically. Prefer units whose base abilities have visually interesting mechanics (e.g. multi-target, stealth, displacement) over simple single-shot units — they produce richer animation demonstrations.

**Hard requirements per unit:**

**Geometry:**
- Same `viewBox` as the corresponding base unit from `new-default-model.html`
- ≥35 individual SVG child elements — enough that the unit reads as mechanically complex, not a simplified silhouette
- Zero shared polygon/path coordinate values with the base unit from `new-default-model.html`
- Zero shared polygon/path coordinate values with any other unit in this skin line — each must be a distinct shape

**Layering (all 4 layers must be visible and distinct):**
- **Layer 1 — Outer shell:** The largest structural form. Must use the skin's primary material (e.g. carved stone, cast metal, chitinous plate, woven fiber). Use filled polygons or paths with the skin's darkest palette color.
- **Layer 2 — Inner structure:** Visible sub-components inside or behind the outer shell — panels, chambers, ribs, frames, mechanical linkages. Use a slightly lighter fill to create depth contrast.
- **Layer 3 — Energy/core element:** A luminous, glowing, or high-contrast element at the unit's visual center of gravity. This is the "soul" of the skin — the part that immediately reads as magical, technological, or alive. Must use the skin's accent/highlight color.
- **Layer 4 — Micro-detail:** Surface lines, edge markings, inlay patterns, damage scratches, rune strokes, rivet dots, or texture hatching drawn directly onto the model using thin `<line>`, `<path>`, or small `<circle>` elements. There must be ≥8 micro-detail elements per unit.

**Animation (all 3 types must be implemented):**
- ≥1 **ambient pulse:** a breathing opacity or scale effect on the energy/core element. Slow cycle, 2–4 seconds.
- ≥1 **rotating or orbiting element:** something that continuously spins or orbits the unit — a ring, a particle, a blade, a satellite component. Must use CSS `animation` with a `rotate` or `translate` keyframe on a `<g transform="translate(cx,cy)">` wrapper.
- ≥1 **flickering or shimmer detail:** a fast, subtle opacity flicker on a secondary element — a light strip, exhaust port, energy conduit. Period 0.4–1.2s, 2–3 keyframe stops.

**Visual identity:**
- The skin line's signature motif must be structurally present — built from SVG elements, not implied by color
- The unit must be recognizable as part of the skin line without reading its label
- The unit's "role silhouette" must be preserved at the macro level (a sea unit still reads as a vessel shape; a land unit still reads as a ground vehicle or squad shape) — but the surface treatment must be completely alien to the base

### What "premium" looks like vs "placeholder" — concrete examples

| Placeholder ❌ | Premium ✅ |
|---|---|
| Recolored hull polygons with a glow filter | Completely new hull geometry with inlaid channel lines and a glowing core that pulses independently |
| One gradient + one circle for the core | Layered gradients creating depth, a structured inner compartment visible through a "window" cutout, orbiting particle |
| 12 total SVG elements | 40+ elements across 4 distinct visual layers |
| Motif is just the accent color | Motif is a geometric shape etched into the hull using `<path>` or `<polygon>` |
| Static model with one CSS animation | 3 concurrent animations: slow pulse + orbital element + conduit flicker |
| "Looks like the base with spikes added" | Silhouette reads as a completely different object at 50% opacity |

**Do not copy any coordinate values from `new-default-model.html`.**

---

## Step 4 — Hex Grid & Animation Infrastructure

Copy from `skill-animations_5_.html` verbatim (these are integration-stable):

```js
// Hex grid constants and helpers — copy exactly from skill-animations_5_.html
const HEX_R = 30;
const NS = 'http://www.w3.org/2000/svg';
function hexCenter(q, r) { ... }
function hexPts(cx, cy, r) { ... }
function el(tag, attrs, parent) { ... }
function makeSVG(cols, rows) { ... }
function drawGrid(svg, cols, rows, active, targets, aoe, recon, stealth) { ... }
```

Copy the `after()` scheduler and `clearTimers()` function verbatim.

Copy shared animation helpers verbatim (these map to `src/lib/animations/engine/*` in Prompt 08):
```js
// From skill-animations_5_.html — maps to animations/engine/projectiles.ts
function fireMissile(svg, sx, sy, tx, ty, color, delayMs, onImpact) { ... }
function fireTorpedo(svg, sx, sy, tx, ty, color, delayMs, onImpact) { ... }
function fireShell(svg, sx, sy, tx, ty, color, trailColor, delayMs, onImpact) { ... }
function animMuzzleFlash(svg, cx, cy, color, delayMs) { ... }

// From skill-animations_5_.html — maps to animations/engine/impacts.ts
function animShockwave(svg, cx, cy, color, delayMs) { ... }
function animSparks(svg, cx, cy, color, count, delayMs) { ... }
function animFloatText(svg, x, y, text, color, delayMs) { ... }  // maps to floatText.ts

// From skill-animations_5_.html — maps to animations/engine/shields.ts
function animDefendShield(svg, cx, cy, color, delayMs) { ... }  // the shield ring + absorb sequence
```

Then implement the **shared tab animation functions** for attack / defend / reaction. These are generic fallbacks used when a unit skin does not define its own full sequence:

```js
// Generic attack tab — used if animate_<skinKey>_attack is not defined
function animAttackTab_generic(svg, u, skinKey) { ... }  // from animAttackTab in skill-animations
// Generic defend tab
function animDefendTab_generic(svg, u) { ... }
// Generic reaction tab
function animReactionTab_generic(svg, u) { ... }
```

---

## ⚠️ Step 4b — SVG Animation Correctness: The Transform-Origin Bug

This section documents a **critical SVG rendering bug** that produces broken impact effects — specifically, rings and floating text that visually slide back toward the attacker after impact instead of staying at the target. **Read this before writing any animation code.**

### Root cause

In SVG, CSS `transform` properties (`translate`, `scale`, `rotate`) applied via `element.style.animation` or `@keyframes` pivot around the **SVG viewport origin `(0, 0)`** — not the element's `cx/cy` or `x/y` position. This means:

- A `<circle cx="400" cy="150">` with a `transform: translateY(-22px)` keyframe will visually move **toward `(0,0)`** — up and to the left — not straight up from the circle's center.
- A `<text x="400" y="150">` with a `float-text` animation (translateY) will drift diagonally toward the top-left corner, making damage numbers appear to fly back toward the attacker.
- A `<circle>` with a `scale()` keyframe will shrink toward `(0,0)`, not its own center.

### The rule: never use CSS transform on SVG elements with position-dependent animations

**Forbidden pattern:**
```css
/* This @keyframe will drift toward (0,0), not stay at cx/cy */
@keyframes float-text {
  0%   { opacity: 0; transform: translateY(0px); }
  100% { opacity: 0; transform: translateY(-22px); }
}
```
```js
const t = el('text', {x: targetCx, y: targetCy, ...});
t.style.animation = 'float-text 1.2s ease-out forwards'; // ❌ drifts toward origin
```

### Correct patterns

**Option A — Animate SVG presentation attributes directly (preferred for rings/shockwaves)**

Use `requestAnimationFrame` to step `r`, `opacity`, `stroke-width` as SVG attributes directly. No CSS keyframes needed:

```js
function animRingRaf(svg, cx, cy, color, startR, endR, dur, delay=0) {
  after(delay, () => {
    const ring = el('circle', {cx, cy, r: String(startR), fill:'none', stroke:color, 'stroke-width':'2', opacity:'0.85'});
    svg.appendChild(ring);
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const t = Math.min((ts - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      ring.setAttribute('r', (startR + eased * (endR - startR)).toFixed(1));
      ring.setAttribute('opacity', ((1 - t) * 0.85).toFixed(3));
      ring.setAttribute('stroke-width', (2 - eased * 1.5).toFixed(2));
      if (t < 1) requestAnimationFrame(step);
      else ring.remove();
    }
    requestAnimationFrame(step);
  });
}
```

**Option B — Wrap the element in a `<g>` positioned at `(cx, cy)`, then animate the child at `(0, 0)`**

The `<g>` sets position; the child animates relative to the group's origin, which is the target point:

```js
function animFloatText(svg, cx, cy, text, color='#ff3355', delay=0) {
  after(delay, () => {
    const g = el('g', {transform: `translate(${cx.toFixed(1)},${cy.toFixed(1)})`}, svg);
    const t = el('text', {
      x:'0', y:'-10',            // relative to group origin — NOT the SVG viewport origin
      'text-anchor':'middle', fill:color,
      'font-size':'10', 'font-family':'Rajdhani,sans-serif', 'font-weight':'700',
      opacity:'0'
    }, g);
    t.textContent = text;
    t.style.animation = 'float-text 1.2s ease-out forwards'; // ✅ translateY now moves up from cx,cy
  });
}

/* @keyframes for the inner element — safe because the <g> sets the origin */
@keyframes float-text {
  0%   { opacity: 0; transform: translateY(0px); }
  20%  { opacity: 1; }
  80%  { opacity: 1; }
  100% { opacity: 0; transform: translateY(-22px); }
}
```

**Option C — `@keyframes` that only animate `r` and `opacity`, no `transform` (safe as-is)**

`r` and `opacity` are SVG presentation attributes — CSS keyframes that animate only these do not have the origin bug:

```css
/* SAFE: no transform, only r and opacity */
@keyframes impact-ring {
  0%   { r: 5; opacity: 0.9; }
  100% { r: 40; opacity: 0; }
}
```
```js
const ring = el('circle', {cx: targetCx, cy: targetCy, r:'5', ...});
ring.style.animation = 'impact-ring 0.5s ease-out forwards'; // ✅ no transform, no drift
```

### Mandatory rules for every animation helper in this file

1. **`animFloatText` and all damage/status text** — must use a `<g translate(cx,cy)>` wrapper with the `<text>` at `x=0, y=-10`. Never place text at raw `x=cx, y=cy` with a translateY keyframe.
2. **All ring/shockwave/biolum helpers** — must animate `r` and `opacity` as SVG attributes via rAF loop (Option A), or use only `r`/`opacity` in keyframes with zero `transform` (Option C). Never use `scale()` keyframes on positioned rings.
3. **Smoke trail particles that drift** — if they move in a direction, use `--sx`/`--sy` CSS variables on a `<g>` wrapper, not raw `transform: translate` in a keyframe on a positioned `<circle>`.
4. **No `transform: scale()` on any SVG element** unless it is a child of a `translate(cx,cy)` `<g>` that sets its anchor.
5. **`spark-fly` / spore-drift patterns using CSS variables** — wrap each spark in a `<g translate(cx,cy)>` and use `cx=0, cy=0` on the inner element so the drift vector is relative to the correct origin.

### Pre-submit animation audit

Before writing the closing `</script>`, scan every `svg.appendChild(...)` call in every animation function and verify:
- [ ] Every `<text>` that floats upward is inside a `<g transform="translate(cx,cy)">` with `x=0, y=...`
- [ ] Every ring expansion uses only `r` + `opacity` in its keyframe (no transform), OR uses the rAF attribute-stepping pattern
- [ ] Every spark/spore that drifts radially is a child of a positioned `<g>`, with `cx=0, cy=0` and `--sx`/`--sy` as the drift offset
- [ ] No raw `transform: translateY` or `transform: scale` keyframe is applied to any element placed at a non-zero SVG coordinate

---

## Step 5 — `SKIN_UNITS` Registry

Define a registry object that the card controller reads from:

```js
const SKIN_UNITS = {

  control_point: {
    name: '[SKIN CP NAME]',          // e.g. "Glacial Nexus"
    baseUnit: 'Control Point',       // always "Control Point"
    role: 'capture objective',
    skinKey: 'cp_[skinKey]',
    accent: '#[primary color hex]',
    ability:  'Capture Sequence',
    abilityDesc: 'Played when a player captures this control point.',
    isControlPoint: true,
    buildScene(svg) {
      drawGrid(svg, 7, 5, ['3,2'], [], [], [], []);
      return placeSkinModel(svg, 3, 2, 'cp_[skinKey]');
    },
    animate(svg, handles) {
      animate_cp_[skinKey]_ability(svg, ...hexCenter(3, 2));
    }
  },

  [unit_a_slug]: {
    name: '[SKIN UNIT A NAME]',      // e.g. "Frost Warden" (the skin name)
    baseUnit: '[BASE UNIT A NAME]',  // e.g. "Infantry" (the base game unit this skin is for)
    role: '[role]',
    skinKey: '[unit_a_slug]_[skinPack]',
    accent: '#[color]',
    hp: 90, mov: 4, rng: 2, dmg: 25,
    ability: '[ABILITY NAME — must match or be a skin rename of the base unit ability]',
    abilityDesc: '[what it does — same mechanic as base, described in skin-line language]',
    isSeaUnit: true,  // or false for land
    buildScene(svg) {
      return placeSkinModel(svg, 2, 2, '[unit_a_slug]_[skinPack]');
    },
    animate(svg, handles) {
      animate_[unit_a_slug]_[skinPack]_ability(svg, ...hexCenter(2, 2), []);
    }
  },

  // ... repeat for unit_b, unit_c
};
```

**Both `name` (the skin's own name) and `baseUnit` (which base game unit it belongs to) are required fields on every entry.** The card controller uses `baseUnit` to render the `.unit-mapping` label.

---

## Step 6 — `SKIN_SVGS` Object (the portable skin model store)

Mirrors `UNIT_SVGS` from `skill-animations_5_.html` but holds only single-orientation models:

```js
const SKIN_SVGS = {
  'cp_[skinKey]': `<svg viewBox="-55 -55 110 110" ...>...</svg>`,
  '[unit_a_slug]_[skinKey]': `<svg viewBox="..." ...>...</svg>`,
  '[unit_b_slug]_[skinKey]': `<svg viewBox="..." ...>...</svg>`,
};
```

The `placeSkinModel(svg, q, r, skinKey)` function mirrors `placeUnitSkin` from `skill-animations_5_.html`:

```js
function placeSkinModel(svg, q, r, skinKey, scale = 0.42) {
  const [cx, cy] = hexCenter(q, r);
  const skinSvgStr = SKIN_SVGS[skinKey];
  if (!skinSvgStr) return null;
  const g = el('g', {}, svg);
  g._hx = cx; g._hy = cy;
  // ... position using foreignObject or inner <svg> approach from skill-animations
  return g;
}
```

---

## Step 7 — Decoupled Animation Functions

This is the core deliverable. For each skin unit (control point + 2–3 units), implement all four named animation functions. Control points only need `ability` (capture animation) — the attack/defend/reaction buttons are hidden on CP cards.

### Pre-design checklist (complete for EACH unit before writing code):

Before writing a single line of JavaScript for a unit's animations, answer in a comment block:

```js
// ─── [SKIN UNIT NAME] Animation Pre-Design ────────────────────────
// Base unit: [BASE UNIT NAME]
// Base ability mechanic: [copy verbatim from skill-animations_5_.html]
//
// ABILITY — What makes this faithful to the base mechanic while being visually distinct?
//   Mechanic preserved: [e.g. "multi-hex simultaneous hit", "stealth disappear", "single-target paint"]
//   Skin-line visual translation: [e.g. "ice shards instead of shells, frost pool instead of fire"]
//   Phases: [P1: build-up description] → [P2: action description] → [P3: impact] → [P4: aftermath]
//
// ATTACK — Generic attack (unit fires at target). What's the projectile + impact?
//   Projectile: [e.g. "spinning razor leaf", "molten droplet", "phase dart"]
//   Impact: [e.g. "leaf splatter + slow ripple", "lava splash + burn mark", "phase burst + static"]
//
// DEFEND — Unit enters defend stance. What's the shield visual?
//   Shield form: [e.g. "ice wall rises", "bark armor hardens", "phantom duplicate appears"]
//   Color/glow: [skin primary color drives the shield]
//   Hit absorption: [what happens when the attack lands: shatter, deflect, absorb?]
//
// REACTION — Enemy enters range, unit auto-fires. What's the trigger indicator + shot?
//   Trigger indicator: [e.g. "sensor pulse", "vine snap alert", "rune flare"]
//   Auto-fire visual: [same projectile as attack but faster / more urgent]
// ─────────────────────────────────────────────────────────────────
```

### Design requirements per animation:

**`ability`** — The unit's special ability. **Must preserve the exact targeting pattern and effect type of the base unit's ability.** The visual language (color, particles, shapes) is your creative canvas — the gameplay mechanic (AoE vs single-target vs self vs reveal) is not.

**`attack`** — The unit fires at a target. The projectile style must match the skin line's visual language. The projectile must travel from unit to target (not teleport). Include anticipation, travel, and impact phases.

**`defend`** — The unit enters defend stance. The shield visual must use the skin's color palette and geometry language. Must show: (1) shield raising/forming, (2) a hit being absorbed or deflected, (3) shield settling or cracking. The attack must visually arrive and be blocked.

**Shield timing (mandatory):** The shield / barrier geometry must **stay visible at combat opacity** until the **incoming hit has reached the defender** (projectile travel completes or impact callback fires). Do **not** use `reveal-flash` (or any keyframe whose final key is `opacity: 0`) on the main shield shapes — those read as the shield “vanishing” before the bolt arrives. Instead: fade the shield **in** with opacity `0 → 1`, hold, then fade the whole shield **out** only inside the post-impact / absorption phase (or a few hundred ms after impact).

**`reaction`** — Enemy moves into range, unit auto-fires. Show: (1) a detection/alert moment (the unit "notices" the threat), (2) rapid auto-fire using the skin's projectile, (3) impact on the threat tile. The reaction should feel faster and more urgent than a normal attack.

### Timing budget:
- Ability: ≤ 2800ms
- Attack: ≤ 1800ms
- Defend: ≤ 2400ms
- Reaction: ≤ 2800ms

### Minimum visual complexity requirements per animation type:

**Ability:**
- ≥ 4 distinct animation phases with `// Phase N:` comments
- ≥ 12 individual particle/element spawns total across all phases
- Must highlight target hexes with skin-colored hex overlays, not just generic `hex-aoe` class
- Must end with a floating status text that names the ability effect in skin-line language (e.g. `FROZEN!`, `ENTANGLED!`, `PHASED!`)

**Attack:**
- ≥ 3 phases: anticipation → projectile travel → impact
- Anticipation: muzzle charge glow OR unit body lean/shift
- Travel: projectile with a trailing particle effect (smoke, sparks, crystals, etc.)
- Impact: explosion/burst + at minimum 2 types of secondary effect (ring + sparks, or spray + text, etc.)

**Defend:**
- ≥ 3 phases: shield formation → incoming hit → absorption aftermath
- Shield must be geometrically distinct — not a plain circle. Use the skin's shape language.
- Hit must visually travel from attacker to defender (fire a generic incoming projectile)
- Absorption must feel tactile: flash, fracture, or deflect particles at point of contact
- **Do not** remove or auto-hide the shield on a wall-clock `setTimeout` that fires before impact; tie shield dismissal to the **impact** moment (same rule as Svelte `animDefendTab` / pack-specific `defend` providers in the app)

**Reaction:**
- ≥ 3 phases: alert → auto-fire → hit confirmation
- Alert must be visually distinct from the normal attack anticipation (more sudden, reactive)
- Auto-fire should be faster than a normal attack (`dur * 0.7` or similar)
- Should show a "reaction arc" or "sensor beam" briefly before firing

### Integration comment block (required above each function group):

```js
// ─────────────────────────────────────────────────────────────────
// [SKIN UNIT NAME] (Base: [BASE UNIT NAME]) — [SKIN LINE] skin animations
// Prompt 08 integration path:
//   src/lib/animations/providers/[skinPack]/[category]/[slug].ts
//
// To integrate:
//   1. Import helpers from src/lib/animations/engine/*
//      (fireMissile → projectiles.ts, animShockwave → impacts.ts, etc.)
//   2. Rename: svg → ctx.svg
//              unitCx/unitCy → ctx.unit.x / ctx.unit.y
//              targetCx/targetCy → ctx.target.x / ctx.target.y
//              targetHexes → ctx.aoeHexes
//   3. Replace after() with AnimationScheduler.after()
//   4. Export as AnimationProvider object:
//      export const [slug]Provider: AnimationProvider = {
//        ability: (ctx) => animate_[slug]_[skinPack]_ability(ctx.svg, ctx.unit.x, ctx.unit.y, ctx.aoeHexes ?? []),
//        attack:  (ctx) => animate_[slug]_[skinPack]_attack(ctx.svg, ctx.unit.x, ctx.unit.y, ctx.target!.x, ctx.target!.y),
//        defend:  (ctx) => animate_[slug]_[skinPack]_defend(ctx.svg, ctx.unit.x, ctx.unit.y, ctx.target?.x ?? 0, ctx.target?.y ?? 0),
//        reaction:(ctx) => animate_[slug]_[skinPack]_reaction(ctx.svg, ctx.unit.x, ctx.unit.y, ctx.target!.x, ctx.target!.y),
//      };
// ─────────────────────────────────────────────────────────────────

function animate_[slug]_[skinPack]_ability(svg, unitCx, unitCy, targetHexes) {
  // Phase 1: [describe phase]
  after(0, () => { ... });
  // Phase 2: [describe phase]
  after(400, () => { ... });
  // Phase 3: [describe phase]
  after(900, () => { ... });
  // Phase 4: [describe phase]
  after(1400, () => { ... });
}

function animate_[slug]_[skinPack]_attack(svg, unitCx, unitCy, targetCx, targetCy) {
  // Phase 1: Anticipation
  // Phase 2: Projectile travel
  // Phase 3: Impact + secondary effects
}

function animate_[slug]_[skinPack]_defend(svg, unitCx, unitCy, attackerCx, attackerCy) {
  // Phase 1: Shield formation
  // Phase 2: Incoming hit travels from attacker
  // Phase 3: Absorption / deflection aftermath
}

function animate_[slug]_[skinPack]_reaction(svg, unitCx, unitCy, triggerCx, triggerCy) {
  // Phase 1: Alert / detection
  // Phase 2: Rapid auto-fire
  // Phase 3: Hit confirmation on trigger tile
}
```

---

## Step 8 — Card Controller

Per-card tab and playback logic. This is entirely self-contained inside the HTML page and does **not** go into the Svelte integration:

```js
const cardState = {};

function initCard(skinKey) {
  cardState[skinKey] = { tab: 'ability', loopEnabled: false, loopTimer: null };
}

function switchCardTab(skinKey, tab) {
  cardState[skinKey].tab = tab;
  const card = document.getElementById('card-' + skinKey);
  card.querySelectorAll('.action-tab').forEach(b => b.classList.remove('active'));
  card.querySelector('[data-tab="' + tab + '"]').classList.add('active');
  playAnim(skinKey, tab);
}

function playAnim(skinKey, tab) {
  const u = SKIN_UNITS[skinKey];
  if (!u) return;

  clearTimers();

  const canvas = document.getElementById('hex-canvas-' + skinKey);
  canvas.innerHTML = '';
  const svg = makeSVG(7, 5);
  let handles = {};

  if (tab === 'ability') {
    handles = u.buildScene(svg);
  } else if (tab === 'attack') {
    const allyQ = 1, allyR = 2;
    const enemyQ = Math.min(allyQ + (u.rng ?? 2), 6), enemyR = 2;
    drawGrid(svg, 7, 5, [allyQ+','+allyR], [enemyQ+','+allyR], [], [], []);
    placeSkinModel(svg, allyQ, allyR, skinKey);
    placeEnemyToken(svg, enemyQ, enemyR, 'E');
  } else if (tab === 'defend') {
    drawGrid(svg, 7, 5, ['3,2'], ['5,2'], [], [], []);
    placeSkinModel(svg, 3, 2, skinKey);
    placeEnemyToken(svg, 5, 2, 'ATK');
  } else if (tab === 'reaction') {
    const triggerQ = Math.min(1 + (u.rng ?? 2), 5);
    drawGrid(svg, 7, 5, ['1,2'], [triggerQ+',2'], [], [], []);
    placeSkinModel(svg, 1, 2, skinKey);
    placeEnemyToken(svg, triggerQ, 2, 'E');
  }

  canvas.appendChild(svg);

  const fill = document.getElementById('progress-' + skinKey);
  const dur = tab === 'ability' ? 2800 : tab === 'defend' ? 2400 : tab === 'reaction' ? 2800 : 1800;
  fill.style.transition = 'none'; fill.style.width = '0%';
  fill.offsetHeight;
  fill.style.transition = 'width ' + dur + 'ms linear';
  fill.style.width = '100%';

  after(30, () => {
    const [ux, uy] = hexCenter(tab === 'defend' ? 3 : 1, 2);
    const [tx, ty] = hexCenter(
      tab === 'ability' ? 3
      : tab === 'attack' ? Math.min(1+(u.rng??2),6)
      : tab === 'defend' ? 5
      : Math.min(1+(u.rng??2),5), 2
    );

    if (tab === 'ability')  u.animate(svg, handles);
    else ANIM_DISPATCH[u.skinKey]?.[tab]?.(svg, ux, uy, tx, ty);
  });
}

const ANIM_DISPATCH = {
  '[unit_a_slug]_[skinPack]': {
    attack:   (svg, ux, uy, tx, ty) => animate_[unit_a_slug]_[skinPack]_attack(svg, ux, uy, tx, ty),
    defend:   (svg, ux, uy, tx, ty) => animate_[unit_a_slug]_[skinPack]_defend(svg, ux, uy, tx, ty),
    reaction: (svg, ux, uy, tx, ty) => animate_[unit_a_slug]_[skinPack]_reaction(svg, ux, uy, tx, ty),
  },
  // ... per unit
};
```

On page load:
```js
Object.keys(SKIN_UNITS).forEach(key => {
  initCard(key);
  playAnim(key, 'ability');
});
```

---

## Step 9 — CSS additions (beyond new-default-model.html base styles)

```css
/* Skin badge */
.skin-badge {
  font-family: var(--font-mono);
  font-size: 7px;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 2px;
  margin-top: 4px;
  /* color and border set inline per skin line's primary color */
}

/* Base unit mapping label */
.unit-mapping {
  font-family: var(--font-mono);
  font-size: 8px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.35);
  margin-top: 2px;
}
.unit-mapping::before { content: '↳ '; }

/* Animation stage — same as skill-animations_5_.html */
.anim-stage { ... }
.anim-progress { ... }
.anim-progress-fill { ... }
.play-controls { ... }
.play-btn { ... }
.loop-btn { ... }

/* Action tabs — per card */
.action-tabs { display: flex; gap: 4px; padding: 8px 10px 0; }
.action-tab {
  flex: 1;
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 1px;
  padding: 5px 4px;
  background: transparent;
  border: 1px solid rgba(0,229,255,0.1);
  color: var(--text-dim);
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.15s;
}
.action-tab.active {
  background: rgba(0,229,255,0.08);
  border-color: var(--skin-accent, #00e5ff);
  color: var(--skin-accent, #00e5ff);
}

/* All @keyframes used by animation helpers */
@keyframes float-text { ... }      /* wraps in <g translate> — see Step 4b */
@keyframes muzzle-flash { ... }
@keyframes shockwave { ... }       /* r + opacity only — no transform */
@keyframes impact-pop { ... }
@keyframes spark-fly { ... }       /* uses --sx/--sy on <g> child */
/* ... copy all keyframes from skill-animations_5_.html */
/* Plus any new keyframes specific to this skin line */
```

---

## Shop Banner — Embedded at the Top of `skins-spritesheet.html`

### Overview

The shop bundle banner is **not a separate file** — it lives at the very top of `skins-spritesheet.html`, directly below the `<body>` tag and above the page `<h1>`. It renders a **single** featured bundle banner for the in-game shop using the skin line's own theme and palette.

The banner must match the shop visual style: dark navy background, gold "★ FEATURED" badge, skin line name as large centered watermark text, left-aligned bundle name and price, right-aligned "VIEW BUNDLE" link.

The banner must be **fully responsive**: it fills whatever container width it's placed in. It needs no JavaScript — it is pure HTML/CSS and should work independently of the rest of the page's script.

### Banner design spec

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [★ FEATURED]                   SKIN LINE NAME (watermark)          [badge]  │
│                                                                              │
│  SKIN LINE NAME                                                              │
│  ↔ 0 CI                                                    + VIEW BUNDLE    │
└─────────────────────────────────────────────────────────────────────────────┘
```

The banner background must be **themed to match the skin line** — not a generic dark panel. Generate a unique SVG or CSS background for each banner that reflects its skin line's visual language.

### Responsive rules

The banner fills the full page width at the top of the spritesheet. It must:
- Use `width: 100%` so it adapts to any browser window width
- Have `overflow: hidden` so the background visuals never bleed out
- Keep all text truncated with `text-overflow: ellipsis` if the bundle name is long
- Maintain a **fixed height of 100px** regardless of width
- Have a bottom margin (`margin-bottom: 32px`) to visually separate it from the `<h1>` below

### CSS spec

```css
.bundle-card {
  position: relative;
  width: 100%;
  height: 100px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(var(--theme-primary-rgb, 59,130,246), 0.2);
  display: flex;
  align-items: stretch;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.bundle-card:hover {
  border-color: rgba(var(--theme-primary-rgb,59,130,246),0.5);
  box-shadow: 0 0 24px rgba(var(--theme-primary-rgb,59,130,246),0.15);
}
.banner-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}
.banner-bg svg {
  width: 100%;
  height: 100%;
  display: block;
}
.banner-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 16px;
  min-width: 0;
  flex: 1;
}
.featured-badge {
  font-family: 'Share Tech Mono', monospace;
  font-size: 8px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--gold, #ffcc44);
  margin-bottom: 5px;
}
.watermark-title {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Rajdhani', sans-serif;
  font-size: clamp(22px, 5vw, 48px);
  font-weight: 900;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--theme-primary, #00e5ff);
  opacity: 0.07;
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
}
.bundle-name {
  font-family: 'Rajdhani', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}
.bundle-price {
  font-family: 'Share Tech Mono', monospace;
  font-size: 10px;
  color: var(--theme-primary, #00e5ff);
  display: flex;
  align-items: center;
  gap: 5px;
}
.view-bundle-link {
  position: absolute;
  bottom: 12px;
  right: 12px;
  font-family: 'Share Tech Mono', monospace;
  font-size: 9px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--theme-primary, #00e5ff);
  text-decoration: none;
  white-space: nowrap;
  opacity: 0.7;
  transition: opacity 0.15s;
}
.view-bundle-link:hover { opacity: 1; }
```

### Themed background generation rules

For each banner, create a unique `<svg>` background inside `.banner-bg`. The SVG must:

1. Use `preserveAspectRatio="xMidYMid slice"` and `viewBox="0 0 800 100"` so it fills all widths cleanly
2. Have a base gradient that is dark (so text remains readable) but reflects the skin color palette
3. Include at least **one animated element** (a drifting particle, a pulsing glow, a shimmer line) — CSS `@keyframes` scoped inside a `<style>` tag within the SVG
4. Include a **thematic geometric or organic pattern** that represents the skin line (e.g. ice hexagons for arctic, concentric ripples for oceanic, circuit lines for cyber)
5. Fade to nearly black toward the left edge so the bundle name text is always legible against a near-black background
6. The skin line name watermark color and the right-side accent glow should use the skin's primary palette color

### Placement in `skins-spritesheet.html`

The banner is placed immediately after `<body>`, before any other content:

```html
<body>

  <!-- ═══ SHOP BANNER — top of spritesheet ═══════════════════════ -->
  <div class="bundle-card" style="--theme-primary: [color]; --theme-secondary: [color]; --theme-glow: [color];">
    <div class="banner-bg"> ... </div>
    <div class="watermark-title">[SKIN LINE NAME]</div>
    <div class="banner-content">
      <div class="featured-badge">★ FEATURED</div>
      <div class="bundle-name">[SKIN LINE NAME] Bundle</div>
      <div class="bundle-price"><span class="price-icon">↔</span> 0 CI</div>
    </div>
    <a class="view-bundle-link" href="#">+ VIEW BUNDLE</a>
  </div>
  <!-- ════════════════════════════════════════════════════════════ -->

  <h1>[Skin Line Name] — Skin Spritesheet</h1>
  <!-- ... rest of page ... -->
</body>
```

---

## Output Requirements

### Single file: `skins-spritesheet.html`

Single file. No external dependencies beyond Google Fonts.

#### Final layout (top to bottom):
1. **Shop bundle banner** (full-width, 100px tall, immediately after `<body>`)
2. Page header (`h1` with skin line name)
3. Skin line concept comment strip (a styled `<div>` showing theme, palette swatches, lore — 1–2 sentences, and the unit roster table)
4. **Control Point** section (`🏴 Control Point`)
   - Card with single model + ability animation stage (no attack/defend/reaction tabs for CP)
5. **[Category] Units** section (e.g. `⚓ Sea Units` or `🪖 Land Units`)
   - One card per unit, each with model + all 4 animation tabs + `.unit-mapping` base unit label
6. All decoupled animation functions at the bottom of `<script>` with integration comments

#### What to omit vs new-default-model.html:
- No ally/enemy orientation split (single model only)
- No rarity badge cycle animation (replace with static `.skin-badge`)
- No full 17-unit roster (only the 3–4 skins defined)

#### What to add vs new-default-model.html:
- **Shop bundle banner** at the very top of `<body>` (full-width, 100px, pure HTML/CSS)
- Animation stage per card (from skill-animations_5_.html)
- Action tabs per card
- `.unit-mapping` base unit label per card
- `SKIN_SVGS`, `SKIN_UNITS`, `ANIM_DISPATCH` JS objects with `baseUnit` fields
- All decoupled named animation functions with integration comment blocks
- **`placeEnemyToken` on attack/defend/reaction stages** — the enemy token must be visible so the animation has a visual target to interact with

---

## Quality Checklist

Before finalizing, verify:

**Spritesheet (`skins-spritesheet.html`):**
- [ ] Theme uniqueness verified — name, palette, and motif do not match or closely resemble any entry in the banned theme table
- [ ] Skin line has a declared one/two-word name, dominant color, physical material, and motif element in the Step 0 comment block
- [ ] Model pre-draw comments present for each unit (Layer 1–4 plan, animation plan, motif placement)
- [ ] Control point has ≥25 SVG child elements and ≥2 gradients in `<defs>`
- [ ] Each unit model has ≥35 SVG child elements across 4 visible depth layers
- [ ] Each unit has ≥8 micro-detail elements (thin lines, edge markings, rune strokes, rivet dots, etc.)
- [ ] Each unit has 3 concurrent animations: ambient pulse + rotating/orbiting element + flicker/shimmer
- [ ] No two units in the skin line share polygon/path coordinate values with each other
- [ ] Skin line motif is built from SVG geometry on every unit — not just implied by color
- [ ] UNIT ROSTER table is present at the top of `<script>` mapping every base unit → skin name → skinKey
- [ ] Each `SKIN_UNITS` entry has both `name` (skin name) and `baseUnit` (base game unit) fields
- [ ] Every card renders a `.unit-mapping` label showing "↳ BASE: [base unit name]"
- [ ] Each animation function signature matches exactly: `animate_[slug]_[skinPack]_[action](svg, unitCx, unitCy, ...)`
- [ ] No animation function references `document.getElementById` or any global page element
- [ ] Integration comment block present above each function group, including `(Base: [BASE UNIT NAME])`
- [ ] All 4 animations (ability/attack/defend/reaction) implemented per unit (CP: ability only)
- [ ] Skin models share zero polygon coordinates with `new-default-model.html`
- [ ] Skin line's signature motif visible on every unit and control point
- [ ] Palette consistent — no colors outside the declared skin palette
- [ ] Each animation function has ≥3 phase comments (`// Phase 1:`, `// Phase 2:`, etc.)
- [ ] Control point has a capture-progress animated indicator
- [ ] All `@keyframes` used by custom animations defined in page `<style>`
- [ ] Page loads and auto-plays all cards without console errors
- [ ] Enemy token (`placeEnemyToken`) placed on every attack/defend/reaction stage so projectiles have a visual target
- **Shop banner (embedded at top of page):**
- [ ] Banner is the first element inside `<body>`, before `<h1>`
- [ ] Banner fills full page width (`width: 100%`) and is exactly 100px tall
- [ ] Banner has a bottom margin separating it from the `<h1>`
- [ ] Watermark title uses `clamp()` font-size to prevent overflow at narrow widths
- [ ] Bundle name text truncates with ellipsis — never overflows into VIEW BUNDLE link
- [ ] Banner has a unique themed SVG background with at least one CSS animation
- [ ] SVG background uses `preserveAspectRatio="xMidYMid slice"` for clean fill at all widths
- [ ] Left edge of background fades to near-black so bundle name text is always readable
- [ ] `--theme-primary` CSS variable drives both the price color and the view-bundle link color
- [ ] Banner is pure HTML/CSS — no JavaScript
- [ ] Each skin ability preserves the base unit's targeting pattern (AoE stays AoE, single-target stays single-target, stealth stays stealth, etc.)
- [ ] Multi-target abilities hit multiple hexes simultaneously, not sequentially
- [ ] Displacement abilities (Tank ARMOR PUSH, Marine BOARDING) show unit movement, not just an explosion at target
- [ ] Reveal/intel abilities (Destroyer SONAR, Carrier DRONE, Hacker INTERCEPT) show the recon zone lighting up and data being extracted
- [ ] Stealth abilities (Submarine SILENT RUN) show the unit visually disappearing, not just a generic buff ring
- **Animation quality (visual richness):**
- [ ] Every ability animation has ≥4 phases
- [ ] Every ability spawns ≥12 individual particle/element objects across all phases
- [ ] Attack animations include anticipation (charge/glow), travel (projectile with trail), and impact (burst + secondary)
- [ ] Defend animations show: shield forming + incoming hit + absorption aftermath
- [ ] Reaction animations show: alert trigger + rapid auto-fire + hit confirmation
- [ ] Every animation ends with a themed floating text in skin-line language (not just "HIT!" — use thematic text like "FROZEN!", "ENTANGLED!", "PHASED!")
- **Animation correctness (SVG transform-origin):**
- [ ] `animFloatText` uses `<g transform="translate(cx,cy)">` wrapper — text at `x=0`, not `x=cx`
- [ ] All ring/shockwave helpers animate only `r` + `opacity` in keyframes (no `transform`), OR use rAF attribute-stepping
- [ ] All sparks/spore drifts use a positioned `<g>` wrapper with `cx=0, cy=0` on the inner element
- [ ] No raw `transform: translateY/scale` keyframe applied to any element at a non-zero SVG coordinate
