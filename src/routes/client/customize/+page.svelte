<script lang="ts">
	import {
		Palette,
		Layers,
		Music,
		Check,
		Lock,
		Sparkles,
		Play,
		Volume2,
		Shield,
		Eye,
		Flame,
		Award
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';

	let activeTab = $state<'board' | 'camo' | 'banner' | 'soundtrack'>('board');
	let selectedId = $state<string>('custom-board-1');
	let isPlayingAudio = $state(false);

	let items = $state([
		{
			id: 'custom-board-1',
			type: 'board',
			name: 'SANCTUARY GRID 01',
			description: 'Pristine white ceramic hexagonal grid with glowing teal energy lines.',
			previewColor: 'linear-gradient(135deg, #1E293B, #0F172A)',
			isEquipped: true,
			rarity: 'LEGENDARY'
		},
		{
			id: 'custom-board-2',
			type: 'board',
			name: 'CYBER FRONTIER',
			description: 'Industrial dark carbon hex plate with hazard laser boundaries.',
			previewColor: 'linear-gradient(135deg, #334155, #1E293B)',
			isEquipped: false,
			rarity: 'EPIC'
		},
		{
			id: 'custom-camo-1',
			type: 'camo',
			name: 'GLACIER CYAN CAMO',
			description: 'Matte ceramic polymer finish reflecting sub-zero arctic waters.',
			previewColor: 'linear-gradient(135deg, #4DD9FF, #0284C7)',
			isEquipped: true,
			rarity: 'EPIC'
		},
		{
			id: 'custom-camo-2',
			type: 'camo',
			name: 'VOLCANIC OBSIDIAN',
			description: 'Thermal-resistant heat shielding for deep tectonic ocean rifts.',
			previewColor: 'linear-gradient(135deg, #EF4444, #7F1D1D)',
			isEquipped: false,
			rarity: 'RARE'
		},
		{
			id: 'custom-sound-1',
			type: 'soundtrack',
			name: 'NEURAL PULSE THEME',
			description: 'Hyper-kinetic synthwave score composed for Aspirants skirmishes.',
			previewColor: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
			isEquipped: true,
			rarity: 'LEGENDARY'
		}
	]);

	const tabs = [
		{ id: 'board' as const, label: 'HEX BOARD ARENAS', icon: Layers },
		{ id: 'camo' as const, label: 'HULL CAMO & DECALS', icon: Palette },
		{ id: 'soundtrack' as const, label: 'BATTLE SOUNDTRACKS', icon: Music }
	];

	const filteredItems = $derived(items.filter((item) => item.type === activeTab));
	const selectedItem = $derived(
		items.find((item) => item.id === selectedId) || filteredItems[0] || items[0]
	);

	function handleEquip(targetItem: any) {
		items = items.map((item) => {
			if (item.type === targetItem.type) {
				return { ...item, isEquipped: item.id === targetItem.id };
			}
			return item;
		});
	}
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Screen Header -->
	<div
		class="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-5"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332] dark:text-white"
				>
					CUSTOMIZATION VAULT // LOADOUT MATRIX
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				HEX ARENA SKINS, HULL CAMO ALLOYS, BATTLE THEMES & BANNERS
			</p>
		</div>

		<!-- Tab Group -->
		<div
			class="flex flex-wrap items-center gap-1.5 bg-[#E8ECF0] dark:bg-[#0E1522] p-1.5 rounded-full border-2 border-[#CBD5E1] dark:border-[#1E2B3E] shadow-sm max-w-full overflow-x-auto"
		>
			{#each tabs as tab}
				{@const Icon = tab.icon}
				{@const isActive = activeTab === tab.id}
				<button
					onclick={() => {
						activeTab = tab.id;
						const first = items.find((i) => i.type === tab.id);
						if (first) selectedId = first.id;
					}}
					class="
						flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all cursor-pointer
						{isActive
						? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.4)]'
						: 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}
					"
				>
					<Icon class="w-3.5 h-3.5" />
					<span>{tab.label}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Main 2-Column Split: Showcase Preview + Selection Grid -->
	<div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
		<!-- Left: Big Showcase Preview -->
		<div class="lg:col-span-6 flex flex-col">
			{#if selectedItem}
				<div
					class="p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-lg flex flex-col justify-between flex-1"
				>
					<div>
						<div
							class="border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-3 mb-4 flex items-center justify-between"
						>
							<div>
								<span
									class="text-[10px] font-tech font-extrabold text-[#0284C7] dark:text-[#4DD9FF] tracking-widest uppercase block"
								>
									// ACTIVE PREVIEW
								</span>
								<h3
									class="text-2xl font-black font-display uppercase italic text-[#1A2332] dark:text-white"
								>
									{selectedItem.name}
								</h3>
							</div>

							{#if selectedItem.isEquipped}
								<span
									class="px-2 py-0.5 bg-[#10b981]/20 text-[#10b981] border border-[#10b981] text-xs font-display font-black uppercase rounded"
								>
									EQUIPPED
								</span>
							{/if}
						</div>

						<!-- Big Viewport Canvas -->
						<div
							class="w-full h-64 rounded-xl border-2 border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-center relative overflow-hidden shadow-inner mb-4"
							style="background: {selectedItem.previewColor};"
						>
							<div class="absolute inset-0 bg-hex-grid opacity-30"></div>
							<div
								class="relative z-10 w-24 h-24 bg-[#131B27]/90 border-2 border-[#4DD9FF] rounded-2xl flex items-center justify-center text-[#4DD9FF] shadow-[0_0_30px_rgba(77,217,255,0.4)]"
							>
								{#if selectedItem.type === 'board'}
									<Layers class="w-12 h-12" />
								{:else if selectedItem.type === 'camo'}
									<Palette class="w-12 h-12" />
								{:else}
									<Music class="w-12 h-12" />
								{/if}
							</div>
						</div>

						<p class="text-xs font-tech text-slate-600 dark:text-slate-300 leading-relaxed">
							{selectedItem.description}
						</p>
					</div>

					<div class="mt-6 pt-4 border-t border-[#CBD5E1] dark:border-[#1E2B3E]">
						<HudButton
							variant="cta"
							size="lg"
							glow
							disabled={selectedItem.isEquipped}
							onclick={() => handleEquip(selectedItem)}
							class="w-full"
						>
							{selectedItem.isEquipped ? 'CURRENTLY ACTIVE' : 'EQUIP TO PROTOCOL'}
						</HudButton>
					</div>
				</div>
			{/if}
		</div>

		<!-- Right: Item Selection Grid -->
		<div class="lg:col-span-6 flex flex-col gap-3">
			<div
				class="flex items-center justify-between pb-2 border-b border-[#CBD5E1] dark:border-[#1E2B3E]"
			>
				<span
					class="font-display font-black text-sm uppercase italic text-[#1A2332] dark:text-white"
				>
					// VAULT INVENTORY ({filteredItems.length})
				</span>
			</div>

			<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
				{#each filteredItems as item (item.id)}
					{@const isSelected = selectedId === item.id}
					<div
						onclick={() => (selectedId = item.id)}
						class="
							p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:-translate-y-1
							{isSelected
							? 'border-[#0284C7] dark:border-[#4DD9FF] bg-white dark:bg-[#131C2A] shadow-[0_0_15px_rgba(77,217,255,0.3)]'
							: 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-slate-400'}
						"
						role="button"
						tabindex="0"
						onkeydown={(e) => e.key === 'Enter' && (selectedId = item.id)}
					>
						<div class="flex items-center justify-between">
							<div
								class="w-8 h-8 rounded-full border border-slate-400"
								style="background: {item.previewColor};"
							></div>
							{#if item.isEquipped}
								<span
									class="px-1.5 py-0.2 bg-[#10b981]/20 text-[#10b981] text-[9px] font-display font-black uppercase rounded"
								>
									ACTIVE
								</span>
							{/if}
						</div>

						<div>
							<h4
								class="font-display font-black text-base uppercase italic text-[#1A2332] dark:text-white leading-tight"
							>
								{item.name}
							</h4>
							<p class="text-[11px] font-tech text-slate-500 line-clamp-2 mt-1">
								{item.description}
							</p>
						</div>

						<div
							class="pt-2 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-between text-xs font-tech font-bold"
						>
							<span class="text-[#0284C7] dark:text-[#4DD9FF]">{item.rarity}</span>
							<span class="text-slate-500">SELECT ›</span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
