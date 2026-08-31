<script lang="ts">
	import { X, Swords, Trophy, Flame, Shield, Users, Crosshair } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';

	interface Props {
		isOpen: boolean;
		selectedMode: string;
		onClose: () => void;
		onSelectMode: (mode: string) => void;
		onStartQueue: () => void;
	}

	let {
		isOpen,
		selectedMode,
		onClose,
		onSelectMode,
		onStartQueue
	}: Props = $props();

	const modes = [
		{
			id: 'ranked',
			title: 'Aspirant Ranked',
			subtitle: 'COMPETITIVE PROTOCOL',
			players: '5v5 Pick & Ban',
			mapName: 'Sanctuary Grid 01',
			bannerColor: 'border-[#4DD9FF]',
			tag: 'STAR POINTS ENABLED'
		},
		{
			id: 'classic',
			title: 'Standard Match',
			subtitle: 'TACTICAL 5V5',
			players: '5v5 Free Select',
			mapName: 'Cyber Frontier',
			bannerColor: 'border-[#CBD5E1]',
			tag: 'HERO MASTERY EXP'
		},
		{
			id: 'brawl',
			title: 'Nanite Brawl',
			subtitle: 'SINGLE LANE CHAOS',
			players: '5v5 Random Pick',
			mapName: 'Linear Core Bridge',
			bannerColor: 'border-[#CBD5E1]',
			tag: 'FAST PACED'
		},
		{
			id: 'protocol_clash',
			title: 'Aegis Clash',
			subtitle: 'LIMITED TIME EVENT',
			players: '3v3v3 Boss Arena',
			mapName: 'Valkyrie Spire',
			bannerColor: 'border-[#4DD9FF]',
			tag: 'SPECIAL EVENT'
		}
	];
</script>

{#if isOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none"
	>
		<div
			class="relative w-full max-w-2xl p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_35px_rgba(77,217,255,0.4)]"
		>
			<div class="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none"></div>

			<!-- Header -->
			<div
				class="relative z-10 flex items-center justify-between border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-3"
			>
				<div>
					<span
						class="text-[10px] font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] tracking-wider uppercase"
					>
						COMBAT PROTOCOL SELECTOR
					</span>
					<h3
						class="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wide text-[#1A2332] dark:text-white"
					>
						DEPLOYMENT THEATER
					</h3>
				</div>
				<button
					onclick={onClose}
					class="p-2 hover:bg-slate-300 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
				>
					<X class="w-5 h-5" />
				</button>
			</div>

			<!-- Modes Grid -->
			<div class="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-5">
				{#each modes as mode (mode.id)}
					{@const isSelected = selectedMode === mode.id}
					<div
						onclick={() => onSelectMode(mode.id)}
						class="
							relative p-4 border-2 clip-chamfer-md cursor-pointer transition-all duration-150
							{isSelected
							? 'bg-white dark:bg-[#131C2A] border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_18px_rgba(77,217,255,0.35)] scale-[1.02]'
							: 'bg-[#DFE5EC] dark:bg-[#0A0F18] border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-slate-400 dark:hover:border-slate-600'}
						"
						role="button"
						tabindex="0"
						onkeydown={(e) => e.key === 'Enter' && onSelectMode(mode.id)}
					>
						<div class="flex items-center justify-between mb-1.5">
							<span
								class="text-[9px] font-tech font-bold px-2 py-0.5 rounded uppercase {isSelected
									? 'bg-[#131B27] text-[#4DD9FF]'
									: 'bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}"
							>
								{mode.subtitle}
							</span>
							{#if isSelected}
								<span
									class="w-2 h-2 rounded-full bg-[#0284C7] dark:bg-[#4DD9FF] shadow-[0_0_8px_#4DD9FF]"
								></span>
							{/if}
						</div>

						<h4
							class="text-lg font-black font-display uppercase italic text-[#1A2332] dark:text-white"
						>
							{mode.title}
						</h4>
						<p
							class="text-xs font-tech text-slate-600 dark:text-slate-400 flex items-center gap-2 mt-1"
						>
							<span>{mode.players}</span>
							<span>•</span>
							<span>{mode.mapName}</span>
						</p>

						<div
							class="mt-3 pt-2 border-t border-slate-300 dark:border-slate-800 flex items-center justify-between text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400"
						>
							<span>{mode.tag}</span>
							<span class="text-[#0284C7] dark:text-[#4DD9FF]">SELECT ›</span>
						</div>
					</div>
				{/each}
			</div>

			<!-- Footer CTAs -->
			<div
				class="relative z-10 flex items-center justify-end gap-3 pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E]"
			>
				<HudButton variant="secondary" size="md" onclick={onClose}>CANCEL</HudButton>
				<HudButton
					variant="cta"
					size="md"
					glow
					onclick={() => {
						onClose();
						onStartQueue();
					}}
				>
					CONFIRM & ENTER QUEUE
				</HudButton>
			</div>
		</div>
	</div>
{/if}
