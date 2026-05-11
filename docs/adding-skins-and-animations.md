# Adding new skins and custom animations

This guide explains how to add a **visual skin pack** (Svelte unit sprites) and optionally a matching **animation pack** (ability / attack / defend / reaction effects). The two systems use the **same pack id string** (e.g. `'default'`, `'emberclaw'`) so a unit’s `skin` field drives both.

For a **copy-paste agent task brief** (inventory HTML → ally/enemy components → registration → animations → preview), see [`agent-prompt-add-skin-pack.md`](./agent-prompt-add-skin-pack.md).

---

## Concepts

| Piece | Role | Registry API |
|--------|------|----------------|
| **Pack id** | Stored on units as `UnitState.skin` (defaults to `'default'`). Same string for visuals + animations. | — |
| **Skin pack** | Which Svelte component renders the unit token (ally / enemy art). | `registerSkinPack` in `SkinRegistry.ts` |
| **Animation pack** | Which `AnimationProvider` runs per `UnitType` for combat / preview effects. | `registerAnimationPack` in `AnimationRegistry.ts` |

Visuals and animations are **independent registrations**: you can ship a recolored sprite pack only, or add wild new SVG effects without changing sprites, or both.

Effects are **not** limited to recoloring: a custom `AnimationProvider` can draw arbitrary SVG, use gradients/filters, call engine helpers (`htmlEffects`, `htmlProjectiles`, etc.), or define new CSS keyframes in a host component.

---

## 1. Choose a pack id

Use a stable, URL-safe string, e.g. `'emberclaw'`, `'season_7'`.

That value must match:

- `unit.skin` in game state (set when spawning / equipping / loading roster).
- The first argument to `registerSkinPack` and `registerAnimationPack`.
- Any client UI that passes `skinKey` into the fleet ability preview (`AbilityPreviewPanel` → `PreviewMiniMap` → `runPreview`).

---

## 2. Register visual components (sprites)

**File:** `src/lib/skins/registry/SkinRegistry.ts`  
**API:** `registerSkinPack(packName, skins)`

Keys are **`${unitType}-ally`** or **`${unitType}-enemy`**, where `unitType` matches engine `UnitType` (and a few special keys like `'mine_layer-ally'`). See the `SkinKey` type and `defaultRegistry` in that file for the full set.

```typescript
import { registerSkinPack } from '$lib/skins/registry/SkinRegistry';
import MyDestroyerAlly from './MyDestroyerAlly.svelte';
import MyDestroyerEnemy from './MyDestroyerEnemy.svelte';

registerSkinPack('emberclaw', {
  'destroyer-ally': MyDestroyerAlly,
  'destroyer-enemy': MyDestroyerEnemy
  // Omitted keys fall back to the default pack for that unit+faction.
});
```

**Rendering:** `UnitRenderer.svelte` resolves the component with  
`resolveSkin(unit.type, unit.faction, unit.skin)`.

**Fleet / shop lists:** If a route uses `UNIT_SKIN_MAP` or hardcoded default imports only, wire the equipped `skin` into `resolveSkin` (or equivalent) the same way the map does, so list thumbnails match the pack.

---

## 3. Register animation providers

**File:** `src/lib/animations/AnimationRegistry.ts`  
**API:** `registerAnimationPack(skinKey, providers)`

`providers` is a **`Partial<Record<UnitType, AnimationProvider>>`**. For each `unitType`:

- If you **register** a provider, the map and fleet preview use **that whole object** for that unit + pack.
- If you **omit** a unit type, resolution falls back to the **`default`** pack’s provider for that type (see `resolveAnimationProvider`).

**Important:** Resolution is **per unit type object**, not per method. The battle map calls `provider.ability?.(ctx)`, `provider.attack?.(ctx)`, etc. If your custom object only defines `ability`, **attack / defend / reaction will not auto-fall back** to default for that unit—they simply no-op unless you delegate.

**Recommended pattern** — override one tab, keep the rest from default:

```typescript
import { registerAnimationPack } from '$lib/animations/AnimationRegistry';
import { destroyerProvider } from '$lib/animations/providers/default/sea/destroyer';
import type { AnimationContext, AnimationProvider } from '$lib/animations/types';

const emberclawDestroyer: AnimationProvider = {
  ...destroyerProvider,
  ability(ctx: AnimationContext) {
    // Custom vibrant ability-only effect
  }
};

registerAnimationPack('emberclaw', {
  destroyer: emberclawDestroyer
});
```

