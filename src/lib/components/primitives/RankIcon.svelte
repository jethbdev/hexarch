<script lang="ts">
	interface Props {
		rank?: string;
		size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
		glow?: boolean;
		class?: string;
	}

	let {
		rank = 'Ensign',
		size = 'md',
		glow = true,
		class: className = ''
	}: Props = $props();

	const normalizedRank = $derived(
		rank ? rank.toLowerCase().replace(/[\s_-]+/g, '') : 'ensign'
	);

	const rankMeta: Record<string, { color: string; bg: string; title: string; tier: number }> = {
		ensign: { color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)', title: 'Ensign', tier: 1 },
		lieutenant: { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)', title: 'Lieutenant', tier: 2 },
		commander: { color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.12)', title: 'Commander', tier: 3 },
		captain: { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.12)', title: 'Captain', tier: 4 },
		commodore: { color: '#a855f7', bg: 'rgba(168, 85, 247, 0.12)', title: 'Commodore', tier: 5 },
		admiral: { color: '#eab308', bg: 'rgba(234, 179, 8, 0.12)', title: 'Admiral', tier: 6 },
		fleetadmiral: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.12)', title: 'Fleet Admiral', tier: 7 },
		grandadmiral: { color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)', title: 'Grand Admiral', tier: 8 }
	};

	const meta = $derived(rankMeta[normalizedRank] ?? rankMeta.ensign);
</script>

<div
	class="rank-icon-wrapper size-{size} {className}"
	class:has-glow={glow}
	style="--rank-col: {meta.color}; --rank-bg: {meta.bg};"
	title="{meta.title} (Tier {meta.tier})"
