<script lang="ts">
	interface Props {
		intensity?: 'light' | 'normal' | 'dense';
		withParticles?: boolean;
		class?: string;
	}

	let {
		intensity = 'normal',
		withParticles = true,
		class: className = ''
	}: Props = $props();
</script>

<div class="absolute inset-0 pointer-events-none overflow-hidden select-none {className}">
	<!-- Dynamic silver vs dark cyber gradient background base -->
	<div
		class="absolute inset-0 bg-gradient-to-br from-[#CBD5E1] via-[#E2E8F0] to-[#BAC9D6] dark:from-[#060910] dark:via-[#0B111A] dark:to-[#080D15] opacity-95 transition-colors duration-200"
	></div>

	<!-- Futuristic subtle tech grid -->
	<div class="absolute inset-0 bg-hex-grid opacity-40"></div>

	<!-- Diagonal speed-line accents behind featured content -->
	<div
		class="absolute inset-0 {intensity === 'dense'
			? 'bg-speed-lines-dense opacity-60'
			: 'bg-speed-lines opacity-45'}"
	></div>

	<!-- Dynamic diagonal sweeping anime speed bursts -->
	<svg
		class="absolute inset-0 w-full h-full opacity-30"
		viewBox="0 0 1920 1080"
		preserveAspectRatio="none"
	>
		<defs>
			<linearGradient id="speedGradNavy" x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#1A2332" stop-opacity="0.4" />
				<stop offset="60%" stop-color="#1A2332" stop-opacity="0.05" />
				<stop offset="100%" stop-color="#CBD5E1" stop-opacity="0" />
			</linearGradient>
			<linearGradient id="speedGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#4DD9FF" stop-opacity="0.35" />
				<stop offset="70%" stop-color="#4DD9FF" stop-opacity="0.05" />
				<stop offset="100%" stop-color="#1A2332" stop-opacity="0" />
			</linearGradient>
		</defs>

		<!-- Diagonal speed polygons -->
		<polygon points="0,1080 300,1080 1200,0 900,0" fill="url(#speedGradNavy)" />
		<polygon points="400,1080 520,1080 1500,0 1380,0" fill="url(#speedGradNavy)" />
		<polygon points="700,1080 750,1080 1700,0 1650,0" fill="url(#speedGradCyan)" />
		<polygon points="1200,1080 1300,1080 1920,400 1920,280" fill="url(#speedGradNavy)" />
	</svg>

	<!-- Sparkle / particle accents in cyan-teal -->
	{#if withParticles}
		<div class="absolute inset-0">
			<div
				class="absolute top-1/4 left-1/6 w-2 h-2 bg-[#4DD9FF] rotate-45 shadow-[0_0_10px_#4DD9FF] animate-pulse"
			></div>
			<div
				class="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF] animate-pulse"
				style="animation-delay: 1s;"
			></div>
			<div
				class="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_12px_#4DD9FF] animate-pulse"
				style="animation-delay: 1.5s;"
			></div>
			<div
				class="absolute top-2/3 right-1/5 w-1 h-1 bg-[#4DD9FF] rotate-45 shadow-[0_0_6px_#4DD9FF] animate-pulse"
				style="animation-delay: 0.5s;"
			></div>
			<div
				class="absolute top-1/2 left-2/3 w-2 h-2 bg-[#4DD9FF] rotate-45 shadow-[0_0_10px_#4DD9FF] animate-pulse"
				style="animation-delay: 2s;"
			></div>
		</div>
	{/if}

	<!-- Soft Vignette framing -->
	<div
		class="absolute inset-0 bg-gradient-to-t from-[#0D141F]/30 via-transparent to-[#0D141F]/10 pointer-events-none"
	></div>
</div>
