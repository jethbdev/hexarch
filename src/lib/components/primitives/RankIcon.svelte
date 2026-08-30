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
			<!-- ── Perfectly Symmetrical Specular Gradients ── -->
			<!-- Tier 1: Ensign (Steel) -->
			<linearGradient id="rk-t1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc" /><stop offset="40%" stop-color="#cbd5e1" /><stop offset="100%" stop-color="#64748b" /></linearGradient>
			
			<!-- Tier 2: Lieutenant (Sky Blue) -->
			<linearGradient id="rk-t2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e0f2fe" /><stop offset="40%" stop-color="#38bdf8" /><stop offset="100%" stop-color="#0369a1" /></linearGradient>

			<!-- Tier 3: Commander (Cyan) -->
			<linearGradient id="rk-t3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ccfbf1" /><stop offset="40%" stop-color="#06b6d4" /><stop offset="100%" stop-color="#0e7490" /></linearGradient>

			<!-- Tier 4: Captain (Emerald & Gold) -->
			<linearGradient id="rk-t4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dcfce7" /><stop offset="40%" stop-color="#22c55e" /><stop offset="100%" stop-color="#15803d" /></linearGradient>
			<linearGradient id="rk-t4-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" /><stop offset="50%" stop-color="#fef08a" /><stop offset="100%" stop-color="#ca8a04" /></linearGradient>

			<!-- Tier 5: Commodore (Royal Amethyst) -->
			<linearGradient id="rk-t5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3e8ff" /><stop offset="40%" stop-color="#a855f7" /><stop offset="100%" stop-color="#6b21a8" /></linearGradient>

			<!-- Tier 6: Admiral (Golden Amber) -->
			<linearGradient id="rk-t6" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffbeb" /><stop offset="40%" stop-color="#eab308" /><stop offset="100%" stop-color="#a16207" /></linearGradient>

			<!-- Tier 7: Fleet Admiral (Ruby Crimson) -->
			<linearGradient id="rk-t7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fee2e2" /><stop offset="40%" stop-color="#ef4444" /><stop offset="100%" stop-color="#991b1b" /></linearGradient>

			<!-- Tier 8: Grand Admiral (Solar Platinum & Gold) -->
			<linearGradient id="rk-t8" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" /><stop offset="35%" stop-color="#fbbf24" /><stop offset="100%" stop-color="#ea580c" /></linearGradient>
			<linearGradient id="rk-t8-crown" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" /><stop offset="100%" stop-color="#fbbf24" /></linearGradient>
		</defs>

		{#if normalizedRank === 'ensign'}
			<!-- ── TIER 1: ENSIGN (1 Chevron Arrow Stripe + Pip) ── -->
			<g>
				<polygon points="32,6 52,17 52,39 32,57 12,39 12,17" fill="rgba(148, 163, 184, 0.08)" stroke="#64748b" stroke-width="1.5" />
				<!-- Symmetrical Chevron Arrow -->
				<polygon points="32,15 48,25 48,34 32,24 16,34 16,25" fill="url(#rk-t1)" stroke="#cbd5e1" stroke-width="0.75" />
				<!-- Tactical Core Pip -->
				<polygon points="32,40 37,45 32,50 27,45" fill="url(#rk-t1)" stroke="#64748b" stroke-width="1" />
				<circle cx="32" cy="45" r="1.5" fill="#38bdf8" />
			</g>

		{:else if normalizedRank === 'lieutenant'}
			<!-- ── TIER 2: LIEUTENANT (2 Chevron Arrow Stripes + Nexus) ── -->
			<g>
				<polygon points="32,5 54,16 54,41 32,59 10,41 10,16" fill="rgba(56, 189, 248, 0.08)" stroke="#0284c7" stroke-width="1.5" />
				<!-- 1st Chevron Arrow -->
				<polygon points="32,12 48,22 48,30 32,20 16,30 16,22" fill="url(#rk-t2)" stroke="#bae6fd" stroke-width="0.75" />
				<!-- 2nd Chevron Arrow -->
				<polygon points="32,24 48,34 48,42 32,32 16,42 16,34" fill="url(#rk-t2)" stroke="#bae6fd" stroke-width="0.75" />
				<!-- Diamond Nexus Core -->
				<polygon points="32,38 37,43 32,48 27,43" fill="#ffffff" stroke="#38bdf8" stroke-width="1" />
				<circle cx="32" cy="43" r="1.5" fill="#0284c7" />
			</g>

		{:else if normalizedRank === 'commander'}
			<!-- ── TIER 3: COMMANDER (3 Chevron Arrow Stripes - Final Chevron Tier) ── -->
			<g>
				<polygon points="32,4 56,16 56,43 32,60 8,43 8,16" fill="rgba(6, 182, 212, 0.08)" stroke="#0891b2" stroke-width="1.5" />
				<!-- 1st Chevron Arrow -->
				<polygon points="32,10 48,20 48,27 32,17 16,27 16,20" fill="url(#rk-t3)" stroke="#a5f3fc" stroke-width="0.75" />
				<!-- 2nd Chevron Arrow -->
				<polygon points="32,20 48,30 48,37 32,27 16,37 16,30" fill="url(#rk-t3)" stroke="#a5f3fc" stroke-width="0.75" />
				<!-- 3rd Chevron Arrow -->
				<polygon points="32,30 48,40 48,47 32,37 16,47 16,40" fill="url(#rk-t3)" stroke="#a5f3fc" stroke-width="0.75" />
				<!-- Commander Core Pip -->
				<polygon points="32,42 36,46 32,50 28,46" fill="#ffffff" filter="drop-shadow(0 0 4px #22d3ee)" />
			</g>

		{:else if normalizedRank === 'captain'}
			<!-- ── TIER 4: CAPTAIN (Crossed Naval Anchors & Captain's Star - NO ARROWS) ── -->
			<g>
				<polygon points="32,4 58,16 58,48 32,60 6,48 6,16" fill="rgba(34, 197, 94, 0.1)" stroke="#16a34a" stroke-width="1.5" />
				<circle cx="32" cy="32" r="22" stroke="url(#rk-t4)" stroke-width="1.5" stroke-dasharray="4 2" opacity="0.5" />

				<!-- Symmetrical Diagonal Crossed Heavy Anchors -->
				<line x1="16" y1="16" x2="48" y2="48" stroke="url(#rk-t4)" stroke-width="3.5" stroke-linecap="round" />
				<line x1="48" y1="16" x2="16" y2="48" stroke="url(#rk-t4)" stroke-width="3.5" stroke-linecap="round" />
				
				<!-- Anchor Flukes -->
				<path d="M12 40 C14 52, 26 52, 28 44" stroke="url(#rk-t4)" stroke-width="2.5" stroke-linecap="round" fill="none" />
				<path d="M52 40 C50 52, 38 52, 36 44" stroke="url(#rk-t4)" stroke-width="2.5" stroke-linecap="round" fill="none" />
				
				<!-- Anchor Stock Rings -->
				<circle cx="16" cy="16" r="3.5" stroke="url(#rk-t4-gold)" stroke-width="2" fill="none" />
				<circle cx="48" cy="16" r="3.5" stroke="url(#rk-t4-gold)" stroke-width="2" fill="none" />

				<!-- Central Radiant 4-Point Captain's Star -->
				<polygon points="32,16 36,27 48,27 38,34 42,45 32,38 22,45 26,34 16,27 28,27" fill="#ffffff" stroke="#22c55e" stroke-width="1" filter="drop-shadow(0 0 6px #4ade80)" />
				<circle cx="32" cy="32" r="3" fill="#15803d" />
				<circle cx="32" cy="32" r="1.5" fill="#86efac" />
			</g>

		{:else if normalizedRank === 'commodore'}
			<!-- ── TIER 5: COMMODORE (1 Large Commodore Star & Fortified Amethyst Shield - NO ARROWS) ── -->
			<g>
				<!-- Symmetrical Fortified Fortress Shield -->
				<polygon points="32,4 56,14 54,46 32,60 10,46 8,14" fill="rgba(168, 85, 247, 0.12)" stroke="#a855f7" stroke-width="1.5" />
				
				<!-- Inner Inset Shield Plate -->
				<polygon points="32,10 48,18 46,42 32,53 18,42 16,18" fill="#1b0c30" stroke="url(#rk-t5)" stroke-width="1.5" />

				<!-- Solitary Symmetrical 5-Point Commodore Star -->
				<polygon points="32,14 37,25 49,25 39.5,33 43,45 32,37 21,45 24.5,33 15,25 27,25" fill="url(#rk-t5)" stroke="#ffffff" stroke-width="1" filter="drop-shadow(0 0 8px #c084fc)" />
				<!-- Inner Crystalline Star Facets -->
				<polygon points="32,21 35,27 43,27 36.5,32 39,40 32,35 25,40 27.5,32 21,27 29,27" fill="#ffffff" />
				<circle cx="32" cy="31" r="2.5" fill="#6b21a8" />
				<circle cx="32" cy="31" r="1" fill="#ffffff" />
			</g>

		{:else if normalizedRank === 'admiral'}
			<!-- ── TIER 6: ADMIRAL (Dual Golden Stars & Golden Admiralty Starburst - NO ARROWS) ── -->
			<g>
				<!-- Symmetrical Concentric Admiralty Reticle -->
				<circle cx="32" cy="32" r="26" stroke="url(#rk-t6)" stroke-width="1.5" stroke-dasharray="6 3" opacity="0.6" />
				<circle cx="32" cy="32" r="20" fill="rgba(234, 179, 8, 0.08)" stroke="url(#rk-t6)" stroke-width="1" />

				<!-- Main 8-Point Golden Admiral Starburst -->
				<polygon points="32,10 36,22 48,16 42,28 54,32 42,36 48,48 36,42 32,54 28,42 16,48 22,36 10,32 22,28 16,16 28,22" fill="url(#rk-t6)" stroke="#ffffff" stroke-width="1" filter="drop-shadow(0 0 8px #facc15)" />

				<!-- 2 Symmetrical Command Stars (Left & Right Pair) -->
				<!-- Left Star -->
				<polygon points="17,29 18.5,31.5 21.5,31.5 19,33.5 20,36.5 17,34.5 14,36.5 15,33.5 12.5,31.5 15.5,31.5" fill="#ffffff" filter="drop-shadow(0 0 3px #fef08a)" />
				<!-- Right Star -->
				<polygon points="47,29 48.5,31.5 51.5,31.5 49,33.5 50,36.5 47,34.5 44,36.5 45,33.5 42.5,31.5 45.5,31.5" fill="#ffffff" filter="drop-shadow(0 0 3px #fef08a)" />

				<!-- Golden Command Core Nexus -->
				<circle cx="32" cy="32" r="7" fill="#451a03" stroke="#ffffff" stroke-width="1.5" />
				<polygon points="32,27 34,31 38,32 34,33 32,37 30,33 26,32 30,31" fill="#fef08a" />
			</g>

		{:else if normalizedRank === 'fleetadmiral'}
			<!-- ── TIER 7: FLEET ADMIRAL (Crossed War Sabres & 4-Star Ruby Nova - NO ARROWS) ── -->
			<g>
				<!-- Symmetrical Predatory Warframe Chassis -->
				<polygon points="32,4 58,14 54,48 32,60 10,48 6,14" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" stroke-width="1.5" />

				<!-- Symmetrical Crossed Battle Sabres -->
				<line x1="16" y1="16" x2="48" y2="48" stroke="#fecaca" stroke-width="2.5" stroke-linecap="round" />
				<line x1="48" y1="16" x2="16" y2="48" stroke="#fecaca" stroke-width="2.5" stroke-linecap="round" />

				<!-- 4 Symmetrical Cardinal Fleet Stars -->
				<!-- Top Star -->
				<polygon points="32,8 34,13 39,13 35,16 36.5,21 32,18 27.5,21 29,16 25,13 30,13" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />
				<!-- Bottom Star -->
				<polygon points="32,43 34,48 39,48 35,51 36.5,56 32,53 27.5,56 29,51 25,48 30,48" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />
				<!-- Left Star -->
				<polygon points="14,26 16,31 21,31 17,34 18.5,39 14,36 9.5,39 11,34 7,31 12,31" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />
				<!-- Right Star -->
				<polygon points="50,26 52,31 57,31 53,34 54.5,39 50,36 45.5,39 47,34 43,31 48,31" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />

				<!-- Central High-Intensity White-Hot Ruby Nova Core -->
				<polygon points="32,22 35.5,28 42,26 38,32 44,37 36.5,36 35.5,43 32,38 28.5,43 27.5,36 20,37 26,32 22,26 28.5,28" fill="url(#rk-t7)" stroke="#ffffff" stroke-width="1" filter="drop-shadow(0 0 8px #f87171)" />
				<circle cx="32" cy="32" r="3.5" fill="#ffffff" />
				<circle cx="32" cy="32" r="2" fill="#ef4444" />
			</g>

		{:else}
			<!-- ── TIER 8: GRAND ADMIRAL (Imperial Solar Eagle & 5-Star Celestial Crown - NO ARROWS) ── -->
			<g>
				<!-- Symmetrical Swept Imperial Solar Eagle Wings Frame -->
				<path d="M32 16 C12 8, 2 22, 2 38 C14 42, 24 36, 32 50 C40 36, 50 42, 62 38 C62 22, 52 8, 32 16 Z" fill="rgba(249, 115, 22, 0.15)" stroke="url(#rk-t8)" stroke-width="1.5" />
				
				<!-- Symmetrical Layered Golden Eagle Wing Feathers -->
				<path d="M8 26 C18 28, 26 32, 30 42" stroke="url(#rk-t8)" stroke-width="2" fill="none" />
				<path d="M56 26 C46 28, 38 32, 34 42" stroke="url(#rk-t8)" stroke-width="2" fill="none" />

				<!-- Top Symmetrical Imperial 5-Star Crown Arc -->
				<!-- Star 1 (Far Left) -->
				<polygon points="12,12 13.5,15 17,15 14,17 15,20 12,18 9,20 10,17 7,15 10.5,15" fill="url(#rk-t8-crown)" />
				<!-- Star 2 -->
				<polygon points="22,7 23.5,10 27,10 24,12 25,15 22,13 19,15 20,12 17,10 20.5,10" fill="url(#rk-t8-crown)" />
				<!-- Star 3 (Apex Center) -->
				<polygon points="32,2 34.5,7 40,7 35.5,10 37.5,15 32,12 26.5,15 28.5,10 24,7 29.5,7" fill="#ffffff" filter="drop-shadow(0 0 6px #fde047)" />
				<!-- Star 4 -->
				<polygon points="42,7 43.5,10 47,10 44,12 45,15 42,13 39,15 40,12 37,10 40.5,10" fill="url(#rk-t8-crown)" />
				<!-- Star 5 (Far Right) -->
				<polygon points="52,12 53.5,15 57,15 54,17 55,20 52,18 49,20 50,17 47,15 50.5,15" fill="url(#rk-t8-crown)" />

				<!-- Central Radiant Sovereign Solar Starburst Core -->
				<polygon points="32,20 35.5,27 44,24 39.5,31 47,38 38,37 37,46 32,39 27,46 26,37 17,38 24.5,31 20,24 28.5,27" fill="url(#rk-t8)" stroke="#ffffff" stroke-width="1.2" filter="drop-shadow(0 0 10px #fbbf24)" />
				
				<!-- Blinding White Solar Nexus Center -->
				<polygon points="32,25 34.5,30 39,31 35.5,34 36.5,38 32,35.5 27.5,38 28.5,34 25,31 29.5,30" fill="#ffffff" />
				<circle cx="32" cy="33" r="2.5" fill="#ea580c" />
				<circle cx="32" cy="33" r="1" fill="#ffffff" />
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
