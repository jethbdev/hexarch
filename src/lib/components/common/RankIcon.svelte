<script lang="ts">
	export type RankTierKey =
		| 'initiate'
		| 'vanguard'
		| 'striker'
		| 'sentinel'
		| 'archon'
		| 'ascendant'
		| 'sovereign'
		| 'apex'
		| 'aspirant_apex'
		| 'tier1'
		| 'tier2'
		| 'tier3'
		| 'tier4'
		| 'tier5'
		| 'tier6'
		| 'tier7'
		| 'tier8'
		| 'ensign'
		| 'lieutenant'
		| 'commander'
		| 'captain'
		| 'commodore'
		| 'admiral'
		| 'fleetadmiral'
		| 'grandadmiral'
		| 'aspirant_grandmaster';

	interface Props {
		rank?: RankTierKey | string;
		size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
		showLabel?: boolean;
		class?: string;
	}

	let {
		rank = 'initiate',
		size = 'md',
		showLabel = false,
		class: className = ''
	}: Props = $props();

	const normalizedRank = $derived((rank || 'initiate').toLowerCase().replace(/[\s_-]+/g, ''));

	const sizeDimensions = $derived(
		{
			xs: { box: 'w-5 h-5' },
			sm: { box: 'w-7 h-7' },
			md: { box: 'w-10 h-10' },
			lg: { box: 'w-16 h-16' },
			xl: { box: 'w-24 h-24' }
		}[size] || { box: 'w-10 h-10' }
	);

	function getRankName(r: string) {
		switch (r) {
			case 'initiate':
			case 'ensign':
			case 'tier1':
				return 'INITIATE';
			case 'vanguard':
			case 'lieutenant':
			case 'tier2':
				return 'VANGUARD';
			case 'striker':
			case 'commander':
			case 'tier3':
				return 'STRIKER';
			case 'sentinel':
			case 'captain':
			case 'tier4':
				return 'SENTINEL';
			case 'archon':
			case 'commodore':
			case 'tier5':
				return 'ARCHON';
			case 'ascendant':
			case 'admiral':
			case 'tier6':
				return 'ASCENDANT';
			case 'sovereign':
			case 'fleetadmiral':
			case 'tier7':
				return 'SOVEREIGN';
			case 'apex':
			case 'aspirant_apex':
			case 'aspirantapex':
			case 'grandadmiral':
			case 'aspirant_grandmaster':
			case 'tier8':
			default:
				return 'APEX';
		}
	}
</script>