**Interface:** `AnimationProvider` optional methods: `ability`, `attack`, `defend`, `reaction`. Each receives `AnimationContext` (`svg`, `unit`, `target`, `aoeHexes`, `colors`, `skinKey`, `unitEl`, `enemyEl`, `hexRadius`, preview clip bounds, etc.). See `src/lib/animations/types.ts`.

**Reference implementations:** `src/lib/animations/providers/default/` (per-unit files).

---

## 4. When to run registration

Call `registerSkinPack` and `registerAnimationPack` **before** any unit with that `skin` is rendered or animated:

- Eager: import a small `registerEmberclawPack.ts` from `+layout.svelte` (client) or app bootstrap.
- Lazy: dynamic `import()` of the pack module when the player owns / selects the skin, then register; avoid showing the skin until registration completes.

Order does not matter between the two APIs, but **both** must be registered if the pack changes both art and motion.

---

## 5. Wire `unit.skin` in game data

Ensure spawned / loaded units set `skin` to your pack id when the player equips that cosmetic. Default units typically omit it or use `'default'`.

The battle map already passes skin into animations:

- `AnimationController.svelte` uses `resolveAnimationProvider(unit.type, unit.skin ?? 'default')`.

---

## 6. Fleet ability preview

`AbilityPreviewPanel` accepts `skinKey` (default `'default'`). It flows to `runPreview` → `resolveAnimationProvider(unitType, skinKey)`.

When adding a Hangar / detail UI for equipped skins, pass the same pack id as `skinKey` so preview matches battle.

---

## 7. Quality and performance

- **Clarity:** Effects are drawn on a tactical hex grid; extreme clutter can obscure state.
- **Performance:** Prefer short-lived DOM/SVG nodes (existing helpers remove elements after timeouts) and avoid unbounded concurrent loops.
- **Consistency:** Preview and full map share the same provider; test both if you use `previewHexClip`, `unitEl` / `enemyEl`, or `foreignObject`-hosted skins.

---

## 8. Quick checklist

- [ ] Pick pack id string.
- [ ] Implement Svelte ally/enemy components for each unit you override; `registerSkinPack(id, { … })`.
- [ ] Implement or spread `AnimationProvider`(s); `registerAnimationPack(id, { … })`.
- [ ] Register at app or pack load time.
- [ ] Set `UnitState.skin` (or preview `skinKey`) to that id.
- [ ] Optionally update fleet list / `UNIT_SKIN_MAP` usage to resolve via `resolveSkin` with equipped pack.

---

## Example in this repo: `benin_bronze`

The optional **Benin Bronze** line is registered for you from `benin-bronze.html` (repo root):

- **Pack id:** `benin_bronze` (set `UnitState.skin` or preview `skinKey` to this string).
- **Registration:** `src/lib/skins/registerBeninBronzePack.ts` (imported from `src/routes/+layout.svelte`).
- **Sprites:** `src/lib/skins/benin_bronze/` — control point, destroyer, flame tank, recon (ally + enemy). Inline SVGs use the same **ally-glow** / **enemy-glow** filter chain as the reference HTML (`#2266ff` / `#ff3322` flood).
- **Animations:** `src/lib/animations/providers/benin_bronze/` — **destroyer**, **flame_tank**, and **recon** have full tab sets ported; other unit types still use the **default** animation providers until you add more entries to `beninBronzeAnimationProviders`.
- **Global CSS:** `beninBronze.css` — `bb-*` keyframes (e.g. `bb-bell-glow`, `bb-knotwork-spin`) used by both skins and destroyer effects.

---

## Related source files

| Area | Path |
|------|------|
| Skin registry | `src/lib/skins/registry/SkinRegistry.ts` |
| Default Svelte skins | `src/lib/skins/default/` |
| Animation registry | `src/lib/animations/AnimationRegistry.ts` |
| Animation types / context | `src/lib/animations/types.ts` |
| Default providers | `src/lib/animations/providers/default/` |
| Preview bridge | `src/lib/components/fleet/PreviewAnimationBridge.ts` |
| Battle map animation wiring | `src/lib/components/map/AnimationController.svelte` |
