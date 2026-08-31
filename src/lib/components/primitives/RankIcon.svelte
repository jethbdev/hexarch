<script lang="ts">
	interface Props {
		rank?: string | number;
		tierNumber?: number;
		size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
		glow?: boolean;
		animated?: boolean;
		class?: string;
	}

	let {
		rank = 'Ensign',
		tierNumber,
		size = 'md',
		glow = true,
		animated = true,
		class: className = ''
	}: Props = $props();

	// Unique ID per component instance to prevent SVG gradient collisions
	const uid = 'rk-' + Math.random().toString(36).slice(2, 8);

	const resolvedTier = $derived.by(() => {
		if (typeof tierNumber === 'number' && tierNumber >= 1 && tierNumber <= 8) {
			return tierNumber;
		}
		if (typeof rank === 'number' && rank >= 1 && rank <= 8) {
			return rank;
		}
		const str = String(rank || 'ensign').toLowerCase().replace(/[\s_-]+/g, '');
		if (str.includes('grand')) return 8;
		if (str.includes('fleet')) return 7;
		if (str.includes('admiral')) return 6;
		if (str.includes('commodore')) return 5;
		if (str.includes('captain')) return 4;
		if (str.includes('commander')) return 3;
		if (str.includes('lieutenant') || str.includes('lt')) return 2;
		if (str.includes('ensign')) return 1;
		
		const num = parseInt(str, 10);
		if (!isNaN(num) && num >= 1 && num <= 8) return num;
		return 1;
	});

	const degreeTicks = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345];
	const runeDegrees = [0, 45, 90, 135, 180, 225, 270, 315];
	const quadrantDegrees = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
</script>

<div
	class="rank-insignia-root size-{size} {className}"
	class:has-glow={glow}
	data-tier={resolvedTier}
