<script lang="ts">
	import {
		Sparkles,
		ShoppingBag,
		Shield,
		Zap,
		Search,
		Clock,
		ChevronRight,
		Award,
		Layers,
		Package,
		Palette
	} from 'lucide-svelte';
	import LimitedTimeRibbon from '$lib/components/common/LimitedTimeRibbon.svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';
	import PurchaseModal from '$lib/components/client/modals/PurchaseModal.svelte';
	import RechargeModal from '$lib/components/client/modals/RechargeModal.svelte';

	let { data }: { data: any } = $props();

	let nanites = $state(12450);

	const items = [
		{
			id: 'skin_aegis_prime',
			name: 'AEGIS DESTROYER // CELESTIAL STRIKE',
			subtitle: 'DIVINE CYBER CHASSIS',
			hero: 'AEGIS DESTROYER',
			category: 'skins',
			rarity: 'aspirant_legendary',
			price: 2400,
			originalPrice: 3200,
			isLimitedTime: true,
			description:
				'Forged from super-conducting celestial alloys with an ethereal neon propulsion trail and custom railgun audio stings.',
			perks: [
				'Custom Particle Railgun VFX',
				'Adaptive Hull Energy Shielding',
				'Exclusive Pilot Holo-Emblem'
			]
		},
		{
			id: 'bundle_omega_strike',
			name: 'OMEGA PROTOCOL FLEET BUNDLE',
			subtitle: 'COMPLETE ARSENAL UNLOCK',
			hero: 'FLEET BUNDLE',
			category: 'bundles',
			rarity: 'epic',
			price: 4800,
			originalPrice: 7200,
			discountPercent: 33,
			description:
				'Includes 3 high-tier ship skins, 1 commander holo-avatar, and 500 bonus nanites for rapid deployment.',
			perks: ['3 Vessel Polymer Skins', 'Valkyrie Avatar', '500 Bonus Nanites']
		},
		{
			id: 'bundle_amphibious_assault',
			name: 'ARCHIPELAGO ASSAULT BUNDLE',
			subtitle: 'LAND & SEA REQUISITION',
			hero: 'HOVERCRAFT + TANK',
			category: 'bundles',
			rarity: 'rare',
			price: 3200,
			originalPrice: 4000,
			discountPercent: 20,
			description:
				'Dual tactical camo pack containing arctic glacier camos for hovercraft and siege artillery.',
			perks: ['Glacier Hovercraft Skin', 'Titan Howitzer Camo']
		},
		{
			id: 'skin_battleship_obsidian',
			name: 'DREADNOUGHT // OBSIDIAN CORE',
			hero: 'DREADNOUGHT',
			category: 'skins',
			rarity: 'epic',
			price: 1600,
			description: 'Dark matter reactor hull with crimson laser targeting arrays.'
		},
		{
			id: 'skin_sub_ghost',
			name: 'SUBMARINE // PHANTOM GHOST',
			hero: 'PHANTOM SUBMARINE',
			category: 'skins',
			rarity: 'rare',
			price: 1200,
			description: 'Acoustic-dampening polymer coating designed for silent running.'
		},
		{
			id: 'skin_carrier_valkyrie',
			name: 'CARRIER // VALKYRIE DAWN',
			hero: 'VALKYRIE CARRIER',
			category: 'skins',
			rarity: 'epic',
			price: 1800,
			description: 'Gold-accented flagship plating with high-velocity drone launchers.'
		},
		{
			id: 'skin_tank_hyperion',
			name: 'TANK // HYPERION BARRICADE',
			hero: 'MAIN BATTLE TANK',
			category: 'skins',
			rarity: 'rare',
			price: 1100,
			description: 'Reinforced explosive-reactive armor tiles with desert hazard markings.'
		}
	];

	const featuredItem = items.find(
		(i) => i.isLimitedTime || i.rarity === 'aspirant_legendary'
	) || items[0];
	const bundleItems = items.filter((i) => i.category === 'bundles');
	const individualSkins = items.filter(
		(i) => i.category === 'skins' || (i.category !== 'bundles' && i.id !== featuredItem.id)
	);

	let selectedItem = $state<any | null>(null);
	let isPurchaseOpen = $state(false);
	let isRechargeOpen = $state(false);

	function handleSelectItem(item: any) {
		selectedItem = item;
		isPurchaseOpen = true;
	}

	function handleConfirmPurchase(item: any) {
		if (nanites >= item.price) {
			nanites -= item.price;
		}
	}

	function handleAddCurrency(amount: number) {
		nanites += amount;
	}
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Page Header -->
	<div
		class="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					SUPPLY & COMMISSARY DEPOT
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				BLACK MARKET & MUNITIONS REQUISITIONS
			</p>
		</div>

		<button
			onclick={() => (isRechargeOpen = true)}
			class="px-3.5 py-1.5 bg-[#131B27] hover:bg-[#1A2332] text-white hover:text-[#4DD9FF] text-xs font-display font-black uppercase tracking-wider clip-chamfer-sm border border-[#2B3B52] transition-colors cursor-pointer"
		>
			+ RECHARGE NANITES
		</button>
	</div>

	<!-- Top Tactical Currency Status Banner -->
	<div
		class="relative z-20 flex items-center justify-between p-3 sm:p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr shadow-sm mb-6"
	>
		<div class="flex flex-col">
			<span
				class="font-tech text-xs font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider"
			>
				// COMMISSARY TERMINAL
			</span>
			<span
				class="font-display font-black text-sm sm:text-base italic uppercase text-[#1A2332] dark:text-white"
			>
				SECTOR 04 DEPOT REQUISITIONS
			</span>
		</div>

		<div
			class="flex items-center gap-3 px-4 py-2 bg-white dark:bg-[#131C2A] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] skew-x-[-10deg] shadow-sm"
		>
			<span
				class="font-tech text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider skew-x-[10deg]"
			>
				TACTICAL RESERVES
			</span>
			<span
				class="font-display font-black text-lg sm:text-xl text-[#0284C7] dark:text-[#4DD9FF] skew-x-[10deg]"
			>
				◈ {nanites.toLocaleString()} NANITES
			</span>
		</div>
	</div>

	<div class="relative z-20 flex-1 flex flex-col gap-8 pb-10">
		<!-- SECTION 1: FEATURED SUPPLY DROPS -->
		{#if featuredItem}
			<section class="flex flex-col gap-3">
				<div
					class="flex items-center gap-2 border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] pb-2"
				>
					<span class="text-[#0284C7] dark:text-[#4DD9FF] font-black">★</span>
					<h3
						class="font-display font-black text-lg uppercase italic tracking-wider text-[#1A2332] dark:text-white"
					>
						FEATURED SUPPLY DROPS
					</h3>
				</div>

				<div
					class="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_12px_32px_rgba(0,0,0,0.3),0_0_24px_rgba(77,217,255,0.3)]"
				>
					<div class="flex flex-col lg:flex-row items-center justify-between gap-6">
						<!-- Left Info -->
						<div class="flex-1 max-w-2xl">
							<div class="flex flex-wrap items-center gap-2.5 mb-2.5">
								<LimitedTimeRibbon initialSeconds={86400 * 3 + 14200} />
								<span
									class="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm border border-[#4DD9FF]"
								>
									{featuredItem.rarity.replace('_', ' ').toUpperCase()}
								</span>
							</div>

							<h2
								class="text-2xl sm:text-3xl lg:text-4xl font-black font-display uppercase italic text-[#1A2332] dark:text-white leading-tight"
							>
								{featuredItem.name}
							</h2>
							<p
								class="text-xs sm:text-sm font-tech font-bold text-slate-600 dark:text-slate-300 uppercase mt-1"
							>
								BATTLEFRAME // {featuredItem.hero} — {featuredItem.subtitle}
							</p>

							<p
								class="text-xs sm:text-sm font-tech text-slate-700 dark:text-slate-300 mt-3 leading-relaxed"
							>
								{featuredItem.description}
							</p>

							<!-- Perks List -->
							<div class="flex flex-wrap gap-2 mt-4">
								{#each featuredItem.perks as perk}
									<div
										class="flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-xs font-tech font-bold text-[#1A2332] dark:text-white shadow-sm"
									>
										<Sparkles class="w-3.5 h-3.5 text-[#0284C7] dark:text-[#4DD9FF]" />
										<span>{perk}</span>
									</div>
								{/each}
							</div>
						</div>

						<!-- Right Requisition Box -->
						<div class="flex flex-col items-center gap-3 shrink-0 w-full sm:w-auto">
							<div
								class="p-4 bg-white dark:bg-[#131C2A] text-center border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr min-w-[220px] shadow-sm"
							>
								<span
									class="text-[10px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
								>
									REQUISITION COST
								</span>
								<div
									class="font-display font-black text-2xl sm:text-3xl text-[#0284C7] dark:text-[#4DD9FF] mt-1"
								>
									{featuredItem.price.toLocaleString()} NANITES
								</div>
								{#if featuredItem.originalPrice}
									<span
										class="text-xs font-tech text-slate-400 line-through block mt-0.5"
									>
										ORIGINAL: {featuredItem.originalPrice.toLocaleString()}
									</span>
								{/if}
							</div>

							<HudButton
								variant="cta"
								size="lg"
								glow
								onclick={() => handleSelectItem(featuredItem)}
								class="w-full min-w-[220px] text-base"
							>
								REQUISITION NOW
							</HudButton>
						</div>
					</div>
				</div>
			</section>
		{/if}

		<!-- SECTION 2: FLEET BUNDLE PACKS -->
		{#if bundleItems.length > 0}
			<section class="flex flex-col gap-3">
				<div
					class="flex items-center gap-2 border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] pb-2"
				>
					<span class="text-[#0284C7] dark:text-[#4DD9FF] font-black">◈</span>
					<h3
						class="font-display font-black text-lg uppercase italic tracking-wider text-[#1A2332] dark:text-white"
					>
						FLEET BUNDLE PACKS
					</h3>
				</div>

				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{#each bundleItems as bundle (bundle.id)}
						<div
							onclick={() => handleSelectItem(bundle)}
							class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] clip-diagonal-tr shadow-md flex flex-col justify-between cursor-pointer transition-all hover:-translate-y-1"
							role="button"
							tabindex="0"
							onkeydown={(e) => e.key === 'Enter' && handleSelectItem(bundle)}
						>
							<div>
								<div class="flex items-center justify-between mb-2">
									<span
										class="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[9px] font-tech font-bold uppercase rounded"
									>
										MEGA BUNDLE
									</span>
									{#if bundle.discountPercent}
										<span
											class="px-2 py-0.5 bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-800 text-[10px] font-display font-black rounded"
										>
											-{bundle.discountPercent}% OFF
										</span>
									{/if}
								</div>

								<div
									class="h-32 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded-lg flex items-center justify-center mb-3 shadow-inner"
								>
									<Package class="w-12 h-12 text-[#0284C7] dark:text-[#4DD9FF]" />
								</div>

								<h4
									class="font-display font-black text-lg uppercase italic text-[#1A2332] dark:text-white leading-tight"
								>
									{bundle.name}
								</h4>
								<p class="text-xs font-tech text-slate-600 dark:text-slate-300 mt-1">
									{bundle.description}
								</p>
							</div>

							<div
								class="mt-4 pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-between"
							>
								<div>
									<span
										class="font-display font-black text-xl text-[#0284C7] dark:text-[#4DD9FF]"
									>
										{bundle.price.toLocaleString()} NANITES
									</span>
								</div>

								<span
									class="px-3 py-1 bg-[#131B27] text-white hover:text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm"
								>
									INSPECT ›
								</span>
							</div>
						</div>
					{/each}
				</div>
			</section>
		{/if}

		<!-- SECTION 3: INDIVIDUAL LIVERY & CASINGS -->
		<section class="flex flex-col gap-3">
			<div
				class="flex items-center gap-2 border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] pb-2"
			>
				<span class="text-[#0284C7] dark:text-[#4DD9FF] font-black">⬡</span>
				<h3
					class="font-display font-black text-lg uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					INDIVIDUAL LIVERY & CASINGS
				</h3>
			</div>

			<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
				{#each individualSkins as skin (skin.id)}
					<div
						onclick={() => handleSelectItem(skin)}
						class="bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] hover:bg-white dark:hover:bg-[#121A28] clip-chamfer-md shadow-md flex flex-col justify-between cursor-pointer transition-all overflow-hidden hover:-translate-y-1"
						role="button"
						tabindex="0"
						onkeydown={(e) => e.key === 'Enter' && handleSelectItem(skin)}
					>
						<!-- Banner Stage with Unit Icon -->
						<div
							class="h-28 bg-[#DFE5EC] dark:bg-[#080D15] border-b border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-center relative overflow-hidden"
						>
							<div
								class="absolute inset-0 bg-speed-lines opacity-20 pointer-events-none"
							></div>
							<div
								class="w-14 h-14 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded-xl flex items-center justify-center shadow-sm"
							>
								<Palette class="w-7 h-7 text-[#0284C7] dark:text-[#4DD9FF]" />
							</div>
						</div>

						<!-- Skin Info -->
						<div class="p-3.5 flex flex-col justify-between flex-1">
							<div>
								<h4
									class="font-display font-black text-sm uppercase italic text-[#1A2332] dark:text-white truncate"
								>
									{skin.name}
								</h4>
								<span
									class="font-tech text-[10px] font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase block mt-0.5"
								>
									{skin.hero}
								</span>
							</div>

							<div
								class="mt-3 pt-2 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-between"
							>
								<span
									class="font-display font-black text-base text-[#0284C7] dark:text-[#4DD9FF]"
								>
									{skin.price.toLocaleString()} NANITES
								</span>
								<span
									class="px-2 py-0.5 text-[9px] font-tech font-bold uppercase rounded {skin.rarity ===
									'aspirant_legendary'
										? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
										: skin.rarity === 'epic'
											? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700'
											: 'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-700'}"
								>
									{skin.rarity.replace('_', ' ').toUpperCase()}
								</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</div>

	<!-- Modals -->
	<PurchaseModal
		item={selectedItem}
		isOpen={isPurchaseOpen}
		naniteBalance={nanites}
		onClose={() => {
			isPurchaseOpen = false;
			selectedItem = null;
		}}
		onConfirmPurchase={handleConfirmPurchase}
	/>

	<RechargeModal
		isOpen={isRechargeOpen}
		onClose={() => (isRechargeOpen = false)}
		onAddCurrency={handleAddCurrency}
	/>
</div>
