/**
 * Registers the **Benin Bronze** optional skin + animation pack (`skin` / `skinKey`: `benin_bronze`).
 * Art and motion are derived from `benin-bronze.html` at repo root.
 */
import '$lib/animations/providers/benin_bronze/beninBronze.css';
import { registerSkinPack } from '$lib/skins/registry/SkinRegistry';
import { registerAnimationPack } from '$lib/animations/AnimationRegistry';
import { beninBronzeAnimationProviders } from '$lib/animations/providers/benin_bronze';

import ControlPointBeninBronzeAlly from './benin_bronze/ControlPointBeninBronzeAlly.svelte';
import ControlPointBeninBronzeEnemy from './benin_bronze/ControlPointBeninBronzeEnemy.svelte';
import DestroyerBeninBronzeAlly from './benin_bronze/DestroyerBeninBronzeAlly.svelte';
import DestroyerBeninBronzeEnemy from './benin_bronze/DestroyerBeninBronzeEnemy.svelte';
import FlameTankBeninBronzeAlly from './benin_bronze/FlameTankBeninBronzeAlly.svelte';
import FlameTankBeninBronzeEnemy from './benin_bronze/FlameTankBeninBronzeEnemy.svelte';
import ReconBeninBronzeAlly from './benin_bronze/ReconBeninBronzeAlly.svelte';
import ReconBeninBronzeEnemy from './benin_bronze/ReconBeninBronzeEnemy.svelte';

const BENIN_BRONZE = 'benin_bronze';

registerSkinPack(BENIN_BRONZE, {
	'control_point-ally': ControlPointBeninBronzeAlly,
	'control_point-enemy': ControlPointBeninBronzeEnemy,
	'destroyer-ally': DestroyerBeninBronzeAlly,
	'destroyer-enemy': DestroyerBeninBronzeEnemy,
	'flame_tank-ally': FlameTankBeninBronzeAlly,
	'flame_tank-enemy': FlameTankBeninBronzeEnemy,
	'recon-ally': ReconBeninBronzeAlly,
	'recon-enemy': ReconBeninBronzeEnemy
});

registerAnimationPack(BENIN_BRONZE, beninBronzeAnimationProviders);
