# Agent prompt: integrate a new skin line (sprites + animations)

Use this document as the **task specification** when adding an optional skin pack to Hexarch—similar to **Benin Bronze** (`benin_bronze`), sourced from a reference HTML sheet (e.g. `benin-bronze.html` at repo root).

For deeper API notes, also read [`adding-skins-and-animations.md`](./adding-skins-and-animations.md).

---

## Goal

Ship a **skin pack id** (e.g. `'emberclaw'`) that:

1. **Renders** custom ally/enemy unit art via `resolveSkin(unitType, faction, packId)`.
2. **Animates** ability / attack / defend / reaction (optional per unit) via `resolveAnimationProvider(unitType, packId)`.
3. **Registers** both at app bootstrap so battle map, fleet preview, and any `skinKey` UI stay consistent.

---

## Naming rules (do not mix these up)

| Concept | Example | Where it appears |
|--------|---------|------------------|
| **Pack id** | `benin_bronze` | `registerSkinPack`, `registerAnimationPack`, `UnitState.skin`, `skinKey` in fleet preview |
| **Engine `UnitType`** | `flame_tank`, `hacker_ship` | `SkinRegistry` keys, `AnimationPackProviders`, Prisma/catalog slugs use underscores |
| **URL / catalog slug** | `flame-tank`, `hacker-ship` | Routes, `slugToUnitType` in `previewHelpers.ts` — map hyphen → underscore |
| **SkinRegistry keys** | `'destroyer-ally'`, `'flame_tank-enemy'` | `` `${unitType}-ally` `` or `` `${unitType}-enemy` `` — see `SkinKey` in `src/lib/skins/registry/SkinRegistry.ts` |
| **Special skin-only types** | `control_point`, `mine_layer` | Allowed in `SkinRegistry`; not all are combat `UnitType` in the animation map |

---

## Phase A — Inventory the reference HTML

1. Open the reference file (e.g. `benin-bronze.html`).
2. Extract a **roster table** or equivalent: base unit → display name → marketing skin key (e.g. `destroyer_benin_bronze`). **Ignore** the long marketing key for code; use **engine `UnitType`** + pack id instead.
3. For each unit in scope, locate:
   - **Static SVG** (or sprite markup) for **ally** (blue team) vs **enemy** (red team) — filter colors, glows, or hull accents often differ.
   - **`animate_<unit>_<pack>_ability|attack|defend|reaction`** (or equivalent) — these are port targets for TypeScript providers.
4. List **CSS keyframes** used only by this line. Plan a **prefixed global stylesheet** (Benin uses `bb-*` in `beninBronze.css`) to avoid colliding with app defaults.

Deliverable: a short checklist table (unit type × ally/enemy SVG done × which tabs need custom motion).

---

## Phase B — Svelte skin components (ally / enemy)

**Directory pattern:** `src/lib/skins/<pack_folder>/`  
**Example:** `src/lib/skins/benin_bronze/DestroyerBeninBronzeAlly.svelte`, `…Enemy.svelte`

**Contract:**

- Export a Svelte component that accepts at least **`size?: number`** (pixels). Fleet list, map `foreignObject`, and previews all pass `size`.
- Keep SVG `viewBox` stable so scaling works.
- **Scoped SVG ids:** use a per-component prefix (e.g. `const id = 'bbn-da'`) so multiple instances on one page do not collide (`filter="url(#…)"`).
- **Hydration:** avoid `{@html}` for markup that SSR might disagree on; prefer static SVG or `bind:this` + `innerHTML` in `$effect` if you must inject strings (see `BeninSvgHost.svelte` pattern in the same folder).
- **Ally vs enemy:** mirror default packs — ally flood often blue (`#2266ff`-ish), enemy red (`#ff3322`-ish) on equivalent filter chains.

**Import pack CSS** inside the component or once in the register module if keyframes are shared:

```svelte
import '$lib/animations/providers/<pack>/<pack>.css';
```

---

## Phase C — Register the skin pack

