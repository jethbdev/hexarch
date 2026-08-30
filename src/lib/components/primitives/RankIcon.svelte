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
			<!-- Ensign Gradients -->
			<linearGradient id="grad-ensign-l" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#cbd5e1" />
				<stop offset="100%" stop-color="#94a3b8" />
			</linearGradient>
			<linearGradient id="grad-ensign-r" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#94a3b8" />
				<stop offset="100%" stop-color="#475569" />
			</linearGradient>

			<!-- Lieutenant Gradients -->
			<linearGradient id="grad-lt-1" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#7dd3fc" />
				<stop offset="100%" stop-color="#0284c7" />
			</linearGradient>
			<linearGradient id="grad-lt-2" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#38bdf8" />
				<stop offset="100%" stop-color="#0369a1" />
			</linearGradient>

			<!-- Commander Gradients -->
			<linearGradient id="grad-cmd-core" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#67e8f9" />
				<stop offset="100%" stop-color="#0891b2" />
			</linearGradient>

			<!-- Captain Gradients -->
			<linearGradient id="grad-cpt-main" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#86efac" />
				<stop offset="100%" stop-color="#15803d" />
			</linearGradient>
			<linearGradient id="grad-cpt-gold" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#fef08a" />
				<stop offset="100%" stop-color="#ca8a04" />
			</linearGradient>

			<!-- Commodore Gradients -->
			<linearGradient id="grad-cmdre-shld" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#d8b4fe" />
				<stop offset="100%" stop-color="#6b21a8" />
			</linearGradient>
			<linearGradient id="grad-gold" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#fde047" />
				<stop offset="100%" stop-color="#b45309" />
			</linearGradient>

			<!-- Admiral Gradients -->
			<linearGradient id="grad-adm-star" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#fef08a" />
				<stop offset="50%" stop-color="#eab308" />
				<stop offset="100%" stop-color="#854d0e" />
			</linearGradient>

			<!-- Fleet Admiral Gradients -->
			<linearGradient id="grad-fa-red" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#fca5a5" />
				<stop offset="50%" stop-color="#ef4444" />
				<stop offset="100%" stop-color="#991b1b" />
			</linearGradient>

			<!-- Grand Admiral Gradients -->
			<linearGradient id="grad-ga-gold" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#fffbeb" />
				<stop offset="30%" stop-color="#fbbf24" />
				<stop offset="100%" stop-color="#c2410c" />
			</linearGradient>
			<linearGradient id="grad-ga-orange" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#fdba74" />
				<stop offset="100%" stop-color="#c2410c" />
			</linearGradient>
		</defs>

		{#if normalizedRank === 'ensign'}
			<!-- ── ENSIGN (Tier 1): Tactical Chevron with Precision Facets ── -->
			<g>
				<!-- Outer Background Shield -->
				<polygon points="32,6 54,18 54,40 32,58 10,40 10,18" fill="rgba(148, 163, 184, 0.08)" stroke="#475569" stroke-width="1.5" />
				
				<!-- Left Facet Chevron -->
				<polygon points="32,14 32,26 18,36 18,24" fill="url(#grad-ensign-l)" />
				<!-- Right Facet Chevron -->
				<polygon points="32,14 32,26 46,36 46,24" fill="url(#grad-ensign-r)" />

				<!-- Lower Pip Diamond -->
				<polygon points="32,40 38,46 32,52 26,46" fill="url(#grad-ensign-l)" stroke="#64748b" stroke-width="1" />
				<circle cx="32" cy="46" r="2" fill="#38bdf8" />
			</g>

		{:else if normalizedRank === 'lieutenant'}
			<!-- ── LIEUTENANT (Tier 2): Dual Interlocking Stepped Chevrons ── -->
			<g>
				<!-- Background Aegis Grid -->
				<polygon points="32,4 56,16 56,42 32,60 8,42 8,16" fill="rgba(56, 189, 248, 0.08)" stroke="#0369a1" stroke-width="1.5" />
				
				<!-- Top Chevron -->
				<polygon points="32,10 50,22 44,27 32,18 20,27 14,22" fill="url(#grad-lt-1)" stroke="#38bdf8" stroke-width="1" />
				
				<!-- Bottom Chevron -->
				<polygon points="32,24 50,36 44,41 32,32 20,41 14,36" fill="url(#grad-lt-2)" stroke="#0284c7" stroke-width="1" />

				<!-- Center Core Diamond -->
				<polygon points="32,38 37,44 32,50 27,44" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1" />
				<circle cx="32" cy="44" r="1.5" fill="#0284c7" />
			</g>

		{:else if normalizedRank === 'commander'}
			<!-- ── COMMANDER (Tier 3): Triple Swept Delta Armor Wings & Core Star ── -->
			<g>
				<!-- Outer Shield Contour -->
				<polygon points="32,3 58,16 58,40 32,61 6,40 6,16" fill="rgba(6, 182, 212, 0.1)" stroke="#0e7490" stroke-width="1.5" />

				<!-- Top Tier Chevron -->
				<polygon points="32,8 52,20 46,24 32,15 18,24 12,20" fill="url(#grad-cmd-core)" />
				<!-- Middle Tier Chevron -->
				<polygon points="32,20 52,32 46,36 32,27 18,36 12,32" fill="url(#grad-cmd-core)" opacity="0.85" />
				<!-- Lower Tier Chevron -->
				<polygon points="32,32 52,44 46,48 32,39 18,48 12,44" fill="url(#grad-cmd-core)" opacity="0.7" />

				<!-- Central 4-Point Officer Diamond Star -->
				<polygon points="32,22 35,27 40,29 35,31 32,36 29,31 24,29 29,27" fill="#ffffff" filter="drop-shadow(0 0 4px #22d3ee)" />
			</g>

		{:else if normalizedRank === 'captain'}
			<!-- ── CAPTAIN (Tier 4): Crossed Naval Anchors & Officer Star Crest ── -->
			<g>
				<!-- Heavy Armor Hexagon -->
				<polygon points="32,4 57,17 57,47 32,60 7,47 7,17" fill="rgba(34, 197, 94, 0.1)" stroke="#15803d" stroke-width="1.5" />
				
				<!-- Dual Crossed Battle Anchor Blades -->
				<path d="M14 44 C20 52, 44 52, 50 44 L46 40 C42 46, 22 46, 18 40 Z" fill="url(#grad-cpt-main)" />
				<line x1="32" y1="16" x2="32" y2="48" stroke="url(#grad-cpt-main)" stroke-width="3.5" stroke-linecap="round" />
				<line x1="20" y1="26" x2="44" y2="26" stroke="url(#grad-cpt-main)" stroke-width="3" stroke-linecap="round" />

				<!-- Upper Dual Chevron Vanes -->
				<polygon points="32,8 48,18 43,22 32,15 21,22 16,18" fill="url(#grad-cpt-main)" />

				<!-- Brilliant 4-Point Officer Star -->
				<polygon points="32,18 36,25 43,26 36,29 32,36 28,29 21,26 28,25" fill="#f0fdf4" stroke="#22c55e" stroke-width="1" />
				<circle cx="32" cy="27" r="2" fill="#22c55e" />
			</g>

		{:else if normalizedRank === 'commodore'}
			<!-- ── COMMODORE (Tier 5): Royal Amethyst Aegis & Golden Command Crest ── -->
			<g>
				<!-- Shield Backplate -->
				<path d="M32 4 L56 12 L56 36 C56 48, 32 60, 32 60 C32 60, 8 48, 8 36 L8 12 Z" fill="url(#grad-cmdre-shld)" stroke="#a855f7" stroke-width="1.5" />
				
				<!-- Inner Shield Inset -->
				<path d="M32 9 L51 16 L51 35 C51 44, 32 54, 32 54 C32 54, 13 44, 13 35 L13 16 Z" fill="#1e1035" stroke="url(#grad-gold)" stroke-width="1.5" />

				<!-- Gold Flanking Laurels -->
				<path d="M17 38 C15 30, 18 20, 24 16 C22 22, 22 30, 25 36 Z" fill="url(#grad-gold)" />
				<path d="M47 38 C49 30, 46 20, 40 16 C42 22, 42 30, 39 36 Z" fill="url(#grad-gold)" />

				<!-- Central 5-Point Golden Star -->
				<polygon points="32,18 35.5,27 45,27 37.5,32.5 40.5,41.5 32,36 23.5,41.5 26.5,32.5 19,27 28.5,27" fill="url(#grad-gold)" stroke="#ffffff" stroke-width="0.75" />
				<circle cx="32" cy="31" r="2.5" fill="#ffffff" />
			</g>

		{:else if normalizedRank === 'admiral'}
			<!-- ── ADMIRAL (Tier 6): Golden Solar Starburst & Admiralty Anchors ── -->
			<g>
				<!-- Concentric Orbital Reticle -->
				<circle cx="32" cy="32" r="28" stroke="url(#grad-adm-star)" stroke-width="1.5" stroke-dasharray="6 3" opacity="0.6" />
				<circle cx="32" cy="32" r="24" fill="rgba(234, 179, 8, 0.08)" stroke="url(#grad-adm-star)" stroke-width="1" />

				<!-- 8-Point Faceted Golden Starburst -->
				<!-- Cardinal Points -->
				<polygon points="32,6 36,24 54,24 39,34 45,52 32,41 19,52 25,34 10,24 28,24" fill="url(#grad-adm-star)" />
				<!-- Diagonal Interlocking Points -->
				<polygon points="32,12 37,27 50,18 41,31 52,44 37,39 32,54 27,39 12,44 23,31 14,18 27,27" fill="url(#grad-gold)" opacity="0.9" />

				<!-- Central Admiralty Command Core -->
				<circle cx="32" cy="32" r="8" fill="#451a03" stroke="url(#grad-gold)" stroke-width="1.5" />
				<polygon points="32,27 34,31 38,32 34,33 32,37 30,33 26,32 30,31" fill="#ffffff" />
			</g>

		{:else if normalizedRank === 'fleetadmiral'}
			<!-- ── FLEET ADMIRAL (Tier 7): Ruby Starburst & Cardinal Tactical Nodes ── -->
			<g>
				<!-- 4 Cardinal Orbital Tactical Pips -->
				<circle cx="32" cy="3" r="3" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
				<circle cx="61" cy="32" r="3" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
				<circle cx="32" cy="61" r="3" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
				<circle cx="3" cy="32" r="3" fill="#ef4444" stroke="#ffffff" stroke-width="1" />

				<!-- Connecting Cardinal Laser Reticles -->
				<line x1="32" y1="6" x2="32" y2="58" stroke="#ef4444" stroke-width="1" stroke-dasharray="2 2" opacity="0.5" />
				<line x1="6" y1="32" x2="58" y2="32" stroke="#ef4444" stroke-width="1" stroke-dasharray="2 2" opacity="0.5" />

				<!-- Outer Heavy 8-Point Crimson Star -->
				<polygon points="32,7 38,23 57,17 44,32 57,47 38,41 32,57 26,41 7,47 20,32 7,17 26,23" fill="url(#grad-fa-red)" stroke="#fca5a5" stroke-width="1.5" />

				<!-- Inner White-Hot Star Core -->
				<polygon points="32,16 35,26 46,23 38,32 46,41 35,38 32,48 29,38 18,41 26,32 18,23 29,26" fill="#ffffff" />
				<circle cx="32" cy="32" r="4" fill="#ef4444" />
			</g>

		{:else}
			<!-- ── GRAND ADMIRAL (Tier 8): Supreme Imperial Solar Crest & Wings ── -->
			<g>
				<!-- Majestic Swept Imperial Eagle Wings -->
				<path d="M32 18 C14 10, 2 24, 2 38 C14 42, 24 36, 32 48 C40 36, 50 42, 62 38 C62 24, 50 10, 32 18 Z" fill="url(#grad-ga-orange)" stroke="url(#grad-ga-gold)" stroke-width="1.5" />
				
				<!-- Wing Feather Armor Ribs -->
				<path d="M10 28 C18 30, 26 34, 30 42" stroke="url(#grad-ga-gold)" stroke-width="1.5" fill="none" />
				<path d="M54 28 C46 30, 38 34, 34 42" stroke="url(#grad-ga-gold)" stroke-width="1.5" fill="none" />

				<!-- Top Imperial 5-Star Crown Arc -->
				<polygon points="16,10 18,14 22,14 19,16 20,20 16,18 12,20 13,16 10,14 14,14" fill="url(#grad-ga-gold)" />
				<polygon points="24,6 26,10 30,10 27,12 28,16 24,14 20,16 21,12 18,10 22,10" fill="url(#grad-ga-gold)" />
				<polygon points="32,3 34.5,8 39,8 35.5,10.5 37,15 32,12.5 27,15 28.5,10.5 25,8 29.5,8" fill="#ffffff" filter="drop-shadow(0 0 3px #fbbf24)" />
				<polygon points="40,6 42,10 46,10 43,12 44,16 40,14 36,16 37,12 34,10 38,10" fill="url(#grad-ga-gold)" />
				<polygon points="48,10 50,14 54,14 51,16 52,20 48,18 44,20 45,16 42,14 46,14" fill="url(#grad-ga-gold)" />

				<!-- Central Radiant Sunburst Core -->
				<polygon points="32,22 36,30 45,30 38,36 41,45 32,39 23,45 26,36 19,30 28,30" fill="url(#grad-ga-gold)" stroke="#ffffff" stroke-width="1" />
				<circle cx="32" cy="34" r="3.5" fill="#ffffff" />
				<polygon points="32,31 34,34 32,37 30,34" fill="#ea580c" />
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

	/* Precise Sizing Hierarchy */
	.size-xs { width: 16px; height: 16px; }
	.size-sm { width: 22px; height: 22px; }
	.size-md { width: 32px; height: 32px; }
	.size-lg { width: 48px; height: 48px; }
	.size-xl { width: 72px; height: 72px; }
</style>