<div class="inline-flex items-center gap-1.5 select-none {className}">
	<div class="relative {sizeDimensions.box} shrink-0 drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
		{#if normalizedRank === 'initiate' || normalizedRank === 'ensign' || normalizedRank === 'tier1'}
			<!-- TIER 1: INITIATE -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t1-prism" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#5eead4" />
						<stop offset="50%" stop-color="#14b8a6" />
						<stop offset="100%" stop-color="#042f2e" />
					</linearGradient>
					<radialGradient id="t1-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.4" />
						<stop offset="100%" stop-color="#2dd4bf" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t1" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="2.5" flood-color="#2dd4bf" flood-opacity="0.7" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="22" fill="url(#t1-glow)" />
				<polygon points="32,6 52,18 52,46 32,58 12,46 12,18" stroke="#14b8a6" stroke-width="1.5" stroke-opacity="0.5" stroke-dasharray="4 2" />
				<polygon points="32,8 35,12 29,12" fill="#5eead4" />
				<polygon points="32,56 35,52 29,52" fill="#14b8a6" />
				<polygon points="32,14 48,26 32,50 16,26" fill="url(#t1-prism)" stroke="#5eead4" stroke-width="1.5" filter="url(#glow-t1)" />
				<polygon points="32,20 42,27 32,43 22,27" fill="#0f766e" />
				<polygon points="32,24 38,27 32,38 26,27" fill="#ccfbf1" />
				<circle cx="32" cy="27" r="2" fill="#ffffff" />
			</svg>
		{:else if normalizedRank === 'vanguard' || normalizedRank === 'lieutenant' || normalizedRank === 'tier2'}
			<!-- TIER 2: VANGUARD -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t2-wing" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#7dd3fc" />
						<stop offset="60%" stop-color="#0284c7" />
						<stop offset="100%" stop-color="#082f49" />
					</linearGradient>
					<radialGradient id="t2-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.5" />
						<stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t2" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#38bdf8" flood-opacity="0.8" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="22" fill="url(#t2-glow)" />
				<circle cx="32" cy="32" r="25" stroke="#0284c7" stroke-width="1" stroke-dasharray="6 3" stroke-opacity="0.6" />
				<polygon points="14,20 4,12 10,34 22,26" fill="url(#t2-wing)" stroke="#7dd3fc" stroke-width="1" filter="url(#glow-t2)" />
				<polygon points="50,20 60,12 54,34 42,26" fill="url(#t2-wing)" stroke="#7dd3fc" stroke-width="1" filter="url(#glow-t2)" />
				<polygon points="16,32 6,36 12,48 20,40" fill="#0369a1" />
				<polygon points="48,32 58,36 52,48 44,40" fill="#0369a1" />
				<polygon points="32,10 48,25 32,54 16,25" fill="url(#t2-wing)" stroke="#bae6fd" stroke-width="1.5" />
				<polygon points="32,18 42,26 32,45 22,26" fill="#0c4a6e" />
				<polygon points="32,22 38,26 32,39 26,26" fill="#ffffff" filter="url(#glow-t2)" />
				<polygon points="32,25 35,27 32,33 29,27" fill="#38bdf8" />
			</svg>
		{:else if normalizedRank === 'striker' || normalizedRank === 'commander' || normalizedRank === 'tier3'}
			<!-- TIER 3: STRIKER -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t3-blade" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#a5b4fc" />
						<stop offset="50%" stop-color="#6366f1" />
						<stop offset="100%" stop-color="#1e1b4b" />
					</linearGradient>
					<radialGradient id="t3-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#6366f1" stop-opacity="0.55" />
						<stop offset="100%" stop-color="#6366f1" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t3" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#6366f1" flood-opacity="0.85" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="26" stroke="#818cf8" stroke-width="1" stroke-dasharray="6 3" opacity="0.7" />
				<circle cx="32" cy="32" r="22" fill="url(#t3-glow)" />
				<polygon points="32,4 37,18 32,20 27,18" fill="#c7d2fe" stroke="#818cf8" stroke-width="1" filter="url(#glow-t3)" />
				<polygon points="12,16 2,10 8,36 20,25" fill="url(#t3-blade)" stroke="#818cf8" stroke-width="1" filter="url(#glow-t3)" />
				<polygon points="10,34 2,40 10,49 18,40" fill="#4338ca" />
				<polygon points="52,16 62,10 56,36 44,25" fill="url(#t3-blade)" stroke="#818cf8" stroke-width="1" filter="url(#glow-t3)" />
				<polygon points="54,34 62,40 54,49 46,40" fill="#4338ca" />
				<polygon points="32,12 49,27 32,56 15,27" fill="url(#t3-blade)" stroke="#c7d2fe" stroke-width="1.5" />
				<polygon points="32,19 42,28 32,46 22,28" fill="#312e81" stroke="#818cf8" stroke-width="1" />
				<polygon points="32,23 38,28 32,40 26,28" fill="#ffffff" filter="url(#glow-t3)" />
				<circle cx="32" cy="28" r="2.5" fill="#6366f1" />
			</svg>
		{:else if normalizedRank === 'sentinel' || normalizedRank === 'captain' || normalizedRank === 'tier4'}
			<!-- TIER 4: SENTINEL -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t4-barrier" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#d8b4fe" />
						<stop offset="50%" stop-color="#a855f7" />
						<stop offset="100%" stop-color="#3b0764" />
					</linearGradient>
					<radialGradient id="t4-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#a855f7" stop-opacity="0.6" />
						<stop offset="100%" stop-color="#a855f7" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t4" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#a855f7" flood-opacity="0.9" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="27" stroke="#c084fc" stroke-width="2" stroke-dasharray="10 4" filter="url(#glow-t4)" />
				<circle cx="32" cy="32" r="23" fill="url(#t4-glow)" />
				<polygon points="14,14 4,6 8,24 20,18" fill="url(#t4-barrier)" stroke="#d8b4fe" stroke-width="1" filter="url(#glow-t4)" />
				<polygon points="50,14 60,6 56,24 44,18" fill="url(#t4-barrier)" stroke="#d8b4fe" stroke-width="1" filter="url(#glow-t4)" />
				<polygon points="14,50 4,58 8,40 20,46" fill="url(#t4-barrier)" stroke="#d8b4fe" stroke-width="1" />
				<polygon points="50,50 60,58 56,40 44,46" fill="url(#t4-barrier)" stroke="#d8b4fe" stroke-width="1" />
				<polygon points="32,8 52,26 32,56 12,26" fill="url(#t4-barrier)" stroke="#f3e8ff" stroke-width="2" />
				<polygon points="32,15 45,26 32,46 19,26" fill="#581c87" stroke="#c084fc" stroke-width="1.5" />
				<polygon points="32,21 39,26 32,39 25,26" fill="#ffffff" filter="url(#glow-t4)" />
				<polygon points="32,25 35,27 32,33 29,27" fill="#a855f7" />
			</svg>
		{:else if normalizedRank === 'archon' || normalizedRank === 'commodore' || normalizedRank === 'tier5'}
			<!-- TIER 5: ARCHON -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t5-corona" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#fda4af" />
						<stop offset="40%" stop-color="#f43f5e" />
						<stop offset="100%" stop-color="#4c0519" />
					</linearGradient>
					<radialGradient id="t5-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#f43f5e" stop-opacity="0.6" />
						<stop offset="100%" stop-color="#f43f5e" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t5" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#f43f5e" flood-opacity="0.9" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="27" stroke="#fb7185" stroke-width="1.5" stroke-opacity="0.8" />
				<circle cx="32" cy="32" r="23" stroke="#fda4af" stroke-width="1" stroke-dasharray="6 3" />
				<circle cx="32" cy="32" r="21" fill="url(#t5-glow)" />
				<polygon points="32,4 35,14 32,16 29,14" fill="#fff1f2" stroke="#fb7185" stroke-width="1" filter="url(#glow-t5)" />
				<polygon points="22,6 27,15 21,17 17,12" fill="#fda4af" />
				<polygon points="42,6 37,15 43,17 47,12" fill="#fda4af" />
				<polygon points="12,11 19,18 12,20" fill="#f43f5e" />
				<polygon points="52,11 45,18 52,20" fill="#f43f5e" />
				<polygon points="14,20 2,12 8,39 22,28" fill="url(#t5-corona)" stroke="#fecdd3" stroke-width="1.5" filter="url(#glow-t5)" />
				<polygon points="50,20 62,12 56,39 42,28" fill="url(#t5-corona)" stroke="#fecdd3" stroke-width="1.5" filter="url(#glow-t5)" />
				<polygon points="32,10 50,27 32,56 14,27" fill="url(#t5-corona)" stroke="#ffe4e6" stroke-width="2" />
				<polygon points="32,17 43,26 32,46 21,26" fill="#881337" stroke="#fb7185" stroke-width="1.5" />
				<polygon points="32,21 39,26 32,39 25,26" fill="#ffffff" filter="url(#glow-t5)" />
				<circle cx="32" cy="26" r="3" fill="#f43f5e" />
			</svg>
		{:else if normalizedRank === 'ascendant' || normalizedRank === 'admiral' || normalizedRank === 'tier6'}
			<!-- TIER 6: ASCENDANT -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t6-seraph" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#fef08a" />
						<stop offset="35%" stop-color="#facc15" />
						<stop offset="70%" stop-color="#ca8a04" />
						<stop offset="100%" stop-color="#422006" />
					</linearGradient>
					<radialGradient id="t6-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#facc15" stop-opacity="0.65" />
						<stop offset="100%" stop-color="#facc15" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t6" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#facc15" flood-opacity="0.95" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="27" stroke="#facc15" stroke-width="2" stroke-dasharray="8 3" filter="url(#glow-t6)" />
				<circle cx="32" cy="32" r="23" stroke="#fef08a" stroke-width="1" stroke-dasharray="4 2" />
				<circle cx="32" cy="32" r="21" fill="url(#t6-glow)" />
				<polygon points="12,16 3,7 10,35 24,25" fill="url(#t6-seraph)" stroke="#fef08a" stroke-width="1.5" filter="url(#glow-t6)" />
				<polygon points="52,16 61,7 54,35 40,25" fill="url(#t6-seraph)" stroke="#fef08a" stroke-width="1.5" filter="url(#glow-t6)" />
				<polygon points="14,37 5,49 15,53 24,41" fill="url(#t6-seraph)" stroke="#facc15" stroke-width="1" />
				<polygon points="50,37 59,49 49,53 40,41" fill="url(#t6-seraph)" stroke="#facc15" stroke-width="1" />
				<polygon points="32,3 36,13 32,16 28,13" fill="#ffffff" stroke="#facc15" stroke-width="1" filter="url(#glow-t6)" />
				<polygon points="21,5 26,14 20,16 16,12" fill="#fde047" />
				<polygon points="43,5 38,14 44,16 48,12" fill="#fde047" />
				<polygon points="32,8 52,26 32,56 12,26" fill="url(#t6-seraph)" stroke="#ffffff" stroke-width="2" />
				<polygon points="32,15 45,26 32,48 19,26" fill="#713f12" stroke="#facc15" stroke-width="1.5" />
				<polygon points="32,19 39,26 32,40 25,26" fill="#ffffff" filter="url(#glow-t6)" />
				<polygon points="32,23 35,26 32,35 29,26" fill="#facc15" />
			</svg>
		{:else if normalizedRank === 'sovereign' || normalizedRank === 'fleetadmiral' || normalizedRank === 'tier7'}
			<!-- TIER 7: SOVEREIGN -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="t7-nova" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#fca5a5" />
						<stop offset="30%" stop-color="#ef4444" />
						<stop offset="70%" stop-color="#b91c1c" />
						<stop offset="100%" stop-color="#450a0a" />
					</linearGradient>
					<radialGradient id="t7-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#ef4444" stop-opacity="0.7" />
						<stop offset="100%" stop-color="#ef4444" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-t7" x="-30%" y="-30%" width="160%" height="160%">
						<feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="#ef4444" flood-opacity="1" />
					</filter>
				</defs>
				<circle cx="32" cy="32" r="27" stroke="#ef4444" stroke-width="2" stroke-dasharray="10 3" filter="url(#glow-t7)" />
				<circle cx="32" cy="32" r="23" stroke="#fca5a5" stroke-width="1" stroke-dasharray="5 2" />
				<circle cx="32" cy="32" r="21" fill="url(#t7-glow)" />
				<polygon points="12,14 3,4 8,31 22,22" fill="url(#t7-nova)" stroke="#fee2e2" stroke-width="1.5" filter="url(#glow-t7)" />
				<polygon points="52,14 61,4 56,31 42,22" fill="url(#t7-nova)" stroke="#fee2e2" stroke-width="1.5" filter="url(#glow-t7)" />
				<polygon points="10,29 3,35 10,47 20,38" fill="url(#t7-nova)" stroke="#fca5a5" stroke-width="1" filter="url(#glow-t7)" />
				<polygon points="54,29 61,35 54,47 44,38" fill="url(#t7-nova)" stroke="#fca5a5" stroke-width="1" filter="url(#glow-t7)" />
				<polygon points="15,46 6,56 18,58 25,48" fill="#991b1b" stroke="#ef4444" stroke-width="1" />
				<polygon points="49,46 58,56 46,58 39,48" fill="#991b1b" stroke="#ef4444" stroke-width="1" />
				<polygon points="32,2 36,13 32,15 28,13" fill="#ffffff" stroke="#ef4444" stroke-width="1" filter="url(#glow-t7)" />
				<polygon points="20,4 25,14 19,16 15,11" fill="#f87171" />
				<polygon points="44,4 39,14 45,16 49,11" fill="#f87171" />
				<polygon points="32,8 54,26 32,58 10,26" fill="url(#t7-nova)" stroke="#ffffff" stroke-width="2" filter="url(#glow-t7)" />
				<polygon points="32,15 46,26 32,50 18,26" fill="#450a0a" stroke="#ef4444" stroke-width="1.5" />
				<polygon points="32,19 41,26 32,42 23,26" fill="#ffffff" filter="url(#glow-t7)" />
				<circle cx="32" cy="26" r="3" fill="#ef4444" />
			</svg>
		{:else}
			<!-- TIER 8: APEX -->
			<svg viewBox="-8 -8 80 80" class="w-full h-full overflow-visible" fill="none">
				<defs>
					<linearGradient id="apex-divine-gold" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#ffffff" />
						<stop offset="25%" stop-color="#fef08a" />
						<stop offset="55%" stop-color="#f59e0b" />
						<stop offset="85%" stop-color="#d97706" />
						<stop offset="100%" stop-color="#78350f" />
					</linearGradient>
					<linearGradient id="apex-amethyst" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stop-color="#fdf4ff" />
						<stop offset="35%" stop-color="#e879f9" />
						<stop offset="70%" stop-color="#a855f7" />
						<stop offset="100%" stop-color="#3b0764" />
					</linearGradient>
					<linearGradient id="apex-plat-edge" x1="0%" y1="0%" x2="0%" y2="100%">
						<stop offset="0%" stop-color="#ffffff" />
						<stop offset="60%" stop-color="#e2e8f0" />
						<stop offset="100%" stop-color="#94a3b8" />
					</linearGradient>
					<radialGradient id="apex-singularity-glow" cx="50%" cy="45%" r="55%">
						<stop offset="0%" stop-color="#ffffff" />
						<stop offset="30%" stop-color="#fde047" stop-opacity="0.9" />
						<stop offset="60%" stop-color="#c084fc" stop-opacity="0.6" />
						<stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
					</radialGradient>
					<filter id="glow-apex-distinct" x="-35%" y="-35%" width="170%" height="170%">
						<feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="#fde047" flood-opacity="0.95" />
						<feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#a855f7" flood-opacity="0.8" />
					</filter>
				</defs>

				<circle cx="32" cy="30" r="28" fill="url(#apex-singularity-glow)" />
				<circle cx="32" cy="22" r="18" stroke="#fde047" stroke-width="1.5" stroke-dasharray="8 3" filter="url(#glow-apex-distinct)" />
				<circle cx="32" cy="34" r="28" stroke="#e879f9" stroke-width="1" stroke-dasharray="5 3" opacity="0.85" />
				<circle cx="32" cy="34" r="24" stroke="#ffffff" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.9" />

				<polygon points="32,0 34.5,3.5 32,7 29.5,3.5" fill="#ffffff" filter="url(#glow-apex-distinct)" />
				<polygon points="12,8 14,10.5 12,13 10,10.5" fill="#fde047" />
				<polygon points="52,8 54,10.5 52,13 50,10.5" fill="#fde047" />
				<polygon points="2,30 4,32.5 2,35 0,32.5" fill="#e879f9" />
				<polygon points="62,30 64,32.5 62,35 60,32.5" fill="#e879f9" />

				<polygon points="10,2 2,16 12,32 20,18" fill="url(#apex-divine-gold)" stroke="#ffffff" stroke-width="1.5" filter="url(#glow-apex-distinct)" />
				<polygon points="54,2 62,16 52,32 44,18" fill="url(#apex-divine-gold)" stroke="#ffffff" stroke-width="1.5" filter="url(#glow-apex-distinct)" />

				<polygon points="4,22 0,32 10,44 18,34" fill="url(#apex-amethyst)" stroke="#fdf4ff" stroke-width="1.2" filter="url(#glow-apex-distinct)" />
				<polygon points="60,22 64,32 54,44 46,34" fill="url(#apex-amethyst)" stroke="#fdf4ff" stroke-width="1.2" filter="url(#glow-apex-distinct)" />

				<polygon points="12,42 6,56 18,58 24,46" fill="#1e1b4b" stroke="#f59e0b" stroke-width="1.2" />
				<polygon points="13,44 9,54 17,55 22,47" fill="url(#apex-divine-gold)" />
				<polygon points="52,42 58,56 46,58 40,46" fill="#1e1b4b" stroke="#f59e0b" stroke-width="1.2" />
				<polygon points="51,44 55,54 47,55 42,47" fill="url(#apex-divine-gold)" />

				<polygon points="18,16 26,6 26,26" fill="url(#apex-plat-edge)" stroke="#ffffff" stroke-width="1" />
				<polygon points="46,16 38,6 38,26" fill="url(#apex-plat-edge)" stroke="#ffffff" stroke-width="1" />

				<polygon points="32,10 54,32 32,54 10,32" fill="url(#apex-divine-gold)" stroke="#ffffff" stroke-width="2" filter="url(#glow-apex-distinct)" />
				<polygon points="32,14 48,18 44,46 32,50 20,46 16,18" fill="url(#apex-amethyst)" stroke="#fde047" stroke-width="1.5" />

				<polygon points="32,20 42,32 32,44 22,32" fill="#090d16" stroke="#ffffff" stroke-width="1.5" />

				<polygon points="32,18 34.5,32 32,46 29.5,32" fill="#ffffff" filter="url(#glow-apex-distinct)" />
				<polygon points="18,32 32,29.5 46,32 32,34.5" fill="#ffffff" filter="url(#glow-apex-distinct)" />
				<polygon points="22,22 32,30 42,42 32,34" fill="#fde047" />
				<polygon points="42,22 32,30 22,42 32,34" fill="#fde047" />

				<polygon points="32,28 36,32 32,36 28,32" fill="#ffffff" stroke="#c084fc" stroke-width="1" />
				<circle cx="32" cy="32" r="1.5" fill="#fde047" />
			</svg>
		{/if}
	</div>

	{#if showLabel}
		<span class="font-display font-black text-xs uppercase tracking-wider text-[#1A2332] dark:text-white italic">
			{getRankName(normalizedRank)}
		</span>
	{/if}
</div>
