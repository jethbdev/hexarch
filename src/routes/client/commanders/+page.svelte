<script lang="ts">
	import {
		Radio,
		Shield,
		Zap,
		Target,
		Eye,
		Crosshair,
		Award,
		Sparkles,
		ChevronRight,
		Flame,
		Layers,
		Sliders,
		Check,
		X,
		Swords
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import FilterTabs from '$lib/components/common/FilterTabs.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';
	import { PROTOCOLS } from '$lib/data/protocols';

	const themeColorMap: Record<string, string> = {
		't-blue': '#38bdf8',
		't-cyan': '#22d3ee',
		't-red': '#ef4444',
		't-gold': '#f59e0b',
		't-amber': '#f59e0b',
		't-green': '#10b981',
		't-purple': '#a855f7',
		't-orange': '#f97316',
		't-rose': '#f43f5e',
		't-teal': '#14b8a6'
	};

	let activeFilter = $state<string>('all');
	let inspectedCommander = $state<any | null>(null);
	let equippedId = $state<string>('blitz');

	const categories = [
		{ key: 'all', label: 'ALL' },
		{ key: 'mobility', label: 'MOBILITY' },
		{ key: 'defense', label: 'DEFENSE' },
		{ key: 'offense', label: 'OFFENSE' },
		{ key: 'intel', label: 'INTEL' },
		{ key: 'stealth', label: 'STEALTH' },
		{ key: 'disruption', label: 'DISRUPT' },
		{ key: 'counterattack', label: 'COUNTER' },
		{ key: 'utility', label: 'UTILITY' }
	];

	const filteredCommanders = $derived(
		PROTOCOLS.filter((c) => (activeFilter === 'all' ? true : c.category === activeFilter))
	);

	function handleEquip(commander: any) {
		equippedId = commander.id;
	}
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Screen Header -->
	<div
		class="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					FLEET COMMANDERS
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				{PROTOCOLS.length} COMMANDERS & STRATEGIC DOCTRINES AVAILABLE
			</p>
		</div>

		<!-- Active Equipped Status Pill -->
		<div
			class="flex items-center gap-2 bg-[#E8ECF0] dark:bg-[#0E1522] px-3.5 py-1.5 border-2 border-[#94A3B8] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm"
		>
			<span class="text-[10px] font-tech font-bold text-slate-600 dark:text-slate-400 uppercase"
				>ACTIVE DOCTRINE:</span
			>
			<span
				class="text-xs font-display font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider"
			>
				{PROTOCOLS.find((c) => c.id === equippedId)?.commanderName || 'VALE'} (
				{PROTOCOLS.find((c) => c.id === equippedId)?.heroModifier || '+1 TILE MOVE'})
			</span>
		</div>
	</div>

	<!-- Category Filter Bar -->
	<div class="relative z-20 mb-6">
		<FilterTabs tabs={categories} active={activeFilter} onchange={(k) => (activeFilter = k)} />
	</div>

	<!-- Commanders Grid Deck -->
	<div
		class="relative z-20 flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
	>
		{#each filteredCommanders as cmd (cmd.id)}
			{@const isEquipped = cmd.id === equippedId}
			{@const colorHex = themeColorMap[cmd.theme] || '#4DD9FF'}

			<div
				onclick={() => (inspectedCommander = cmd)}
				class="
					group relative flex flex-col justify-between p-4 min-h-[360px] cursor-pointer hover:-translate-y-1 hover:scale-[1.02]
					bg-[#E8ECF0] dark:bg-[#0E1522] border-2 transition-all duration-200 clip-diagonal-dual shadow-[0_4px_16px_rgba(0,0,0,0.2)]
					{isEquipped
					? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)] bg-white dark:bg-[#121A28]'
					: 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] hover:bg-white dark:hover:bg-[#121A28] hover:shadow-[0_12px_24px_rgba(0,0,0,0.3)]'}
				"
				role="button"
				tabindex="0"
				onkeydown={(e) => e.key === 'Enter' && (inspectedCommander = cmd)}
			>
				<!-- Top Banner Tag & Category -->
				<div class="flex items-center justify-between z-10">
					<span
						class="px-2 py-0.5 text-[9px] font-display font-black uppercase tracking-wider rounded border"
						style="color: {colorHex}; border-color: {colorHex}; background-color: {colorHex}15;"
					>
						{cmd.category.toUpperCase()}
					</span>

					<span
						class="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase font-bold"
					>
						{cmd.timing}
					</span>
				</div>

				<!-- Character Avatar / Centerpiece -->
				<div class="relative flex-1 flex flex-col items-center justify-center my-3">
					<div
						class="w-24 h-24 rounded-full border-2 flex items-center justify-center relative shadow-md overflow-hidden"
						style="border-color: {colorHex}; background: radial-gradient(circle, {colorHex}25 0%, #0E1522 80%);"
					>
						<span class="font-display font-black text-4xl uppercase" style="color: {colorHex};">
							{cmd.commanderName ? cmd.commanderName.charAt(0) : 'C'}
						</span>
					</div>

					<!-- Hero Modifier Ribbon -->
					<div
						class="mt-3 px-3 py-1 font-display font-black text-xs uppercase tracking-wider clip-chamfer-sm border shadow-sm"
						style="background-color: #131B27; color: {colorHex}; border-color: {colorHex};"
					>
						{cmd.heroModifier}
					</div>
				</div>

				<!-- Bottom Card Footer -->
				<div
					class="pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] z-10 flex flex-col gap-1"
				>
					<div class="flex items-center justify-between">
						<h3
							class="font-display font-black text-lg uppercase italic text-[#1A2332] dark:text-white leading-tight"
						>
							{cmd.commanderName}
						</h3>
						{#if isEquipped}
							<span
								class="px-1.5 py-0.2 bg-[#10b981] text-white text-[8px] font-tech font-black uppercase rounded"
							>
								ACTIVE
							</span>
						{/if}
					</div>

					<span
						class="text-[11px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase line-clamp-1"
					>
						{cmd.commanderTitle}
					</span>

					<p
						class="text-[11px] font-tech text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-tight"
					>
						{cmd.effect}
					</p>
				</div>

				<!-- Hover Overlay Action Badge -->
				<div
					class="absolute bottom-3 left-4 right-4 py-2 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-xs font-display font-black uppercase tracking-wider text-center clip-chamfer-sm opacity-0 group-hover:opacity-100 transition-all duration-150 z-20 shadow-[0_0_15px_#4DD9FF]"
				>
					INSPECT DOSSIER ›
				</div>
			</div>
		{/each}
	</div>

	<!-- Detailed Interactive Commander Dossier Modal -->
	{#if inspectedCommander}
		{@const inspColor = themeColorMap[inspectedCommander.theme] || '#4DD9FF'}
		<div
			class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0D141F]/80 backdrop-blur-md select-none"
		>
			<div
				class="relative w-full max-w-2xl bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_40px_rgba(77,217,255,0.4)] p-6 overflow-hidden flex flex-col gap-4"
			>
				<!-- Header -->
				<div
					class="flex items-start justify-between border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-3"
				>
					<div>
						<div class="flex items-center gap-2 mb-1">
							<span
								class="px-2.5 py-0.5 text-xs font-display font-black uppercase clip-chamfer-sm border"
								style="background-color: #131B27; color: {inspColor}; border-color: {inspColor};"
							>
								{inspectedCommander.category.toUpperCase()} DOCTRINE
							</span>
							<span
								class="text-xs font-tech font-bold text-slate-500 dark:text-slate-400 uppercase"
							>
								TIMING // {inspectedCommander.timing}
							</span>
						</div>

						<h3
							class="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white"
						>
							{inspectedCommander.commanderName} — {inspectedCommander.name}
						</h3>
						<p
							class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase mt-0.5"
						>
							{inspectedCommander.commanderTitle}
						</p>
					</div>

					<button
						onclick={() => (inspectedCommander = null)}
						class="w-8 h-8 rounded bg-[#131B27] text-white hover:text-[#4DD9FF] border border-[#2B3B52] flex items-center justify-center cursor-pointer"
					>
						<X class="w-4 h-4" />
					</button>
				</div>

				<!-- Flavor Directive -->
				{#if inspectedCommander.flavor}
					<div
						class="p-3 bg-white dark:bg-[#131C2A] border-l-4 border-[#0284C7] dark:border-[#4DD9FF] text-xs font-tech italic text-slate-600 dark:text-slate-300"
					>
						"{inspectedCommander.flavor}"
					</div>
				{/if}

				<!-- Tactical Effect & Condition Details -->
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div
						class="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
					>
						<span
							class="text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
						>
							TRIGGER CONDITION
						</span>
						<p
							class="font-display font-black text-sm uppercase text-[#1A2332] dark:text-white mt-0.5"
						>
							{inspectedCommander.condition || 'PASSIVE / AUTOMATIC'}
						</p>
					</div>

					<div
						class="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
					>
						<span
							class="text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
						>
							TACTICAL EFFECT
						</span>
						<p
							class="font-display font-black text-sm uppercase text-[#0284C7] dark:text-[#4DD9FF] mt-0.5"
						>
							{inspectedCommander.effect}
						</p>
					</div>
				</div>

				<!-- Synergies & Drafting Advice -->
				<div
					class="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
				>
					<span
						class="text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block mb-1.5"
					>
						BATTLEFRAME SYNERGIES & DRAFTING ADVICE
					</span>
					<p class="text-xs font-tech text-slate-600 dark:text-slate-300 leading-relaxed">
						{inspectedCommander.counterAdvice ||
							'Prioritize fast assault carriers and radar destroyers to maximize turn tempo and area-of-effect suppression.'}
					</p>
				</div>

				<!-- Modal Footer CTAs -->
				<div
					class="flex items-center justify-between pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E]"
				>
					<span class="text-xs font-tech font-bold text-slate-500 dark:text-slate-400">
						STATUS: {inspectedCommander.id === equippedId
							? 'CURRENTLY EQUIPPED'
							: 'AVAILABLE FOR DRAFT'}
					</span>

					<div class="flex items-center gap-3">
						<HudButton
							variant="secondary"
							size="md"
							onclick={() => (inspectedCommander = null)}
						>
							CLOSE
						</HudButton>

						<HudButton
							variant="cta"
							size="md"
							glow
							disabled={inspectedCommander.id === equippedId}
							onclick={() => {
								handleEquip(inspectedCommander);
								inspectedCommander = null;
							}}
						>
							{inspectedCommander.id === equippedId
								? 'EQUIPPED'
								: 'EQUIP DOCTRINE'}
						</HudButton>
					</div>
				</div>
			</div>
		</div>
	{/if}
</div>
