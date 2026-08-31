<script lang="ts">
	import { onDestroy } from 'svelte';
	import { X, Shield, Swords, Users, Clock, CheckCircle2, Sparkles } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';

	interface Props {
		isOpen: boolean;
		gameMode?: string;
		onClose: () => void;
		onAcceptMatch?: () => void;
	}

	let {
		isOpen,
		gameMode = 'RANKED 1v1',
		onClose,
		onAcceptMatch
	}: Props = $props();

	let seconds = $state(0);
	let foundMatch = $state(false);
	let readyPlayers = $state<number[]>([]);
	let hasAccepted = $state(false);

	let timerInterval: any = null;
	let matchInterval: any = null;

	$effect(() => {
		if (isOpen) {
			seconds = 0;
			foundMatch = false;
			readyPlayers = [];
			hasAccepted = false;

			clearInterval(timerInterval);
			timerInterval = setInterval(() => {
				seconds += 1;
				if (seconds === 4) {
					foundMatch = true;
				}
			}, 1000);
		} else {
			clearInterval(timerInterval);
			clearInterval(matchInterval);
		}
	});

	$effect(() => {
		if (foundMatch && !hasAccepted) {
			clearInterval(matchInterval);
			matchInterval = setInterval(() => {
				if (readyPlayers.length < 9) {
					readyPlayers = [...readyPlayers, readyPlayers.length];
				}
			}, 700);
		}
	});

	onDestroy(() => {
		clearInterval(timerInterval);
		clearInterval(matchInterval);
	});

	function handleAccept() {
		hasAccepted = true;
		readyPlayers = [...readyPlayers, 9];
		if (onAcceptMatch) onAcceptMatch();
		setTimeout(() => {
			onClose();
		}, 2200);
	}

	const pad = (n: number) => n.toString().padStart(2, '0');
</script>

{#if isOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none"
	>
		<div
			class="relative w-full max-w-lg p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_40px_rgba(77,217,255,0.45)]"
		>
			<!-- Background Speed Lines -->
			<div class="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none"></div>

			<!-- Top Decorative Header -->
			<div
				class="relative z-10 flex items-center justify-between border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-3"
			>
				<div class="flex items-center gap-2">
					<DiamondEmblem size="sm" variant="cyan" />
					<span
						class="text-xs font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] tracking-widest uppercase"
					>
						TACTICAL RADAR DISPATCH // SECTOR 07
					</span>
				</div>
				<button
					onclick={onClose}
					class="p-1 hover:bg-slate-300 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
				>
					<X class="w-4 h-4" />
				</button>
			</div>

			<!-- Center Stage -->
			<div class="relative z-10 flex flex-col items-center justify-center py-6 text-center">
				{#if !foundMatch}
					<!-- Searching State -->
					<div class="relative w-28 h-28 flex items-center justify-center mb-4">
						<div
							class="absolute inset-0 border-2 border-dashed border-[#0284C7] dark:border-[#4DD9FF] rounded-full animate-spin [animation-duration:8s]"
						></div>
						<div
							class="absolute inset-2 border-2 border-[#CBD5E1] dark:border-[#1E2B3E] rounded-full"
						></div>
						<div
							class="absolute inset-4 bg-[#DFE5EC] dark:bg-[#131C2A] rounded-full flex items-center justify-center shadow-inner"
						>
							<Swords class="w-8 h-8 text-[#0284C7] dark:text-[#4DD9FF] animate-pulse" />
						</div>
					</div>

					<span
						class="text-xs font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider"
					>
						ESTABLISHING SECURE PROTOCOL LINK
					</span>
					<h3
						class="text-2xl font-black font-display uppercase italic text-[#1A2332] dark:text-white mt-1"
					>
						MATCHMAKING IN PROGRESS
					</h3>
					<p class="text-xs font-tech text-slate-600 dark:text-slate-400 mt-1 uppercase">
						QUEUED FOR // {gameMode}
					</p>

					<!-- Timer Box -->
					<div
						class="mt-5 px-4 py-2 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm flex items-center gap-2 shadow-sm"
					>
						<Clock class="w-4 h-4 text-[#0284C7] dark:text-[#4DD9FF]" />
						<span
							class="font-display font-black text-lg text-[#0284C7] dark:text-[#4DD9FF] tracking-widest"
						>
							{pad(Math.floor(seconds / 60))}:{pad(seconds % 60)}
						</span>
						<span
							class="text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase"
						>
							EST: 00:15
						</span>
					</div>

					<div class="mt-6">
						<HudButton variant="secondary" size="md" onclick={onClose}>CANCEL QUEUE</HudButton>
					</div>
				{:else}
					<!-- Match Found State -->
					<div class="flex items-center gap-2 mb-2">
						<Sparkles class="w-5 h-5 text-[#F59E0B] animate-bounce" />
						<span
							class="text-xs font-tech font-black text-[#F59E0B] uppercase tracking-widest animate-pulse"
						>
							// COMBAT INSTANCE SYNCHRONIZED
						</span>
					</div>

					<h2
						class="text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white"
					>
						MATCH READY!
					</h2>
					<p class="text-xs font-tech text-slate-600 dark:text-slate-400 mt-1 uppercase">
						ALL SQUAD PILOTS CONFIRMING NEURAL LINK (10 / 10)
					</p>

					<!-- Ready Grid -->
					<div class="grid grid-cols-5 gap-2 my-5 w-full max-w-sm">
						{#each Array(10) as _, idx}
							<div
								class="h-8 bg-white dark:bg-[#131C2A] border-2 clip-chamfer-sm flex items-center justify-center transition-all {readyPlayers.includes(
									idx
								)
									? 'border-[#10B981] text-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.5)]'
									: 'border-[#CBD5E1] dark:border-[#1E2B3E] text-slate-400'}"
							>
								{#if readyPlayers.includes(idx)}
									<CheckCircle2 class="w-4 h-4" />
								{:else}
									<span class="text-[10px] font-display font-bold">{idx + 1}</span>
								{/if}
							</div>
						{/each}
					</div>

					{#if !hasAccepted}
						<HudButton
							variant="cta"
							size="lg"
							glow
							onclick={handleAccept}
							class="min-w-[200px] text-lg font-black"
						>
							ACCEPT DEPLOYMENT
						</HudButton>
					{:else}
						<div
							class="px-6 py-3 bg-[#10B981]/20 border-2 border-[#10B981] text-[#10B981] clip-chamfer-md font-display font-black text-base uppercase italic tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.4)]"
						>
							AUTHENTICATED — LAUNCHING BATTLEFRAME
						</div>
					{/if}
				{/if}
			</div>
		</div>
	</div>
{/if}