1. Create **`register<PackName>Pack.ts`** under `src/lib/skins/` (see `registerBeninBronzePack.ts`).
2. Call **`registerSkinPack(PACK_ID, { 'unit-ally': Comp, 'unit-enemy': Comp, … })`** with every unit you support. Omitted keys **fall back** to the default pack.
3. Import the pack’s **global animation CSS** here if providers and skins share keyframes.
4. **Bootstrap:** add a side-effect import in `src/routes/+layout.svelte` (or another client entry) **before** units can render:

   ```ts
   import '$lib/skins/register<PackName>Pack';
   ```

5. **UI that shows skins** must use **`resolveSkin(unitType, 'blue' | 'red', packId)`** from `SkinRegistry.ts` — not only `UNIT_SKIN_MAP` (defaults). For “is this unit in the pack?” use **`hasSkin(unitType, 'blue', packId)`**.

---

## Phase D — Animation providers

**Directory pattern:** `src/lib/animations/providers/<pack_id>/`  
**Index:** export a single `Partial<Record<UnitType, AnimationProvider>>` object.

**Critical rule:** `resolveAnimationProvider` returns **one object per unit type**. If you only implement `ability`, **attack / defend / reaction will not auto-fall back** — they no-op unless you **spread** the default provider:

```typescript
import { destroyerProvider } from '$lib/animations/providers/default/sea/destroyer';
import type { AnimationProvider, AnimationContext } from '$lib/animations/types';

export const myPackDestroyer: AnimationProvider = {
	...destroyerProvider,
	ability(ctx: AnimationContext) {
		/* custom */
	}
};
```

**Porting from HTML prototype:**

- Use **`AnimationContext`**: `svg`, `unit`, `target`, `aoeHexes`, `hexRadius`, `colors`, `skinKey`, `unitEl`, `enemyEl`, `allyHex`, `enemyHex`, `previewHexClip`, `unitMeta`, etc. (`src/lib/animations/types.ts`).
- Prefer **`el()`** from `svgUtils` and **`after()`** from `AnimationScheduler` over raw `setTimeout` soup.
- Reuse engine helpers: `htmlEffects`, `htmlProjectiles`, `tabAnimations.ts`.
- Map HTML `style.animation = 'reveal-flash …'` → **prefixed** names in your CSS file (e.g. `bb-reveal-flash`) so globals do not clash.

**Custom `reaction` overrides:** the fleet preview places **`enemyEl`** at the **final** reaction hex. The default **`animReactionTab`** first offsets that element and glides it into range. If you replace `reaction` entirely, call **`runReactionEnemyApproachGlide(ctx)`** from `tabAnimations.ts` at the start of your custom `reaction` so the enemy token does not “teleport” to the endpoint. Schedule any **shot / bolt / impact on the enemy hex** at or after **`REACTION_ENEMY_GLIDE_DONE_MS` (830)** so projectiles do not fire while the token is still gliding.

**Custom `defend` overrides:** keep shield / barrier art at **full opacity through incoming projectile travel**; fade or remove it only from the **impact / absorb callback** (never `bb-reveal-flash` on shield fills that end at `opacity: 0` while the bolt is still in flight). Match **`animDefendTab`** in `tabAnimations.ts` if in doubt.

**Register animations** in the same `register*Pack.ts` file:

```typescript
import { registerAnimationPack } from '$lib/animations/AnimationRegistry';
import { myPackAnimationProviders } from '$lib/animations/providers/<pack_id>';

registerAnimationPack(PACK_ID, myPackAnimationProviders);
```

---

## Phase E — Shared pack utilities (optional)

If multiple units share bronze bolts, ring RAF, hex outline helpers, add a colocated **`…AnimUtils.ts`** (Benin: `beninBronzeAnimUtils.ts`) and import it from each provider.

---

## Phase F — Fleet / preview wiring

1. **`AbilityPreviewPanel`** accepts **`skinKey`** (pack id). Pass the selected/equipped pack id from the parent route.
2. **`PreviewMiniMap`** resolves ally/enemy **sprites** with **`resolveSkin(unitType, 'blue'|'red', skinKey)`** and passes the same `skinKey` into **`runPreview`** so **motion matches art**.
3. **`{#key …}`** on the preview SVG should include **`skinKey`** (and replay tab) so `foreignObject` skins remount cleanly when the user switches packs.

---

## Phase G — Game state and persistence (product-dependent)

