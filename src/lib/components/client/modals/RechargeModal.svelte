<script lang="ts">
	import { X, Zap, Shield, Sparkles, Check } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';

	interface Props {
		isOpen: boolean;
		onClose: () => void;
		onAddCurrency?: (amount: number) => void;
	}

	let {
		isOpen,
		onClose,
		onAddCurrency
	}: Props = $props();

	const packages = [
		{ amount: 500, bonus: 0, cost: '$4.99', popular: false },
		{ amount: 1200, bonus: 100, cost: '$9.99', popular: false },
		{ amount: 2600, bonus: 300, cost: '$19.99', popular: true },
		{ amount: 6800, bonus: 1200, cost: '$49.99', popular: false }
	];

	function handleBuyPackage(amount: number, bonus: number) {
		if (onAddCurrency) onAddCurrency(amount + bonus);
		onClose();
	}
</script>

{#if isOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none"
	>
		<div
			class="relative w-full max-w-xl p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_35px_rgba(77,217,255,0.4)]"
		>
			<div class="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none"></div>

			<!-- Header -->
			<div
				class="relative z-10 flex items-center justify-between border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-3"
			>
				<div class="flex items-center gap-2">
					<div class="w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF]"></div>
					<h3
						class="text-lg font-bold font-display uppercase tracking-wider text-[#1A2332] dark:text-white leading-none"
					>
						RECHARGE NANITE RESERVES
					</h3>
				</div>
				<button
					onclick={onClose}
					class="p-1 hover:bg-slate-300 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
				>
					<X class="w-4 h-4" />
				</button>
			</div>

			<!-- Grid of Nanite Packages -->
			<div class="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-5">
				{#each packages as pkg}
					<div
						class="
							relative p-4 bg-white dark:bg-[#131C2A] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF]
							clip-chamfer-md flex flex-col justify-between transition-all duration-150 shadow-sm
							{pkg.popular ? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_15px_rgba(77,217,255,0.25)]' : ''}
						"
					>
						{#if pkg.popular}
							<div
								class="absolute -top-2.5 right-3 px-2 py-0.2 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-[9px] font-display font-black uppercase rounded shadow-sm"
							>
								BEST VALUE
							</div>
						{/if}

						<div>
							<div class="flex items-center gap-1.5 text-[#0284C7] dark:text-[#4DD9FF] mb-1">
								<span class="font-display font-black text-xl">◈</span>
								<span class="font-display font-black text-xl text-[#1A2332] dark:text-white">
									{pkg.amount.toLocaleString()}
								</span>
							</div>

							{#if pkg.bonus > 0}
								<span
									class="inline-block px-1.5 py-0.2 bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/40 text-[9px] font-tech font-bold uppercase rounded mb-2"
								>
									+{pkg.bonus} BONUS NANITES
								</span>
							{/if}
						</div>

						<button
							onclick={() => handleBuyPackage(pkg.amount, pkg.bonus)}
							class="w-full mt-3 py-2 bg-[#131B27] hover:bg-[#1A2332] text-white hover:text-[#4DD9FF] border border-[#2B3B52] hover:border-[#4DD9FF] font-display font-black text-sm uppercase tracking-wider clip-chamfer-sm transition-colors cursor-pointer"
						>
							{pkg.cost}
						</button>
					</div>
				{/each}
			</div>

			<!-- Footer -->
			<div
				class="relative z-10 flex items-center justify-between pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] text-xs font-tech text-slate-500 dark:text-slate-400"
			>
				<span>SECURE PROTOCOL ENCRYPTION</span>
				<HudButton variant="secondary" size="sm" onclick={onClose}>CLOSE</HudButton>
			</div>
		</div>
	</div>
{/if}
