<script lang="ts">
	import { goto } from '$app/navigation';
	import { Swords, Compass, Shield, Zap, Sparkles, Terminal } from 'lucide-svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
</script>

<svelte:head>
	<title>HEXARCH // OVERDRIVE</title>
</svelte:head>

<div
	class="relative w-screen h-screen flex flex-col items-center justify-between select-none overflow-hidden bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200 p-6 sm:p-10"
>
	<SpeedLinesBackground intensity="normal" withParticles={true} />

	<!-- Top Launcher Bar -->
	<header class="relative z-20 w-full flex items-center justify-between">
		<div class="flex items-center gap-3">
			<DiamondEmblem size="md" variant="cyan" />
			<div>
				<h1
					class="font-display font-black text-xl sm:text-2xl uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					HEXARCH
				</h1>
				<span
					class="font-tech text-[10px] font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest block"
				>
					OVERDRIVE EDITION // V3.0
				</span>
			</div>
		</div>

		<div
			class="flex items-center gap-2 px-3 py-1 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] skew-x-[-10deg] shadow-sm"
		>
			<span class="w-2 h-2 rounded-full bg-[#10B981] animate-pulse skew-x-[10deg]"></span>
			<span
				class="font-tech text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide skew-x-[10deg]"
			>
				AUTHENTICATED // SECTOR 07
			</span>
		</div>
	</header>

	<!-- Center Brand & Action Hero Stage -->
	<main class="relative z-20 flex flex-col items-center justify-center text-center max-w-2xl my-auto">
		<div class="flex items-center gap-2 mb-2">
			<Sparkles class="w-5 h-5 text-[#0284C7] dark:text-[#4DD9FF] animate-pulse" />
			<span
				class="font-tech text-xs font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest"
			>
				// PRISMATIC OVERDRIVE PROTOCOL
			</span>
		</div>

		<h2
			class="text-4xl sm:text-6xl font-black font-display uppercase italic tracking-tight text-[#1A2332] dark:text-white leading-none"
		>
			HEXARCH <span class="text-[#0284C7] dark:text-[#4DD9FF]">//</span> OVERDRIVE
		</h2>
		<p
			class="font-tech text-sm sm:text-base text-slate-600 dark:text-slate-300 uppercase tracking-wider mt-2 max-w-lg"
		>
			Tactical Turn-Based Hex Skirmishes, Seraph Mecha Armadas & Neural Commander Doctrines
		</p>

		<!-- Main Action Buttons -->
		<div class="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full max-w-md">
			<HudButton
				variant="cta"
				size="xl"
				glow
				skew
				onclick={() => goto('/client')}
				class="w-full text-lg font-black py-4"
			>
				{#snippet leftIcon()}
					<Swords class="w-5 h-5" />
				{/snippet}
				ENTER FLEET LOBBY
			</HudButton>

			<HudButton
				variant="secondary"
				size="xl"
				skew
				onclick={() => goto('/game')}
				class="w-full text-lg font-black py-4"
			>
				{#snippet leftIcon()}
					<Zap class="w-5 h-5 text-[#0284C7] dark:text-[#4DD9FF]" />
				{/snippet}
				DEPLOY TO COMBAT
			</HudButton>
		</div>

		<!-- Sub-Actions Grid -->
		<div class="flex flex-wrap items-center justify-center gap-3 mt-5">
			<button
				onclick={() => goto('/tutorial')}
				class="px-3 py-1.5 bg-[#E8ECF0] dark:bg-[#0E1522] hover:bg-white dark:hover:bg-[#131C2A] text-slate-700 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#4DD9FF] border border-[#CBD5E1] dark:border-[#1E2B3E] text-xs font-display font-bold uppercase clip-chamfer-sm transition-all shadow-sm"
			>
				TUTORIAL & DOCTRINES
			</button>
			<button
				onclick={() => goto('/debug')}
				class="px-3 py-1.5 bg-[#E8ECF0] dark:bg-[#0E1522] hover:bg-white dark:hover:bg-[#131C2A] text-slate-700 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#4DD9FF] border border-[#CBD5E1] dark:border-[#1E2B3E] text-xs font-display font-bold uppercase clip-chamfer-sm transition-all shadow-sm"
			>
				TACTICAL SANDBOX
			</button>
			<button
				onclick={() => goto('/admin')}
				class="px-3 py-1.5 bg-[#E8ECF0] dark:bg-[#0E1522] hover:bg-white dark:hover:bg-[#131C2A] text-slate-700 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#4DD9FF] border border-[#CBD5E1] dark:border-[#1E2B3E] text-xs font-display font-bold uppercase clip-chamfer-sm transition-all shadow-sm"
			>
				COMMAND ADMIN
			</button>
		</div>
	</main>

	<!-- Footer Info -->
	<footer class="relative z-20 w-full flex items-center justify-between text-xs font-tech text-slate-500">
		<span>BUILD 2026.09 // ASPIRANT PROTOCOL ENGINE</span>
		<span>HEX NAVAL TACTICAL BATTLEFRAME</span>
	</footer>
</div>
