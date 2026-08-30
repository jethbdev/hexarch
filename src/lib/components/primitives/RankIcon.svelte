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

	const rankMeta: Record<string, { color: string; bg: string; title: string }> = {
		ensign: { color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.15)', title: 'Ensign' },
		lieutenant: { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)', title: 'Lieutenant' },
		commander: { color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)', title: 'Commander' },
		captain: { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.15)', title: 'Captain' },
		commodore: { color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', title: 'Commodore' },
		admiral: { color: '#eab308', bg: 'rgba(234, 179, 8, 0.15)', title: 'Admiral' },
		fleetadmiral: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', title: 'Fleet Admiral' },
		grandadmiral: { color: '#ff9944', bg: 'rgba(255, 153, 68, 0.15)', title: 'Grand Admiral' }
	};

	const meta = $derived(rankMeta[normalizedRank] ?? rankMeta.ensign);
</script>

<div
	class="rank-icon-wrapper size-{size} {className}"
	class:has-glow={glow}
	style="--rank-col: {meta.color}; --rank-bg: {meta.bg};"
	title={meta.title}
>
	<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="rank-svg">
		{#if normalizedRank === 'ensign'}
			<!-- Ensign: Single Precision Chevron & Base Pip -->
			<path d="M6 14 L16 8 L26 14 L16 20 Z" fill="var(--rank-col)" />
			<circle cx="16" cy="24" r="2.5" fill="var(--rank-col)" />
		{:else if normalizedRank === 'lieutenant'}
			<!-- Lieutenant: Dual Stacked Chevrons -->
			<path d="M6 11 L16 5 L26 11 L16 17 Z" fill="var(--rank-col)" />
			<path d="M6 19 L16 13 L26 19 L16 25 Z" fill="var(--rank-col)" opacity="0.85" />
			<circle cx="16" cy="28" r="1.5" fill="var(--rank-col)" />
		{:else if normalizedRank === 'commander'}
			<!-- Commander: Triple Chevrons with Diamond Core -->
			<path d="M7 9 L16 4 L25 9 L16 14 Z" fill="var(--rank-col)" />
			<path d="M7 16 L16 11 L25 16 L16 21 Z" fill="var(--rank-col)" opacity="0.85" />
			<path d="M7 23 L16 18 L25 23 L16 28 Z" fill="var(--rank-col)" opacity="0.7" />
			<polygon points="16,11 18,14 16,17 14,14" fill="#ffffff" />
		{:else if normalizedRank === 'captain'}
			<!-- Captain: Star Crest with Crossed Anchor Chevrons -->
			<path d="M5 14 L16 7 L27 14 L16 21 Z" fill="var(--rank-col)" />
			<path d="M5 22 L16 15 L27 22 L16 29 Z" fill="var(--rank-col)" opacity="0.8" />
			<!-- Central 4-point Star -->
			<polygon points="16,2 17.5,6 21,7.5 17.5,9 16,13 14.5,9 11,7.5 14.5,6" fill="#ffffff" />
		{:else if normalizedRank === 'commodore'}
			<!-- Commodore: Star Shield with Flanking Wings -->
			<polygon points="16,3 27,8 27,20 16,29 5,20 5,8" fill="var(--rank-bg)" stroke="var(--rank-col)" stroke-width="1.5" />
			<!-- 5-Point Star -->
			<polygon points="16,8 18,13 23,13 19,16 20.5,21 16,18 11.5,21 13,16 9,13 14,13" fill="var(--rank-col)" />
			<circle cx="16" cy="24" r="1.5" fill="#ffffff" />
		{:else if normalizedRank === 'admiral'}
			<!-- Admiral: Golden Radiant Starburst & Command Chevrons -->
			<circle cx="16" cy="16" r="13" stroke="var(--rank-col)" stroke-width="1.5" stroke-dasharray="4 2" />
			<polygon points="16,4 18.5,11.5 26,11.5 20,16 22,23.5 16,19 10,23.5 12,16 6,11.5 13.5,11.5" fill="var(--rank-col)" />
			<circle cx="16" cy="16" r="3.5" fill="#ffffff" />
		{:else if normalizedRank === 'fleetadmiral'}
			<!-- Fleet Admiral: Dual Crested Crimson Starburst with 4 Orbital Pips -->
			<polygon points="16,2 20,10 28,10 22,16 24.5,24 16,19 7.5,24 10,16 4,10 12,10" fill="var(--rank-col)" />
			<polygon points="16,6 18.5,11.5 24,11.5 19.5,15 21,20.5 16,17 11,20.5 12.5,15 8,11.5 13.5,11.5" fill="#ffffff" />
			<circle cx="16" cy="1" r="1.5" fill="var(--rank-col)" />
			<circle cx="31" cy="16" r="1.5" fill="var(--rank-col)" />
			<circle cx="16" cy="31" r="1.5" fill="var(--rank-col)" />
			<circle cx="1" cy="16" r="1.5" fill="var(--rank-col)" />
		{:else}
			<!-- Grand Admiral: Supreme Solar Crest with Dual Eagle Wings -->
			<path d="M2 12 C6 6, 12 4, 16 2 C20 4, 26 6, 30 12 C24 18, 16 30, 16 30 C16 30, 8 18, 2 12 Z" fill="var(--rank-bg)" stroke="var(--rank-col)" stroke-width="1.5" />
			<polygon points="16,5 19,11 25,12 21,16 22,22 16,19 10,22 11,16 7,12 13,11" fill="var(--rank-col)" />
			<polygon points="16,9 17.5,13 21,13.5 18.5,16 19,19.5 16,17.5 13,19.5 13.5,16 11,13.5 14.5,13" fill="#ffffff" />
			<circle cx="16" cy="25" r="2" fill="var(--rank-col)" />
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
		filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.5));
	}

	.has-glow .rank-svg {
		filter: drop-shadow(0 0 6px var(--rank-col));
	}

	/* Sizes */
	.size-xs { width: 14px; height: 14px; }
	.size-sm { width: 18px; height: 18px; }
	.size-md { width: 24px; height: 24px; }
	.size-lg { width: 36px; height: 36px; }
	.size-xl { width: 56px; height: 56px; }
</style>
