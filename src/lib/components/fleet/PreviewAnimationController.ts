/**
 * PreviewAnimationController.ts
 *
 * BACKWARDS-COMPATIBILITY SHIM — all implementation has moved to:
 *   • PreviewAnimationBridge.ts  — animation engine bridge + re-exports
 *   • previewHelpers.ts          — pure utility helpers (no animation imports)
 *
 * This file re-exports the full public API so existing consumers
 * (e.g. src/routes/client/fleet/[id]/+page.svelte) continue to resolve
 * without code changes.
 *
 * DO NOT add new exports here — import from PreviewAnimationBridge or
 * previewHelpers directly instead.
 */

// Bridge exports (runPreview, types, and all re-exported helpers)
export {
	// Bridge function
	runPreview,

	// Types
	type PreviewTab,
	type PreviewType,

	// Helper functions (re-exported from previewHelpers via the bridge)
	resolveAllyHex,
	resolveEnemyHex,
	resolveAoEHexes,
	resolveIslandHexes,
	resolveAbilityTraits,
	getCollateralHexes,
	getRangeRadius,
	getRangeRingColor,
	getAbilityPreviewDescription,
	getAttackPreviewDescription,
	getDefendPreviewDescription,
	getReactionPreviewDescription,
	getPreviewTitle,
	getPreviewDetails,
	slugToUnitType,

	// Helper types
	type AbilityTraits,
	type RangeRingType
} from './PreviewAnimationBridge';

// Bridge param type (useful for consumers that build params manually)
export type { PreviewBridgeParams } from './PreviewAnimationBridge';
