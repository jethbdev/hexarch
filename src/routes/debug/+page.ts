/**
 * Debug route bootstraps a singleton match and map layers that read DOM size
 * (ResizeObserver in MapRoot). Client-only avoids SSR vs first-paint HTML drift.
 */
export const ssr = false;
