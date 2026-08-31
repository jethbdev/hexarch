<script lang="ts">
	import { X, Sparkles, Check, AlertCircle, Shield, Zap } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';

	interface Props {
		item: any | null;
		isOpen: boolean;
		naniteBalance?: number;
		onClose: () => void;
		onConfirmPurchase?: (item: any) => void;
	}

	let {
		item,
		isOpen,
		naniteBalance = 12450,
		onClose,
		onConfirmPurchase
	}: Props = $props();

	let purchased = $state(false);
	let errorMsg = $state<string | null>(null);

	const canAfford = $derived(item ? naniteBalance >= item.price : false);

	function handlePurchase() {
		if (!item) return;
		if (!canAfford) {
			errorMsg = 'INSUFFICIENT CURRENCY FOR PROTOCOL SYNC';
			return;
		}

		purchased = true;
		errorMsg = null;
		if (onConfirmPurchase) onConfirmPurchase(item);

		setTimeout(() => {
			purchased = false;
			onClose();
		}, 2000);
	}
</script>

{#if isOpen && item}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none"
	>
		<div
			class="relative w-full max-w-lg p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_35px_rgba(77,217,255,0.4)]"
		>
			<div class="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none"></div>

			<!-- Modal Header -->
			<div
				class="relative z-10 flex items-center justify-between border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-3"
			>
				<div class="flex items-center gap-2">
					<div class="w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF]"></div>
					<h3
						class="text-lg font-bold font-display uppercase tracking-wider text-[#1A2332] dark:text-white leading-none"
					>
						{purchased ? 'ACQUISITION CONFIRMED' : 'REQUISITION PROTOCOL'}
					</h3>
				</div>
				{#if !purchased}
					<button
						onclick={onClose}
						class="p-1 hover:bg-slate-300 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
					>
						<X class="w-4 h-4" />
					</button>
				{/if}
			</div>

			<!-- Center Modal Content -->
			{#if !purchased}
				<div class="relative z-10 py-5 flex flex-col items-center text-center">
					<div
						class="w-20 h-20 bg-white dark:bg-[#131C2A] border-2 border-[#4DD9FF] rounded-2xl flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(77,217,255,0.3)]"
					>
						<Sparkles class="w-9 h-9 text-[#4DD9FF]" />
					</div>

					<span
						class="text-[10px] font-tech font-extrabold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest"
					>
						{item.hero || 'TACTICAL FRAME'} // {item.category?.toUpperCase() || 'LIVERY'}
					</span>
					<h2
						class="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white leading-tight mt-0.5"
					>
						{item.name}
					</h2>
					<p class="text-xs font-tech text-slate-600 dark:text-slate-400 mt-2 max-w-sm">
						{item.description}
					</p>

					<!-- Price Box -->
					<div
						class="mt-4 p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm w-full max-w-xs flex items-center justify-between"
					>
						<span
							class="text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase"
						>
							ACQUISITION PRICE:
						</span>
						<span
							class="font-display font-black text-lg text-[#0284C7] dark:text-[#4DD9FF]"
						>
							◈ {item.price?.toLocaleString()} NANITES
						</span>
					</div>

					{#if errorMsg}
						<div
							class="mt-3 flex items-center gap-1.5 text-xs font-tech font-bold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950/60 p-2 rounded border border-red-300 dark:border-red-800"
						>
							<AlertCircle class="w-4 h-4" />
							<span>{errorMsg}</span>
						</div>
					{/if}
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
						disabled={!canAfford}
						onclick={handlePurchase}
					>
						CONFIRM REQUISITION
					</HudButton>
				</div>
			{:else}
				<!-- Purchased State -->
				<div class="relative z-10 py-8 flex flex-col items-center text-center">
					<div
						class="w-16 h-16 bg-[#10B981]/20 border-2 border-[#10B981] rounded-full flex items-center justify-center mb-3 shadow-[0_0_25px_rgba(16,185,129,0.5)]"
					>
						<Check class="w-8 h-8 text-[#10B981]" />
					</div>
					<h3
						class="text-2xl font-black font-display uppercase italic text-[#1A2332] dark:text-white"
					>
						EQUIPMENT REQUISITIONED!
					</h3>
					<p class="text-xs font-tech text-slate-600 dark:text-slate-400 mt-1 uppercase">
						{item.name} TRANSFERRED TO PILOT DRY DOCK
					</p>
				</div>
			{/if}
		</div>
	</div>
{/if}