>
	<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="rank-svg">
		<defs>
			<!-- ── Cohesive Specular Gradients ── -->
			<!-- Tier 1: Ensign (Steel) -->
			<linearGradient id="g-t1-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f1f5f9" /><stop offset="100%" stop-color="#94a3b8" /></linearGradient>
			<linearGradient id="g-t1-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#64748b" /><stop offset="100%" stop-color="#334155" /></linearGradient>

			<!-- Tier 2: Lieutenant (Sky Blue) -->
			<linearGradient id="g-t2-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bae6fd" /><stop offset="100%" stop-color="#38bdf8" /></linearGradient>
			<linearGradient id="g-t2-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7" /><stop offset="100%" stop-color="#0369a1" /></linearGradient>

			<!-- Tier 3: Commander (Cyan) -->
			<linearGradient id="g-t3-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a5f3fc" /><stop offset="100%" stop-color="#06b6d4" /></linearGradient>
			<linearGradient id="g-t3-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0891b2" /><stop offset="100%" stop-color="#155e75" /></linearGradient>

			<!-- Tier 4: Captain (Emerald) -->
			<linearGradient id="g-t4-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bbf7d0" /><stop offset="100%" stop-color="#22c55e" /></linearGradient>
			<linearGradient id="g-t4-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#16a34a" /><stop offset="100%" stop-color="#14532d" /></linearGradient>

			<!-- Tier 5: Commodore (Amethyst) -->
			<linearGradient id="g-t5-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e9d5ff" /><stop offset="100%" stop-color="#a855f7" /></linearGradient>
			<linearGradient id="g-t5-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7e22ce" /><stop offset="100%" stop-color="#3b0764" /></linearGradient>

			<!-- Tier 6: Admiral (Golden Amber) -->
			<linearGradient id="g-t6-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a" /><stop offset="100%" stop-color="#eab308" /></linearGradient>
			<linearGradient id="g-t6-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ca8a04" /><stop offset="100%" stop-color="#713f12" /></linearGradient>

			<!-- Tier 7: Fleet Admiral (Crimson) -->
			<linearGradient id="g-t7-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fecaca" /><stop offset="100%" stop-color="#ef4444" /></linearGradient>
			<linearGradient id="g-t7-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b91c1c" /><stop offset="100%" stop-color="#450a0a" /></linearGradient>

			<!-- Tier 8: Grand Admiral (Solar Platinum) -->
			<linearGradient id="g-t8-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbeb" /><stop offset="50%" stop-color="#fbbf24" /><stop offset="100%" stop-color="#f97316" /></linearGradient>
			<linearGradient id="g-t8-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ea580c" /><stop offset="100%" stop-color="#7c2d12" /></linearGradient>
		</defs>

		{#if normalizedRank === 'ensign'}
			<!-- ── TIER 1: ENSIGN (Single Faceted Chevron + Pip) ── -->
			<g>
				<polygon points="32,6 52,17 52,39 32,57 12,39 12,17" fill="rgba(148, 163, 184, 0.08)" stroke="#475569" stroke-width="1.5" />
				<!-- Left & Right Chevron Facets -->
				<polygon points="32,15 32,27 18,36 18,24" fill="url(#g-t1-hi)" />
				<polygon points="32,15 32,27 46,36 46,24" fill="url(#g-t1-sh)" />
				<!-- Core Pip -->
				<polygon points="32,41 37,46 32,51 27,46" fill="url(#g-t1-hi)" stroke="#64748b" stroke-width="1" />
				<circle cx="32" cy="46" r="1.5" fill="#38bdf8" />
			</g>

		{:else if normalizedRank === 'lieutenant'}
			<!-- ── TIER 2: LIEUTENANT (Dual Interlocking Chevrons + Core) ── -->
			<g>
				<polygon points="32,5 54,16 54,41 32,59 10,41 10,16" fill="rgba(56, 189, 248, 0.08)" stroke="#0369a1" stroke-width="1.5" />
				<!-- Upper Chevron -->
				<polygon points="32,11 32,20 16,29 16,21" fill="url(#g-t2-hi)" />
				<polygon points="32,11 32,20 48,29 48,21" fill="url(#g-t2-sh)" />
				<!-- Lower Chevron -->
				<polygon points="32,23 32,32 16,41 16,33" fill="url(#g-t2-hi)" />
				<polygon points="32,23 32,32 48,41 48,33" fill="url(#g-t2-sh)" />
				<!-- Center Diamond Nexus -->
				<polygon points="32,37 38,43 32,49 26,43" fill="#ffffff" stroke="#38bdf8" stroke-width="1" />
				<circle cx="32" cy="43" r="1.5" fill="#0284c7" />
			</g>

		{:else if normalizedRank === 'commander'}
			<!-- ── TIER 3: COMMANDER (Triple Swept Chevron Wings + Officer Star) ── -->
			<g>
				<polygon points="32,4 56,16 56,43 32,60 8,43 8,16" fill="rgba(6, 182, 212, 0.08)" stroke="#0891b2" stroke-width="1.5" />
				<!-- Flanking Stabilizer Cutouts -->
				<polygon points="6,20 12,17 12,38 6,34" fill="url(#g-t3-sh)" opacity="0.8" />
				<polygon points="58,20 52,17 52,38 58,34" fill="url(#g-t3-hi)" opacity="0.8" />
				<!-- Top Chevron -->
				<polygon points="32,9 32,17 16,26 16,19" fill="url(#g-t3-hi)" />
				<polygon points="32,9 32,17 48,26 48,19" fill="url(#g-t3-sh)" />
				<!-- Mid Chevron -->
				<polygon points="32,19 32,27 16,36 16,29" fill="url(#g-t3-hi)" />
				<polygon points="32,19 32,27 48,36 48,29" fill="url(#g-t3-sh)" />
				<!-- Lower Chevron -->
				<polygon points="32,29 32,37 16,46 16,39" fill="url(#g-t3-hi)" />
				<polygon points="32,29 32,37 48,46 48,39" fill="url(#g-t3-sh)" />
				<!-- Central 4-Point Diamond Star -->
				<polygon points="32,20 35,26 41,27 35,30 32,36 29,30 23,27 29,26" fill="#ffffff" filter="drop-shadow(0 0 4px #22d3ee)" />
			</g>

		{:else if normalizedRank === 'captain'}
			<!-- ── TIER 4: CAPTAIN (Quad Chevron Blades + Naval Armor Wings) ── -->
			<g>
				<polygon points="32,3 58,15 58,45 32,61 6,45 6,15" fill="rgba(34, 197, 94, 0.08)" stroke="#16a34a" stroke-width="1.5" />
				<!-- Heavy Flanking Armor Vanes -->
				<polygon points="6,18 14,14 14,44 6,40" fill="url(#g-t4-sh)" />
				<polygon points="58,18 50,14 50,44 58,40" fill="url(#g-t4-hi)" />
				<!-- Chevron 1 -->
				<polygon points="32,8 32,16 16,25 16,18" fill="url(#g-t4-hi)" />
				<polygon points="32,8 32,16 48,25 48,18" fill="url(#g-t4-sh)" />
				<!-- Chevron 2 -->
				<polygon points="32,17 32,25 16,34 16,27" fill="url(#g-t4-hi)" />
				<polygon points="32,17 32,25 48,34 48,27" fill="url(#g-t4-sh)" />
				<!-- Chevron 3 -->
				<polygon points="32,26 32,34 16,43 16,36" fill="url(#g-t4-hi)" />
				<polygon points="32,26 32,34 48,43 48,36" fill="url(#g-t4-sh)" />
				<!-- Chevron 4 Base -->
				<polygon points="32,35 32,43 16,52 16,45" fill="url(#g-t4-hi)" />
				<polygon points="32,35 32,43 48,52 48,45" fill="url(#g-t4-sh)" />
				<!-- Radiant 4-Point Captain Star -->
				<polygon points="32,18 36,25 43,26 36,29 32,36 28,29 21,26 28,25" fill="#f0fdf4" stroke="#22c55e" stroke-width="1" filter="drop-shadow(0 0 5px #4ade80)" />
				<circle cx="32" cy="27" r="2" fill="#15803d" />
			</g>

		{:else if normalizedRank === 'commodore'}
			<!-- ── TIER 5: COMMODORE (Heavy Flared Amethyst Sci-Fi Wings & Crest) ── -->
			<g>
				<!-- Outer Swept Fortress Frame -->
				<polygon points="32,4 58,14 54,46 32,60 10,46 6,14" fill="rgba(168, 85, 247, 0.1)" stroke="#7e22ce" stroke-width="1.5" />
				<!-- Outer Wing Flares -->
				<polygon points="4,16 12,12 12,46 4,40" fill="url(#g-t5-sh)" />
				<polygon points="60,16 52,12 52,46 60,40" fill="url(#g-t5-hi)" />
				<!-- Inner Tier Chevrons -->
				<polygon points="32,10 32,18 16,27 16,20" fill="url(#g-t5-hi)" />
				<polygon points="32,10 32,18 48,27 48,20" fill="url(#g-t5-sh)" />
				<polygon points="32,20 32,28 16,37 16,30" fill="url(#g-t5-hi)" />
				<polygon points="32,20 32,28 48,37 48,30" fill="url(#g-t5-sh)" />
				<polygon points="32,30 32,38 16,47 16,40" fill="url(#g-t5-hi)" />
				<polygon points="32,30 32,38 48,47 48,40" fill="url(#g-t5-sh)" />
				<!-- Faceted 5-Point Commander Star Core -->
				<polygon points="32,18 35.5,26 44,26 37,31 39.5,39 32,34 24.5,39 27,31 20,26 28.5,26" fill="#f5f3ff" stroke="#a855f7" stroke-width="1" filter="drop-shadow(0 0 6px #c084fc)" />
				<circle cx="32" cy="29" r="2.5" fill="#7e22ce" />
			</g>

		{:else if normalizedRank === 'admiral'}
			<!-- ── TIER 6: ADMIRAL (Elite Golden Mantle & 8-Point Radiant Star) ── -->
			<g>
				<!-- Heavy Imperial Apex Frame -->
				<polygon points="32,3 60,13 56,48 32,62 8,48 4,13" fill="rgba(234, 179, 8, 0.1)" stroke="#a16207" stroke-width="1.5" />
				<!-- Stepped Gold Armor Mantles -->
				<polygon points="2,14 10,10 10,48 2,42" fill="url(#g-t6-sh)" />
				<polygon points="62,14 54,10 54,48 62,42" fill="url(#g-t6-hi)" />
				<!-- Tier Chevrons -->
				<polygon points="32,9 32,17 14,27 14,20" fill="url(#g-t6-hi)" />
				<polygon points="32,9 32,17 50,27 50,20" fill="url(#g-t6-sh)" />
				<polygon points="32,19 32,27 14,37 14,30" fill="url(#g-t6-hi)" />
				<polygon points="32,19 32,27 50,37 50,30" fill="url(#g-t6-sh)" />
				<polygon points="32,29 32,37 14,47 14,40" fill="url(#g-t6-hi)" />
				<polygon points="32,29 32,37 50,47 50,40" fill="url(#g-t6-sh)" />
				<!-- 8-Point Faceted Golden Starburst Core -->
				<polygon points="32,16 35,24 43,21 38,28 44,34 36,34 35,42 32,36 29,42 28,34 20,34 26,28 21,21 29,24" fill="url(#g-t6-hi)" stroke="#ffffff" stroke-width="0.75" filter="drop-shadow(0 0 6px #facc15)" />
				<circle cx="32" cy="29" r="3" fill="#ffffff" />
				<circle cx="32" cy="29" r="1.5" fill="#ca8a04" />
			</g>

		{:else if normalizedRank === 'fleetadmiral'}
			<!-- ── TIER 7: FLEET ADMIRAL (Razor-Swept Crimson Warframe Crest) ── -->
			<g>
				<!-- Swept Predatory Armor Frame -->
				<polygon points="32,2 62,13 56,49 32,62 8,49 2,13" fill="rgba(239, 68, 68, 0.12)" stroke="#b91c1c" stroke-width="1.5" />
				<!-- Dual Razor-Fin Wings -->
				<polygon points="0,15 10,9 10,50 0,44" fill="url(#g-t7-sh)" />
				<polygon points="64,15 54,9 54,50 64,44" fill="url(#g-t7-hi)" />
				<!-- Quad Crimson Chevron Armor Layers -->
				<polygon points="32,8 32,16 12,27 12,20" fill="url(#g-t7-hi)" />
				<polygon points="32,8 32,16 52,27 52,20" fill="url(#g-t7-sh)" />
				<polygon points="32,17 32,25 12,36 12,29" fill="url(#g-t7-hi)" />
				<polygon points="32,17 32,25 52,36 52,29" fill="url(#g-t7-sh)" />
				<polygon points="32,26 32,34 12,45 12,38" fill="url(#g-t7-hi)" />
				<polygon points="32,26 32,34 52,45 52,38" fill="url(#g-t7-sh)" />
				<!-- White-Hot 8-Point Nova Crystal -->
				<polygon points="32,14 36,23 45,19 40,28 47,35 38,34 37,44 32,37 27,44 26,34 17,35 24,28 19,19 28,23" fill="#ffffff" stroke="#ef4444" stroke-width="1" filter="drop-shadow(0 0 8px #f87171)" />
				<circle cx="32" cy="29" r="3.5" fill="#ef4444" />
				<circle cx="32" cy="29" r="1.5" fill="#ffffff" />
			</g>

		{:else}
			<!-- ── TIER 8: GRAND ADMIRAL (Supreme Imperial Celestial Crown & Eagle Wings) ── -->
			<g>
				<!-- Swept Imperial Solar Eagle Wings Frame -->
				<polygon points="32,1 64,12 56,52 32,63 8,52 0,12" fill="rgba(249, 115, 22, 0.15)" stroke="#ea580c" stroke-width="1.5" />
				<!-- Outer Golden Wing Mantles -->
				<polygon points="0,12 10,7 10,54 0,48" fill="url(#g-t8-sh)" />
				<polygon points="64,12 54,7 54,54 64,48" fill="url(#g-t8-hi)" />
				<!-- 3-Point Apex Imperial Crown -->
				<polygon points="32,3 36,8 42,4 39,12 32,9 25,12 22,4 28,8" fill="url(#g-t8-hi)" stroke="#ffffff" stroke-width="0.75" />
				<!-- Tier Chevrons -->
				<polygon points="32,10 32,18 12,29 12,22" fill="url(#g-t8-hi)" />
				<polygon points="32,10 32,18 52,29 52,22" fill="url(#g-t8-sh)" />
				<polygon points="32,19 32,27 12,38 12,31" fill="url(#g-t8-hi)" />
				<polygon points="32,19 32,27 52,38 52,31" fill="url(#g-t8-sh)" />
				<polygon points="32,28 32,36 12,47 12,40" fill="url(#g-t8-hi)" />
				<polygon points="32,28 32,36 52,47 52,40" fill="url(#g-t8-sh)" />
				<!-- Supreme Solar Radiant Diamond Star Core -->
				<polygon points="32,14 36,23 46,19 41,28 49,36 39,35 38,46 32,38 26,46 25,35 15,36 23,28 18,19 28,23" fill="url(#g-t8-hi)" stroke="#ffffff" stroke-width="1" filter="drop-shadow(0 0 10px #fbbf24)" />
				<polygon points="32,20 34.5,26 40,27.5 35,31 36.5,37 32,33 27.5,37 29,31 24,27.5 29.5,26" fill="#ffffff" />
				<circle cx="32" cy="29" r="2.5" fill="#ea580c" />
			</g>
		{/if}
	</svg>
</div>

<style>
	.rank-icon-wrapper {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		position: relative;
	}

	.rank-svg {
		width: 100%;
		height: 100%;
		display: block;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
		transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
	}

	.has-glow .rank-svg {
		filter: drop-shadow(0 0 8px var(--rank-col)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
	}

	.rank-icon-wrapper:hover .rank-svg {
		transform: scale(1.08);
	}

	/* Sizing Hierarchy */
	.size-xs { width: 16px; height: 16px; }
	.size-sm { width: 22px; height: 22px; }
	.size-md { width: 32px; height: 32px; }
	.size-lg { width: 48px; height: 48px; }
	.size-xl { width: 72px; height: 72px; }
</style>
