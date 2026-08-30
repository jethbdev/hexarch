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
			<!-- ── Metallic & Energy Gradients ── -->
			<!-- Tier 1: Ensign (Steel) -->
			<linearGradient id="rk-t1-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f1f5f9" /><stop offset="100%" stop-color="#94a3b8" /></linearGradient>
			<linearGradient id="rk-t1-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#64748b" /><stop offset="100%" stop-color="#334155" /></linearGradient>

			<!-- Tier 2: Lieutenant (Sky Blue) -->
			<linearGradient id="rk-t2-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bae6fd" /><stop offset="100%" stop-color="#38bdf8" /></linearGradient>
			<linearGradient id="rk-t2-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7" /><stop offset="100%" stop-color="#0369a1" /></linearGradient>

			<!-- Tier 3: Commander (Cyan) -->
			<linearGradient id="rk-t3-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a5f3fc" /><stop offset="100%" stop-color="#06b6d4" /></linearGradient>
			<linearGradient id="rk-t3-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0891b2" /><stop offset="100%" stop-color="#155e75" /></linearGradient>

			<!-- Tier 4: Captain (Emerald & Gold) -->
			<linearGradient id="rk-t4-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bbf7d0" /><stop offset="100%" stop-color="#22c55e" /></linearGradient>
			<linearGradient id="rk-t4-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#16a34a" /><stop offset="100%" stop-color="#14532d" /></linearGradient>
			<linearGradient id="rk-t4-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a" /><stop offset="100%" stop-color="#ca8a04" /></linearGradient>

			<!-- Tier 5: Commodore (Royal Amethyst) -->
			<linearGradient id="rk-t5-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e9d5ff" /><stop offset="100%" stop-color="#a855f7" /></linearGradient>
			<linearGradient id="rk-t5-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7e22ce" /><stop offset="100%" stop-color="#3b0764" /></linearGradient>

			<!-- Tier 6: Admiral (Golden Amber) -->
			<linearGradient id="rk-t6-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a" /><stop offset="100%" stop-color="#eab308" /></linearGradient>
			<linearGradient id="rk-t6-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ca8a04" /><stop offset="100%" stop-color="#713f12" /></linearGradient>

			<!-- Tier 7: Fleet Admiral (Ruby Crimson) -->
			<linearGradient id="rk-t7-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fecaca" /><stop offset="100%" stop-color="#ef4444" /></linearGradient>
			<linearGradient id="rk-t7-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b91c1c" /><stop offset="100%" stop-color="#450a0a" /></linearGradient>

			<!-- Tier 8: Grand Admiral (Solar Platinum & Imperial Gold) -->
			<linearGradient id="rk-t8-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbeb" /><stop offset="40%" stop-color="#fbbf24" /><stop offset="100%" stop-color="#f97316" /></linearGradient>
			<linearGradient id="rk-t8-sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ea580c" /><stop offset="100%" stop-color="#7c2d12" /></linearGradient>
			<linearGradient id="rk-t8-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff" /><stop offset="50%" stop-color="#fde047" /><stop offset="100%" stop-color="#d97706" /></linearGradient>
		</defs>

		{#if normalizedRank === 'ensign'}
			<!-- ── TIER 1: ENSIGN (Single Chevron Arrow Stripe + Pip) ── -->
			<g>
				<polygon points="32,6 52,17 52,39 32,57 12,39 12,17" fill="rgba(148, 163, 184, 0.08)" stroke="#475569" stroke-width="1.5" />
				<!-- 1st Chevron Arrow -->
				<polygon points="32,15 32,27 18,36 18,24" fill="url(#rk-t1-hi)" />
				<polygon points="32,15 32,27 46,36 46,24" fill="url(#rk-t1-sh)" />
				<!-- Tactical Core Pip -->
				<polygon points="32,41 37,46 32,51 27,46" fill="url(#rk-t1-hi)" stroke="#64748b" stroke-width="1" />
				<circle cx="32" cy="46" r="1.5" fill="#38bdf8" />
			</g>

		{:else if normalizedRank === 'lieutenant'}
			<!-- ── TIER 2: LIEUTENANT (Dual Chevron Arrow Stripes) ── -->
			<g>
				<polygon points="32,5 54,16 54,41 32,59 10,41 10,16" fill="rgba(56, 189, 248, 0.08)" stroke="#0369a1" stroke-width="1.5" />
				<!-- 1st Chevron Arrow -->
				<polygon points="32,12 32,21 16,30 16,21" fill="url(#rk-t2-hi)" />
				<polygon points="32,12 32,21 48,30 48,21" fill="url(#rk-t2-sh)" />
				<!-- 2nd Chevron Arrow -->
				<polygon points="32,24 32,33 16,42 16,33" fill="url(#rk-t2-hi)" />
				<polygon points="32,24 32,33 48,42 48,33" fill="url(#rk-t2-sh)" />
				<!-- Diamond Nexus Core -->
				<polygon points="32,38 38,44 32,50 26,44" fill="#ffffff" stroke="#38bdf8" stroke-width="1" />
				<circle cx="32" cy="44" r="1.5" fill="#0284c7" />
			</g>

		{:else if normalizedRank === 'commander'}
			<!-- ── TIER 3: COMMANDER (Triple Chevron Arrow Stripes - Final Chevron Tier) ── -->
			<g>
				<polygon points="32,4 56,16 56,43 32,60 8,43 8,16" fill="rgba(6, 182, 212, 0.08)" stroke="#0891b2" stroke-width="1.5" />
				<!-- Flanking Stabilizers -->
				<polygon points="6,20 12,17 12,38 6,34" fill="url(#rk-t3-sh)" opacity="0.8" />
				<polygon points="58,20 52,17 52,38 58,34" fill="url(#rk-t3-hi)" opacity="0.8" />
				<!-- 1st Chevron Arrow -->
				<polygon points="32,10 32,18 16,27 16,19" fill="url(#rk-t3-hi)" />
				<polygon points="32,10 32,18 48,27 48,19" fill="url(#rk-t3-sh)" />
				<!-- 2nd Chevron Arrow -->
				<polygon points="32,20 32,28 16,37 16,29" fill="url(#rk-t3-hi)" />
				<polygon points="32,20 32,28 48,37 48,29" fill="url(#rk-t3-sh)" />
				<!-- 3rd Chevron Arrow -->
				<polygon points="32,30 32,38 16,47 16,39" fill="url(#rk-t3-hi)" />
				<polygon points="32,30 32,38 48,47 48,39" fill="url(#rk-t3-sh)" />
				<!-- Commander Core Pip -->
				<polygon points="32,42 36,46 32,50 28,46" fill="#ffffff" filter="drop-shadow(0 0 4px #22d3ee)" />
			</g>

		{:else if normalizedRank === 'captain'}
			<!-- ── TIER 4: CAPTAIN (Crossed Naval Battle Anchors & Captain Star - NO ARROWS) ── -->
			<g>
				<!-- Heavy Armor Hexagon -->
				<polygon points="32,4 58,16 58,48 32,60 6,48 6,16" fill="rgba(34, 197, 94, 0.1)" stroke="#16a34a" stroke-width="1.5" />
				<circle cx="32" cy="32" r="22" stroke="url(#rk-t4-sh)" stroke-width="1.5" stroke-dasharray="4 2" opacity="0.5" />

				<!-- Diagonal Crossed Heavy Anchor Shanks -->
				<line x1="16" y1="16" x2="48" y2="48" stroke="url(#rk-t4-hi)" stroke-width="4" stroke-linecap="round" />
				<line x1="48" y1="16" x2="16" y2="48" stroke="url(#rk-t4-hi)" stroke-width="4" stroke-linecap="round" />
				
				<!-- Anchor Flukes -->
				<path d="M12 40 C14 52, 26 52, 28 44" stroke="url(#rk-t4-hi)" stroke-width="3" stroke-linecap="round" fill="none" />
				<path d="M52 40 C50 52, 38 52, 36 44" stroke="url(#rk-t4-hi)" stroke-width="3" stroke-linecap="round" fill="none" />
				
				<!-- Anchor Rings -->
				<circle cx="16" cy="16" r="4" stroke="url(#rk-t4-gold)" stroke-width="2" fill="none" />
				<circle cx="48" cy="16" r="4" stroke="url(#rk-t4-gold)" stroke-width="2" fill="none" />

				<!-- Central Brilliant 4-Point Captain's Star -->
				<polygon points="32,16 36,27 48,27 38,34 42,45 32,38 22,45 26,34 16,27 28,27" fill="#ffffff" stroke="#22c55e" stroke-width="1.2" filter="drop-shadow(0 0 6px #4ade80)" />
				<circle cx="32" cy="32" r="3" fill="#15803d" />
				<circle cx="32" cy="32" r="1.5" fill="#86efac" />
			</g>

		{:else if normalizedRank === 'commodore'}
			<!-- ── TIER 5: COMMODORE (1 Large Commodore Star & Fortified Amethyst Shield - NO ARROWS) ── -->
			<g>
				<!-- Heavy Swept Fortress Shield Chassis -->
				<polygon points="32,3 58,13 54,47 32,61 10,47 6,13" fill="rgba(168, 85, 247, 0.12)" stroke="#7e22ce" stroke-width="1.5" />
				<!-- Side Wing Plates -->
				<polygon points="4,16 12,12 12,46 4,40" fill="url(#rk-t5-sh)" />
				<polygon points="60,16 52,12 52,46 60,40" fill="url(#rk-t5-hi)" />

				<!-- Inner Inset Shield Plate -->
				<polygon points="32,9 50,17 47,43 32,53 17,43 14,17" fill="#1b0c30" stroke="url(#rk-t5-hi)" stroke-width="1.5" />

				<!-- Solitary Large Faceted 5-Point Commodore Star -->
				<polygon points="32,13 37,25 49,25 39.5,33 43,45 32,37 21,45 24.5,33 15,25 27,25" fill="url(#rk-t5-hi)" stroke="#ffffff" stroke-width="1" filter="drop-shadow(0 0 8px #c084fc)" />
				<!-- Inner Crystalline Star Facets -->
				<polygon points="32,20 35,27 43,27 36.5,32 39,40 32,35 25,40 27.5,32 21,27 29,27" fill="#ffffff" />
				<circle cx="32" cy="31" r="3" fill="#7e22ce" />
				<circle cx="32" cy="31" r="1.5" fill="#e9d5ff" />
			</g>

		{:else if normalizedRank === 'admiral'}
			<!-- ── TIER 6: ADMIRAL (Dual Golden Stars & Golden Admiralty Starburst - NO ARROWS) ── -->
			<g>
				<!-- Concentric Admiralty Reticle -->
				<circle cx="32" cy="32" r="28" stroke="url(#rk-t6-hi)" stroke-width="1.5" stroke-dasharray="6 3" opacity="0.6" />
				<circle cx="32" cy="32" r="22" fill="rgba(234, 179, 8, 0.08)" stroke="url(#rk-t6-sh)" stroke-width="1" />

				<!-- Side Mantle Vanes -->
				<polygon points="2,14 10,10 10,48 2,42" fill="url(#rk-t6-sh)" />
				<polygon points="62,14 54,10 54,48 62,42" fill="url(#rk-t6-hi)" />

				<!-- Main 8-Point Golden Admiral Starburst -->
				<polygon points="32,10 36,22 48,16 42,28 54,32 42,36 48,48 36,42 32,54 28,42 16,48 22,36 10,32 22,28 16,16 28,22" fill="url(#rk-t6-hi)" stroke="#ffffff" stroke-width="1" filter="drop-shadow(0 0 8px #facc15)" />

				<!-- 2 Command Stars (Flanking Pair) -->
				<!-- Left Star -->
				<polygon points="18,28 20,31 23,31 20.5,33 21.5,36 18,34 14.5,36 15.5,33 13,31 16,31" fill="#ffffff" filter="drop-shadow(0 0 3px #fef08a)" />
				<!-- Right Star -->
				<polygon points="46,28 48,31 51,31 48.5,33 49.5,36 46,34 42.5,36 43.5,33 41,31 44,31" fill="#ffffff" filter="drop-shadow(0 0 3px #fef08a)" />

				<!-- Golden Command Core Nexus -->
				<circle cx="32" cy="32" r="7" fill="#451a03" stroke="#ffffff" stroke-width="1.5" />
				<polygon points="32,27 34,31 38,32 34,33 32,37 30,33 26,32 30,31" fill="#fef08a" />
			</g>

		{:else if normalizedRank === 'fleetadmiral'}
			<!-- ── TIER 7: FLEET ADMIRAL (Crossed War Sabres & 4-Star Ruby Nova - NO ARROWS) ── -->
			<g>
				<!-- Swept Predatory Warframe Chassis -->
				<polygon points="32,2 62,13 56,49 32,62 8,49 2,13" fill="rgba(239, 68, 68, 0.12)" stroke="#b91c1c" stroke-width="1.5" />
				<!-- Dual Razor Wings -->
				<polygon points="0,15 10,9 10,50 0,44" fill="url(#rk-t7-sh)" />
				<polygon points="64,15 54,9 54,50 64,44" fill="url(#rk-t7-hi)" />

				<!-- Crossed Admiralty Battle Sabres / Tridents -->
				<line x1="14" y1="14" x2="50" y2="50" stroke="#fca5a5" stroke-width="3" stroke-linecap="round" />
				<line x1="50" y1="14" x2="14" y2="50" stroke="#fca5a5" stroke-width="3" stroke-linecap="round" />

				<!-- 4 Cardinal Fleet Command Stars -->
				<!-- Top Star -->
				<polygon points="32,8 34,13 39,13 35,16 36.5,21 32,18 27.5,21 29,16 25,13 30,13" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />
				<!-- Bottom Star -->
				<polygon points="32,43 34,48 39,48 35,51 36.5,56 32,53 27.5,56 29,51 25,48 30,48" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />
				<!-- Left Star -->
				<polygon points="14,26 16,31 21,31 17,34 18.5,39 14,36 9.5,39 11,34 7,31 12,31" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />
				<!-- Right Star -->
				<polygon points="50,26 52,31 57,31 53,34 54.5,39 50,36 45.5,39 47,34 43,31 48,31" fill="#ffffff" filter="drop-shadow(0 0 4px #ef4444)" />

				<!-- Central High-Intensity White-Hot Ruby Nova Core -->
				<polygon points="32,20 36,28 44,25 39,32 46,38 37,37 36,44 32,39 28,44 27,37 18,38 25,32 20,25 28,28" fill="url(#rk-t7-hi)" stroke="#ffffff" stroke-width="1.2" filter="drop-shadow(0 0 8px #f87171)" />
				<circle cx="32" cy="32" r="4.5" fill="#ffffff" />
				<circle cx="32" cy="32" r="2.5" fill="#ef4444" />
			</g>

		{:else}
			<!-- ── TIER 8: GRAND ADMIRAL (Imperial Solar Eagle & 5-Star Celestial Crown - NO ARROWS) ── -->
			<g>
				<!-- Swept Imperial Solar Eagle Wings Frame -->
				<path d="M32 16 C12 8, 0 22, 0 38 C14 42, 24 36, 32 50 C40 36, 50 42, 64 38 C64 22, 52 8, 32 16 Z" fill="url(#rk-t8-sh)" stroke="url(#rk-t8-gold)" stroke-width="1.5" />
				
				<!-- Layered Golden Eagle Wing Feathers -->
				<path d="M8 26 C18 28, 26 32, 30 42" stroke="url(#rk-t8-hi)" stroke-width="2" fill="none" />
				<path d="M56 26 C46 28, 38 32, 34 42" stroke="url(#rk-t8-hi)" stroke-width="2" fill="none" />
				<path d="M14 20 C22 22, 28 26, 31 34" stroke="url(#rk-t8-gold)" stroke-width="1.5" fill="none" />
				<path d="M50 20 C42 22, 36 26, 33 34" stroke="url(#rk-t8-gold)" stroke-width="1.5" fill="none" />

				<!-- Top Imperial 5-Star Crown Arc -->
				<!-- Star 1 (Leftmost) -->
				<polygon points="12,12 13.5,15 17,15 14,17 15,20 12,18 9,20 10,17 7,15 10.5,15" fill="url(#rk-t8-gold)" />
				<!-- Star 2 -->
				<polygon points="22,7 23.5,10 27,10 24,12 25,15 22,13 19,15 20,12 17,10 20.5,10" fill="url(#rk-t8-gold)" />
				<!-- Star 3 (Apex Center Star) -->
				<polygon points="32,2 34.5,7 40,7 35.5,10 37.5,15 32,12 26.5,15 28.5,10 24,7 29.5,7" fill="#ffffff" filter="drop-shadow(0 0 6px #fde047)" />
				<!-- Star 4 -->
				<polygon points="42,7 43.5,10 47,10 44,12 45,15 42,13 39,15 40,12 37,10 40.5,10" fill="url(#rk-t8-gold)" />
				<!-- Star 5 (Rightmost) -->
				<polygon points="52,12 53.5,15 57,15 54,17 55,20 52,18 49,20 50,17 47,15 50.5,15" fill="url(#rk-t8-gold)" />

				<!-- Central Radiant Sovereign Solar Starburst Core -->
				<polygon points="32,20 35.5,27 44,24 39.5,31 47,38 38,37 37,46 32,39 27,46 26,37 17,38 24.5,31 20,24 28.5,27" fill="url(#rk-t8-hi)" stroke="#ffffff" stroke-width="1.2" filter="drop-shadow(0 0 10px #fbbf24)" />
				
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
