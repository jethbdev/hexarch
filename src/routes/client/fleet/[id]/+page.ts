/**
 * Unit detail hosts Svelte components inside SVG `foreignObject` (tactical preview).
 * Client-only avoids SSR/hydration mismatches (`appendChild` on Comment) there.
 */
export const ssr = false;
