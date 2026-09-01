# Hexarch AI Coding Guidelines

Refer to `AGENTS.md` in the root folder for full architectural details, component libraries, design system tokens, and Svelte 5 Runes conventions.

## Key Directives:
1. **Svelte 5 Runes Only**: Use `$state`, `$derived`, `$props`, `$effect`. Do not use Svelte 3/4 `export let` or `$:`.
2. **Design Aesthetic**: High-tempo Aspirants Cyber-Seraph Anime mecha style. Use `Chakra Petch` / `Rajdhani` for display titles, `Plus Jakarta Sans` for body copy, and chamfered clip-paths (`.clip-chamfer-md`, `.clip-diagonal-tr`, `.clip-skew-cta`).
3. **Theme Compatibility**: Support both Cyber Dark Mecha (`#070B12`) and Light Silver Slate (`#CBD5E1`) via `data-theme` and `dark:` utility classes.
4. **Verification**: Always ensure `npm run build` passes with zero errors.
