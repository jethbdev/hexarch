import type { AnimationPackProviders } from '$lib/animations/types';
import { beninBronzeFlameTankProvider } from './land/flame_tank';
import { beninBronzeReconProvider } from './land/recon';
import { beninBronzeDestroyerProvider } from './sea/destroyer';

/** Benin Bronze — custom ability / combat tab animations (ported from benin-bronze.html). */
export const beninBronzeAnimationProviders: AnimationPackProviders = {
	destroyer: beninBronzeDestroyerProvider,
	flame_tank: beninBronzeFlameTankProvider,
	recon: beninBronzeReconProvider
};