>
	{#if resolvedTier === 1}
		<!-- ── TIER 01: ENSIGN (Luminous Mint Teal Cadet Chevron with Seafoam Core) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-ensign" fill="none">
			<defs>
				<linearGradient id="{uid}-ensign-teal" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#5eead4" />
					<stop offset="50%" stop-color="#14b8a6" />
					<stop offset="100%" stop-color="#0f766e" />
				</linearGradient>
				<linearGradient id="{uid}-ensign-core" x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stop-color="#f0fdfa" />
					<stop offset="100%" stop-color="#0d9488" />
				</linearGradient>
			</defs>
			<!-- Outer Armor Frame -->
			<polygon points="50,18 84,44 84,58 50,40 16,58 16,44" fill="url(#{uid}-ensign-teal)" stroke="#042f2e" stroke-width="2.5" />
			<polygon points="50,38 80,60 80,74 50,56 20,74 20,60" fill="url(#{uid}-ensign-teal)" stroke="#042f2e" stroke-width="2" opacity="0.85" />
			<!-- Initiate Core Diamond -->
			<polygon points="50,46 62,58 50,70 38,58" fill="url(#{uid}-ensign-core)" stroke="#ccfbf1" stroke-width="2" />
			<!-- Center Anchor Dot -->
			<circle cx="50" cy="58" r="3.5" fill="#042f2e" />
		</svg>

	{:else if resolvedTier === 2}
		<!-- ── TIER 02: LIEUTENANT (Cobalt Double Vanguard Chevrons with Kinetic Blades) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-lt" fill="none">
			<defs>
				<linearGradient id="{uid}-lt-cobalt" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#93c5fd" />
					<stop offset="40%" stop-color="#3b82f6" />
					<stop offset="100%" stop-color="#1e3a8a" />
				</linearGradient>
				<linearGradient id="{uid}-lt-cyan-glow" x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stop-color="#bfdbfe" />
					<stop offset="100%" stop-color="#1d4ed8" />
				</linearGradient>
			</defs>
			<!-- Background Kinetic Slash Wings -->
			<polygon points="12,45 28,32 34,48 18,60" fill="#1d4ed8" opacity="0.7" />
			<polygon points="88,45 72,32 66,48 82,60" fill="#1d4ed8" opacity="0.7" />
			<!-- Upper Chevron -->
			<polygon points="50,14 86,40 86,54 50,30 14,54 14,40" fill="url(#{uid}-lt-cobalt)" stroke="#1e40af" stroke-width="2.5" />
			<!-- Lower Chevron -->
			<polygon points="50,36 82,60 82,74 50,52 18,74 18,60" fill="url(#{uid}-lt-cobalt)" stroke="#1e40af" stroke-width="2.5" />
			<!-- Inner Core Cross-Blade -->
			<polygon points="50,42 58,54 50,78 42,54" fill="url(#{uid}-lt-cyan-glow)" stroke="#dbeafe" stroke-width="1.5" />
			<circle cx="50" cy="54" r="4" fill="#ffffff" />
		</svg>

	{:else if resolvedTier === 3}
		<!-- ── TIER 03: COMMANDER (Twilight Indigo Triple Tech Shield with Tactical Reticle) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-cdr" fill="none">
			<defs>
				<linearGradient id="{uid}-cdr-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#c7d2fe" />
					<stop offset="45%" stop-color="#6366f1" />
					<stop offset="100%" stop-color="#3730a3" />
				</linearGradient>
			</defs>
			<!-- Hex Shield Backing -->
			<polygon points="50,10 88,28 88,68 50,92 12,68 12,28" stroke="#4f46e5" stroke-width="3" fill="#1e1b4b" fill-opacity="0.6" />
			<!-- Top Chevron -->
			<polygon points="50,16 80,36 80,48 50,30 20,48 20,36" fill="url(#{uid}-cdr-indigo)" stroke="#3730a3" stroke-width="2" />
			<!-- Mid Chevron -->
			<polygon points="50,34 76,52 76,64 50,48 24,64 24,52" fill="url(#{uid}-cdr-indigo)" stroke="#3730a3" stroke-width="2" />
			<!-- Bottom Chevron -->
			<polygon points="50,52 72,68 72,78 50,64 28,78 28,68" fill="url(#{uid}-cdr-indigo)" stroke="#3730a3" stroke-width="2" />
			<!-- Center Tactical Crosshair -->
			<circle cx="50" cy="50" r="10" stroke="#e0e7ff" stroke-width="2" stroke-dasharray="14 4" fill="#4338ca" fill-opacity="0.6" />
			<line x1="50" y1="36" x2="50" y2="64" stroke="#ffffff" stroke-width="2" />
			<line x1="36" y1="50" x2="64" y2="50" stroke="#ffffff" stroke-width="2" />
			<circle cx="50" cy="50" r="3" fill="#ffffff" />
		</svg>

	{:else if resolvedTier === 4}
		<!-- ── TIER 04: CAPTAIN (Royal Amethyst 4-Point Star Crest with Armored Winglets) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-capt" fill="none">
			<defs>
				<linearGradient id="{uid}-capt-purple" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#f3e8ff" />
					<stop offset="40%" stop-color="#a855f7" />
					<stop offset="100%" stop-color="#581c87" />
				</linearGradient>
			</defs>
			<!-- Side Angular Winglets -->
			<polygon points="10,48 30,26 36,46 16,68" fill="url(#{uid}-capt-purple)" stroke="#6b21a8" stroke-width="2" />
			<polygon points="90,48 70,26 64,46 84,68" fill="url(#{uid}-capt-purple)" stroke="#6b21a8" stroke-width="2" />
			<!-- Lower Crest Shield -->
			<polygon points="50,30 76,52 50,86 24,52" fill="#3b0764" stroke="#c084fc" stroke-width="2.5" />
			<!-- 4-Point Star Core -->
			<polygon points="50,14 59,38 86,47 59,56 50,80 41,56 14,47 41,38" fill="url(#{uid}-capt-purple)" stroke="#fae8ff" stroke-width="2" />
			<!-- Inner Jewel -->
			<circle cx="50" cy="47" r="6" fill="#faf5ff" stroke="#6b21a8" stroke-width="2" />
			<polygon points="50,43 54,47 50,51 46,47" fill="#9333ea" />
		</svg>

	{:else if resolvedTier === 5}
		<!-- ── TIER 05: COMMODORE (Rose Magenta Crystal Flotilla Star with Tier Wings) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-cdre" fill="none">
			<defs>
				<linearGradient id="{uid}-cdre-magenta" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#fbcfe8" />
					<stop offset="40%" stop-color="#f43f5e" />
					<stop offset="100%" stop-color="#881337" />
				</linearGradient>
			</defs>
			<!-- Flotilla Swept Wing Plates -->
			<polygon points="8,38 32,18 42,34 18,64" fill="url(#{uid}-cdre-magenta)" stroke="#9f1239" stroke-width="2" />
			<polygon points="92,38 68,18 58,34 82,64" fill="url(#{uid}-cdre-magenta)" stroke="#9f1239" stroke-width="2" />
			<!-- Lower Diamond Guard -->
			<polygon points="50,22 80,50 50,88 20,50" fill="#4c0519" stroke="#fb7185" stroke-width="2.5" />
			<!-- 6-Point Rose Magenta Star -->
			<polygon points="50,12 60,34 84,38 66,54 72,78 50,64 28,78 34,54 16,38 40,34" fill="url(#{uid}-cdre-magenta)" stroke="#ffe4e6" stroke-width="2.5" />
			<!-- Center Core Crystal -->
			<polygon points="50,38 60,50 50,62 40,50" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
			<circle cx="50" cy="50" r="3.5" fill="#9f1239" />
		</svg>

	{:else if resolvedTier === 6}
		<!-- ── TIER 06: ADMIRAL (Imperial Golden Laurel Cradle with Solar Admiralty Medallion) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-adm" fill="none">
			<defs>
				<linearGradient id="{uid}-adm-pure-gold" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#ffffff" />
					<stop offset="25%" stop-color="#fef08a" />
					<stop offset="55%" stop-color="#facc15" />
					<stop offset="85%" stop-color="#d97706" />
					<stop offset="100%" stop-color="#78350f" />
				</linearGradient>
				<linearGradient id="{uid}-adm-solar" x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stop-color="#fef9c3" />
					<stop offset="45%" stop-color="#f59e0b" />
					<stop offset="100%" stop-color="#92400e" />
				</linearGradient>
				<linearGradient id="{uid}-adm-disc" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#2a1a04" />
					<stop offset="50%" stop-color="#180f02" />
					<stop offset="100%" stop-color="#0a0601" />
				</linearGradient>
			</defs>

			<!-- 1. Upward-Sweeping Imperial Gold Laurel Armor Wings (Left & Right Cradle) -->
			<!-- Left Armored Laurel Wings -->
			<polygon points="10,22 20,12 28,26 22,44 32,60 20,68 12,48" fill="url(#{uid}-adm-pure-gold)" stroke="#78350f" stroke-width="1.8" />
			<polygon points="18,48 26,38 34,50 30,64 42,74 34,82 22,70" fill="url(#{uid}-adm-solar)" stroke="#78350f" stroke-width="1.5" />

			<!-- Right Armored Laurel Wings -->
			<polygon points="90,22 80,12 72,26 78,44 68,60 80,68 88,48" fill="url(#{uid}-adm-pure-gold)" stroke="#78350f" stroke-width="1.8" />
			<polygon points="82,48 74,38 66,50 70,64 58,74 66,82 78,70" fill="url(#{uid}-adm-solar)" stroke="#78350f" stroke-width="1.5" />

			<!-- Bottom Golden Laurel Anchor Clasp -->
			<polygon points="50,78 62,88 50,96 38,88" fill="url(#{uid}-adm-pure-gold)" stroke="#78350f" stroke-width="2" />
			<circle cx="50" cy="87" r="2.5" fill="#180f02" />

			<!-- 2. Central Solar Admiralty Disc & Hex Shield -->
			<polygon
				points="50,14 74,24 82,48 74,72 50,82 26,72 18,48 26,24"
				fill="url(#{uid}-adm-disc)"
				stroke="url(#{uid}-adm-pure-gold)"
				stroke-width="2.5"
			/>
			<!-- Inner Concentric Dial Ring -->
			<circle
				cx="50"
				cy="48"
				r="26"
				stroke="#f59e0b"
				stroke-width="1"
				stroke-dasharray="4 2 1 2"
				opacity="0.8"
			/>

			<!-- 3. Grand 8-Point Navigational Solar Star with Subtle Command Aura Breathing -->
			<g>
				{#if animated}
					<animate
						attributeName="opacity"
						values="0.88; 1; 0.88"
						dur="3.4s"
						repeatCount="indefinite"
					/>
				{/if}
				<!-- Primary 8-Point Starburst -->
				<polygon
					points="50,18 55,38 72,34 60,46 76,54 58,58 60,76 48,64 38,76 42,58 24,54 40,46 28,34 45,38"
					fill="url(#{uid}-adm-pure-gold)"
					stroke="#fffbeb"
					stroke-width="1.8"
				/>
				<!-- Inner 4-Point Beveled Compass Diamond -->
				<polygon
					points="50,28 62,48 50,68 38,48"
					fill="url(#{uid}-adm-solar)"
					stroke="#fef08a"
					stroke-width="1.5"
				/>
			</g>

			<!-- 4. Radiant Command Nexus Core & Tactical Gleam -->
			<g>
				<circle cx="50" cy="48" r="8" fill="#ffffff" stroke="#d97706" stroke-width="2.5">
					{#if animated}
						<animate
							attributeName="r"
							values="7.6; 8.5; 7.6"
							dur="3.4s"
							repeatCount="indefinite"
						/>
						<animate
							attributeName="stroke-width"
							values="2.2; 3; 2.2"
							dur="3.4s"
							repeatCount="indefinite"
						/>
					{/if}
				</circle>
				<!-- Inner Amber Star Pip -->
				<polygon points="50,43 53,48 50,53 47,48" fill="#b45309" />
				<!-- Cardinal Tactical Laser Glints -->
				<line x1="50" y1="36" x2="50" y2="60" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
				<line x1="38" y1="48" x2="62" y2="48" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
			</g>
		</svg>

	{:else if resolvedTier === 7}
		<!-- ── TIER 07: FLEET ADMIRAL (Ruby Crimson Hyper-Nova Crest with Dual-Tiered Armor Blades) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-fadm" fill="none">
			<defs>
				<linearGradient id="{uid}-fadm-crimson" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#ffffff" />
					<stop offset="20%" stop-color="#fecdd3" />
					<stop offset="45%" stop-color="#ef4444" />
					<stop offset="80%" stop-color="#991b1b" />
					<stop offset="100%" stop-color="#450a0a" />
				</linearGradient>
				<linearGradient id="{uid}-fadm-ruby-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stop-color="#fda4af" />
					<stop offset="40%" stop-color="#e11d48" />
					<stop offset="100%" stop-color="#881337" />
				</linearGradient>
			</defs>

			<!-- 1. 4 Orbital Kinetic Spikes with Tactical Breathing -->
			<g>
				{#if animated}
					<animate
						attributeName="opacity"
						values="0.82; 1; 0.82"
						dur="2.4s"
						repeatCount="indefinite"
					/>
				{/if}
				<polygon points="50,2 57,18 50,14 43,18" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
				<polygon points="98,50 82,57 86,50 82,43" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
				<polygon points="50,98 43,82 50,86 57,82" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
				<polygon points="2,50 18,43 14,50 18,57" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
			</g>

			<!-- 2. Dual-Tiered Upper & Lower Hyper-Nova Swept Armor Blades -->
			<polygon points="6,34 34,14 44,38 16,68" fill="url(#{uid}-fadm-crimson)" stroke="#7f1d1d" stroke-width="1.8" />
			<polygon points="94,34 66,14 56,38 84,68" fill="url(#{uid}-fadm-crimson)" stroke="#7f1d1d" stroke-width="1.8" />
			<polygon points="12,58 34,42 42,62 20,82" fill="url(#{uid}-fadm-ruby-sheen)" stroke="#450a0a" stroke-width="1.5" />
			<polygon points="88,58 66,42 58,62 80,82" fill="url(#{uid}-fadm-ruby-sheen)" stroke="#450a0a" stroke-width="1.5" />

			<!-- 3. Imperial Obsidian-Ruby Heavy Aegis Shield -->
			<polygon
				points="50,14 78,28 72,74 50,94 28,74 22,28"
				fill="#180308"
				stroke="url(#{uid}-fadm-crimson)"
				stroke-width="3"
			/>
			<polygon
				points="50,22 70,34 66,70 50,86 34,70 30,34"
				fill="#320610"
				stroke="#f87171"
				stroke-width="1.5"
			/>

			<!-- 4. Multi-Blade Hyper-Nova Starburst with Tactical Ruby Nova Pulse -->
			<g>
				{#if animated}
					<animate
						attributeName="opacity"
						values="0.86; 1; 0.86"
						dur="2.4s"
						repeatCount="indefinite"
					/>
				{/if}
				<!-- Outer Multi-Blade Nova Star -->
				<polygon
					points="50,16 56,34 78,26 64,42 82,50 64,58 78,74 56,66 50,84 44,66 22,74 36,58 18,50 36,42 22,26 44,34"
					fill="url(#{uid}-fadm-crimson)"
					stroke="#fee2e2"
					stroke-width="1.8"
				/>
				<!-- Inner 4-Point Ruby Diamond Cross -->
				<polygon
					points="50,28 64,50 50,72 36,50"
					fill="url(#{uid}-fadm-ruby-sheen)"
					stroke="#fca5a5"
					stroke-width="1.5"
				/>
			</g>

			<!-- 5. Radiant White-Hot Core Diamond & Tactical Laser Crosshairs -->
			<g>
				<!-- White-Hot Core Diamond Jewel -->
				<polygon
					points="50,38 60,50 50,62 40,50"
					fill="#ffffff"
					stroke="#dc2626"
					stroke-width="2.5"
				>
					{#if animated}
						<animate
							attributeName="stroke-width"
							values="2.2; 3.2; 2.2"
							dur="2.4s"
							repeatCount="indefinite"
						/>
					{/if}
				</polygon>
				<!-- Inner Ruby Core -->
				<polygon points="50,44 54,50 50,56 46,50" fill="#991b1b" />
				<!-- Cardinal Tactical Laser Glints -->
				<line x1="50" y1="34" x2="50" y2="66" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
				<line x1="34" y1="50" x2="66" y2="50" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
			</g>
		</svg>

	{:else}
		<!-- ── TIER 08: GRAND ADMIRAL (Supreme Sovereign Crest in Prismatic Crystal Diamond) ── -->
		<svg viewBox="-8 -8 116 116" class="rank-insignia-svg drop-shadow-gadm" fill="none">
			<defs>
				<!-- Luminous Celestial Diamond / Opalescent Lilac Gradient -->
				<linearGradient id="{uid}-gadm-diamond" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#ffffff" />
					<stop offset="25%" stop-color="#ede9fe" />
					<stop offset="55%" stop-color="#c4b5fd" />
					<stop offset="85%" stop-color="#818cf8" />
					<stop offset="100%" stop-color="#4f46e5" />
				</linearGradient>

				<!-- Prismatic Ice Violet Gradient -->
				<linearGradient id="{uid}-gadm-prismatic" x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stop-color="#f5f3ff" />
					<stop offset="35%" stop-color="#d8b4fe" />
					<stop offset="70%" stop-color="#a855f7" />
					<stop offset="100%" stop-color="#3b0764" />
				</linearGradient>

				<!-- Crystal Shimmer Core Gradient -->
				<linearGradient id="{uid}-gadm-prism-core" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#ffffff" />
					<stop offset="30%" stop-color="#cffafe" />
					<stop offset="65%" stop-color="#fbcfe8" />
					<stop offset="100%" stop-color="#c4b5fd" />
				</linearGradient>

				<!-- Wing Sheen Diamond Highlight -->
				<linearGradient id="{uid}-gadm-wing-sheen" x1="0%" y1="100%" x2="100%" y2="0%">
					<stop offset="0%" stop-color="#4f46e5" />
					<stop offset="35%" stop-color="#a78bfa" />
					<stop offset="70%" stop-color="#ffffff" />
					<stop offset="100%" stop-color="#c4b5fd" />
				</linearGradient>
			</defs>

			<!-- 1. Celestial Astrolabe Dial (Outer & Inner concentric rings) with hardware SMIL rotation -->
			<g>
				{#if animated}
					<animateTransform
						attributeName="transform"
						type="rotate"
						from="0 50 50"
						to="360 50 50"
						dur="32s"
						repeatCount="indefinite"
					/>
				{/if}
				<!-- Outer Astrolabe Ring -->
				<circle
					cx="50"
					cy="50"
					r="46"
					stroke="url(#{uid}-gadm-diamond)"
					stroke-width="1.4"
					stroke-dasharray="2 4"
					opacity="0.95"
				/>
				<circle
					cx="50"
					cy="50"
					r="43"
					stroke="#e0e7ff"
					stroke-width="0.9"
					stroke-dasharray="12 4 2 4"
					opacity="0.8"
				/>
				<!-- Radial Degree Ticks -->
				{#each degreeTicks as deg}
					<line
						x1="50"
						y1={deg % 90 === 0 ? '3' : deg % 45 === 0 ? '5' : '7'}
						x2="50"
						y2="9"
						stroke={deg % 90 === 0 ? '#ffffff' : deg % 45 === 0 ? '#e0e7ff' : '#818cf8'}
						stroke-width={deg % 90 === 0 ? '1.5' : '0.8'}
						transform="rotate({deg} 50 50)"
						opacity="0.9"
					/>
				{/each}
				<!-- Orbital Rune Diamonds -->
				{#each runeDegrees as deg}
					<g transform="rotate({deg} 50 50)">
						<polygon points="50,4 52,6.5 50,9 48,6.5" fill="#ffffff" stroke="#a855f7" stroke-width="0.6" />
						<circle cx="50" cy="6.5" r="0.7" fill="#38bdf8" />
					</g>
				{/each}
			</g>

			<!-- Inner Concentric Glyphic Ring with counter rotation -->
			<g>
				{#if animated}
					<animateTransform
						attributeName="transform"
						type="rotate"
						from="360 50 50"
						to="0 50 50"
						dur="18s"
						repeatCount="indefinite"
					/>
				{/if}
				<circle
					cx="50"
					cy="50"
					r="38"
					stroke="#c084fc"
					stroke-width="1.2"
					stroke-dasharray="6 3 1 3"
					opacity="0.85"
				/>
				<circle
					cx="50"
					cy="50"
					r="35"
					stroke="#e0e7ff"
					stroke-width="0.8"
					stroke-dasharray="1 5"
					opacity="0.7"
				/>
				<!-- Inner Quadrant Rune Marks -->
				{#each quadrantDegrees as deg}
					<circle
						cx="50"
						cy="14"
						r="1.2"
						fill="#ffffff"
						stroke="#6366f1"
						stroke-width="0.5"
						transform="rotate({deg} 50 50)"
					/>
				{/each}
			</g>

			<!-- 2. Sweeping Prismatic Diamond Laurel Wings (Left & Right) -->
			<path
				d="M4 38 C2 16, 26 6, 44 4 L40 14 C26 16, 14 26, 16 48 Z"
				fill="url(#{uid}-gadm-wing-sheen)"
				stroke="#312e81"
				stroke-width="1.5"
			/>
			<path
				d="M96 38 C98 16, 74 6, 56 4 L60 14 C74 16, 86 26, 84 48 Z"
				fill="url(#{uid}-gadm-wing-sheen)"
				stroke="#312e81"
				stroke-width="1.5"
			/>

			<!-- 3. Mid Hyper-Blades (Layered Crystal Diamond & Violet) -->
			<polygon points="6,46 30,24 38,42 16,72" fill="url(#{uid}-gadm-prismatic)" stroke="#e0e7ff" stroke-width="1.5" />
			<polygon points="94,46 70,24 62,42 84,72" fill="url(#{uid}-gadm-prismatic)" stroke="#e0e7ff" stroke-width="1.5" />

			<!-- 4. Inner Sovereign Vanguard Blades -->
			<polygon points="14,64 34,44 42,66 22,86" fill="url(#{uid}-gadm-diamond)" stroke="#312e81" stroke-width="1.5" />
			<polygon points="86,64 66,44 58,66 78,86" fill="url(#{uid}-gadm-diamond)" stroke="#312e81" stroke-width="1.5" />

			<!-- 5. Center Aegis Shield Base in Obsidian Diamond -->
			<polygon
				points="50,14 78,28 72,74 50,96 28,74 22,28"
				fill="#0f0728"
				stroke="url(#{uid}-gadm-diamond)"
				stroke-width="3.5"
			/>
			<polygon
				points="50,20 72,32 68,70 50,88 32,70 28,32"
				fill="#1e1040"
				stroke="#a855f7"
				stroke-width="1.5"
			/>

			<!-- 6. Supreme Apex Crown Crest atop Shield -->
			<polygon
				points="50,6 55,16 63,10 60,20 70,18 64,26 36,26 30,18 40,20 37,10 45,16"
				fill="url(#{uid}-gadm-diamond)"
				stroke="#ffffff"
				stroke-width="1.5"
			/>
			<!-- Crown Gemstones -->
			<circle cx="50" cy="12" r="2" fill="#ffffff" stroke="#c084fc" stroke-width="0.8" />
			<circle cx="37" cy="14" r="1.5" fill="#38bdf8" />
			<circle cx="63" cy="14" r="1.5" fill="#38bdf8" />

			<!-- 7. Imperial 12-Point Radiant Solar Star in Pure Diamond -->
			<polygon
				points="50,16 55,30 68,22 62,36 78,36 67,46 82,56 68,58 72,74 58,68 50,84 42,68 28,74 32,58 18,56 33,46 22,36 38,36 32,22 45,30"
				fill="url(#{uid}-gadm-diamond)"
				stroke="#ffffff"
				stroke-width="2"
			/>

			<!-- 8. Inner 8-Point Prismatic Core Star -->
			<polygon
				points="50,26 56,40 70,40 59,50 64,64 50,56 36,64 41,50 30,40 44,40"
				fill="url(#{uid}-gadm-prismatic)"
				stroke="#ede9fe"
				stroke-width="1.5"
			/>

			<!-- 9. Central Radiant Diamond Heart & Prismatic Sovereign Jewel -->
			<polygon
				points="50,34 64,50 50,66 36,50"
				fill="url(#{uid}-gadm-prism-core)"
				stroke="#ffffff"
				stroke-width="2.5"
			/>
			<!-- Inner Diamond Core Point -->
			<polygon
				points="50,40 58,50 50,60 42,50"
				fill="#c084fc"
				stroke="#ffffff"
				stroke-width="1.5"
			/>
			<!-- Center Core Gleam Point -->
			<circle cx="50" cy="50" r="3.5" fill="#ffffff" />
			<!-- 10. Subtle Floating Micro-Diamond Motes (Delicate Starlight Sparkles) -->
			{#if animated}
				<!-- Particle 1: Top-Right Micro Sparkle -->
				<g style="filter: drop-shadow(0 0 3px rgba(196, 181, 253, 0.6));">
					<animate attributeName="opacity" values="0; 0.6; 0" dur="3.2s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; 1 -2; 0 0" dur="3.2s" repeatCount="indefinite" />
					<polygon points="82,14 83.5,15.5 82,17 80.5,15.5" fill="#ffffff" />
					<line x1="82" y1="12.5" x2="82" y2="18.5" stroke="#ffffff" stroke-width="0.5" stroke-linecap="round" opacity="0.8" />
					<line x1="79" y1="15.5" x2="85" y2="15.5" stroke="#ffffff" stroke-width="0.5" stroke-linecap="round" opacity="0.8" />
				</g>

				<!-- Particle 2: Far-Right Micro Shard -->
				<g style="filter: drop-shadow(0 0 3px rgba(56, 189, 248, 0.6));">
					<animate attributeName="opacity" values="0; 0.55; 0" dur="3.8s" begin="0.9s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; 2 2; 0 0" dur="3.8s" repeatCount="indefinite" />
					<polygon points="96,48 97.2,49.5 96,51 94.8,49.5" fill="#ffffff" />
					<line x1="96" y1="47" x2="96" y2="52" stroke="#38bdf8" stroke-width="0.4" stroke-linecap="round" opacity="0.7" />
					<line x1="93.5" y1="49.5" x2="98.5" y2="49.5" stroke="#38bdf8" stroke-width="0.4" stroke-linecap="round" opacity="0.7" />
				</g>

				<!-- Particle 3: Bottom-Right Micro Diamond -->
				<g style="filter: drop-shadow(0 0 3px rgba(244, 114, 182, 0.5));">
					<animate attributeName="opacity" values="0; 0.5; 0" dur="2.9s" begin="1.5s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; -1 2; 0 0" dur="2.9s" repeatCount="indefinite" />
					<polygon points="84,80 85.2,81.5 84,83 82.8,81.5" fill="#ffffff" />
					<line x1="84" y1="79" x2="84" y2="84" stroke="#f472b6" stroke-width="0.4" stroke-linecap="round" opacity="0.7" />
					<line x1="81.5" y1="81.5" x2="86.5" y2="81.5" stroke="#f472b6" stroke-width="0.4" stroke-linecap="round" opacity="0.7" />
				</g>

				<!-- Particle 4: Bottom-Left Micro Diamond -->
				<g style="filter: drop-shadow(0 0 3px rgba(196, 181, 253, 0.6));">
					<animate attributeName="opacity" values="0; 0.6; 0" dur="3.5s" begin="0.4s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; -2 -2; 0 0" dur="3.5s" repeatCount="indefinite" />
					<polygon points="16,80 17.5,81.5 16,83 14.5,81.5" fill="#ffffff" />
					<line x1="16" y1="78.5" x2="16" y2="84.5" stroke="#c084fc" stroke-width="0.5" stroke-linecap="round" opacity="0.8" />
					<line x1="13" y1="81.5" x2="19" y2="81.5" stroke="#c084fc" stroke-width="0.5" stroke-linecap="round" opacity="0.8" />
				</g>

				<!-- Particle 5: Far-Left Micro Shard -->
				<g style="filter: drop-shadow(0 0 3px rgba(56, 189, 248, 0.6));">
					<animate attributeName="opacity" values="0; 0.55; 0" dur="3.1s" begin="2.1s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; -2 1; 0 0" dur="3.1s" repeatCount="indefinite" />
					<polygon points="4,48 5.2,49.5 4,51 2.8,49.5" fill="#ffffff" />
					<line x1="4" y1="47" x2="4" y2="52" stroke="#38bdf8" stroke-width="0.4" stroke-linecap="round" opacity="0.7" />
					<line x1="1.5" y1="49.5" x2="6.5" y2="49.5" stroke="#38bdf8" stroke-width="0.4" stroke-linecap="round" opacity="0.7" />
				</g>

				<!-- Particle 6: Top-Left Micro Sparkle -->
				<g style="filter: drop-shadow(0 0 3px rgba(196, 181, 253, 0.6));">
					<animate attributeName="opacity" values="0; 0.6; 0" dur="4.0s" begin="1.2s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; -1 -2; 0 0" dur="4.0s" repeatCount="indefinite" />
					<polygon points="18,14 19.5,15.5 18,17 16.5,15.5" fill="#ffffff" />
					<line x1="18" y1="12.5" x2="18" y2="18.5" stroke="#ffffff" stroke-width="0.5" stroke-linecap="round" opacity="0.8" />
					<line x1="15" y1="15.5" x2="21" y2="15.5" stroke="#ffffff" stroke-width="0.5" stroke-linecap="round" opacity="0.8" />
				</g>

				<!-- Particle 7: Apex Crown Gentle Glint -->
				<g style="filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.7));">
					<animate attributeName="opacity" values="0; 0.65; 0" dur="2.6s" begin="0.6s" repeatCount="indefinite" />
					<animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="2.6s" repeatCount="indefinite" />
					<polygon points="50,-1 51.5,0.5 50,2 48.5,0.5" fill="#ffffff" />
					<line x1="50" y1="-3" x2="50" y2="4" stroke="#ffffff" stroke-width="0.5" stroke-linecap="round" opacity="0.9" />
					<line x1="46.5" y1="0.5" x2="53.5" y2="0.5" stroke="#ffffff" stroke-width="0.5" stroke-linecap="round" opacity="0.9" />
				</g>
			{/if}
		</svg>
	{/if}
</div>

<style>
	.rank-insignia-root {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		user-select: none;
		overflow: visible;
	}

	/* Sizing Hierarchy */
	.size-xs { width: 20px; height: 20px; }
	.size-sm { width: 28px; height: 28px; }
	.size-md { width: 44px; height: 44px; }
	.size-lg { width: 84px; height: 84px; }
	.size-xl { width: 124px; height: 124px; }

	.rank-insignia-svg {
		width: 100%;
		height: 100%;
		display: block;
		overflow: visible;
	}

	/* Exact Drop Shadows matching new spectrum progression */
	.drop-shadow-ensign {
		filter: drop-shadow(0 4px 12px rgba(20, 184, 166, 0.5));
	}

	.drop-shadow-lt {
		filter: drop-shadow(0 4px 14px rgba(59, 130, 246, 0.55));
	}

	.drop-shadow-cdr {
		filter: drop-shadow(0 4px 16px rgba(99, 102, 241, 0.6));
	}

	.drop-shadow-capt {
		filter: drop-shadow(0 4px 18px rgba(168, 85, 247, 0.65));
	}

	.drop-shadow-cdre {
		filter: drop-shadow(0 4px 20px rgba(244, 63, 94, 0.7));
	}

	.drop-shadow-adm {
		filter: drop-shadow(0 4px 22px rgba(245, 158, 11, 0.75));
	}

	.drop-shadow-fadm {
		filter: drop-shadow(0 4px 26px rgba(239, 68, 68, 0.85));
	}

	.drop-shadow-gadm {
		filter: drop-shadow(0 0 34px rgba(196, 181, 253, 0.95)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.9));
	}
</style>