- Battle: `unit.skin` (or equivalent) must be set to your **pack id** when the player equips the line (`AnimationController` already resolves providers using that field).
- Catalog / shop / owned skins: wire Prisma or static data as your product requires; the **engine** only needs the pack registered + `skin` field populated.

---

## Verification checklist (agent must complete)

- [ ] Pack id is URL-safe and **identical** for `registerSkinPack` and `registerAnimationPack`.
- [ ] Every **SkinRegistry** key uses **`unit_type` + `-ally` / `-enemy`** spelling from `SkinRegistry.ts`.
- [ ] Every **animation** entry uses **`UnitType`** keys (underscores).
- [ ] For each custom provider object, **either** full four methods **or** spread `…defaultProvider` and override only what you need.
- [ ] Custom **`reaction`** calls **`runReactionEnemyApproachGlide(ctx)`** unless you intentionally reproduce that behavior.
- [ ] Global CSS keyframes are **prefixed**; stylesheet imported once (register module or layout).
- [ ] `+layout.svelte` (or bootstrap) imports **`register*Pack`**.
- [ ] At least one UI path uses **`resolveSkin`** + correct **`skinKey`** for preview.
- [ ] Run **`npm run check`** and fix any new diagnostics in touched files.

---

## Reference paths in this repo (Benin Bronze)

| Concern | Path |
|--------|------|
| Single-file registration | `src/lib/skins/registerBeninBronzePack.ts` |
| Ally/enemy Svelte skins | `src/lib/skins/benin_bronze/*.svelte` |
| Animation pack index | `src/lib/animations/providers/benin_bronze/index.ts` |
| Per-unit TS providers | `src/lib/animations/providers/benin_bronze/sea/*.ts`, `…/land/*.ts` |
| Shared SVG animation helpers | `src/lib/animations/providers/benin_bronze/beninBronzeAnimUtils.ts` |
| Prefixed keyframes CSS | `src/lib/animations/providers/benin_bronze/beninBronze.css` |
| Default providers to spread | `src/lib/animations/providers/default/` |
| Reaction enemy glide helper | `src/lib/animations/engine/tabAnimations.ts` → `runReactionEnemyApproachGlide` |
| Skin API | `src/lib/skins/registry/SkinRegistry.ts` |
| Animation API | `src/lib/animations/AnimationRegistry.ts` |
| Preview bridge | `src/lib/components/fleet/PreviewAnimationBridge.ts` |
| Prototype HTML | `benin-bronze.html` (repo root) |

---

## Prompt text you can paste into an agent chat

> You are working in the Hexarch repo. Add a new optional skin line **`<PACK_ID>`** (sprites + optional animations), using **Benin Bronze** as the structural template and any reference HTML the user provides.
>
> **Requirements:**
>
> 1. Create `src/lib/skins/<folder>/` with **ally + enemy** Svelte components per supported `UnitType` (scoped SVG ids, `size` prop).
> 2. Add `src/lib/skins/register<Pack>Packs.ts` that imports pack CSS (if any), calls **`registerSkinPack('<PACK_ID>', { … })`** and **`registerAnimationPack('<PACK_ID>', providers)`**, and wire it from **`src/routes/+layout.svelte`**.
> 3. Add `src/lib/animations/providers/<PACK_ID>/` with an **`index.ts`** exporting **`AnimationPackProviders`**. For each unit you customize, prefer **`{ …defaultXxxProvider, ability: … }`** so omitted tabs still work.
> 4. Port motion from the prototype HTML into TypeScript using **`AnimationContext`**, **`el`**, **`after`**, and existing engine modules. Prefix global **`@keyframes`** (e.g. `myfx-`) in a colocated CSS file.
> 5. If you implement a custom **`reaction`**, start with **`runReactionEnemyApproachGlide(ctx)`** from `tabAnimations.ts` so fleet preview enemies glide into range.
> 6. Ensure fleet / preview UIs use **`resolveSkin`** and pass **`skinKey: '<PACK_ID>'`** into **`AbilityPreviewPanel`** when that pack is selected.
> 7. Run **`npm run check`** and fix issues you introduce.
>
> **Do not** reuse unprefixed animation class names from the prototype in global CSS. **Do not** register only sprites and forget animations if the HTML promises custom tab motion—either port them or spread defaults explicitly.

---

_End of agent guide._
