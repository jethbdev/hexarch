<script lang="ts">
	import {
		Shield,
		Crosshair,
		Zap,
		Gauge,
		Cpu,
		Layers,
		ChevronRight,
		Sparkles,
		Radio,
		Lock,
		Check,
		Eye,
		Palette,
		Music,
		MapPin,
		Smile,
		Anchor,
		Compass
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import FilterTabs from '$lib/components/common/FilterTabs.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';

	let { data }: { data: any } = $props();
	const serverUnits = $derived(data?.units ?? []);

	// Default fleet roster fallback if data is empty
	const defaultUnits = [
		{
			id: 'destroyer_01',
			slug: 'destroyer',
			name: 'AEGIS DESTROYER',
			category: 'sea',
			role: 'FAST ESCORT',
			designation: 'DDG-820',
			stats: { hullHealth: 220, mobility: 4, range: 3, firepower: 75 },
			specialAbility: {
				name: 'RADAR PULSE',
				desc: 'Reveals all submerged and cloaked enemy vessels within a 4-HEX radius for 2 turns.'
			}
		},
		{
			id: 'battleship_01',
			slug: 'battleship',
			name: 'DREADNOUGHT BATTLESHIP',
			category: 'sea',
			role: 'CAPITAL SHIP',
			designation: 'BB-901',
			stats: { hullHealth: 380, mobility: 2, range: 5, firepower: 98 },
			specialAbility: {
				name: 'SALVO OVERLOAD',
				desc: 'Fires twin heavy cannon shells across long distance, dealing double critical impact to armor.'
			}
		},
		{
			id: 'submarine_01',
			slug: 'submarine',
			name: 'PHANTOM SUBMARINE',
			category: 'sea',
			role: 'STEALTH HUNTER',
			designation: 'SSN-404',
			stats: { hullHealth: 160, mobility: 3, range: 2, firepower: 88 },
			specialAbility: {
				name: 'SILENT RUN',
				desc: 'Submerges below surface depth, granting complete untargetability until torpedo launch.'
			}
		},
		{
			id: 'carrier_01',
			slug: 'carrier',
			name: 'VALKYRIE CARRIER',
			category: 'sea',
			role: 'FLEET FLAGSHIP',
			designation: 'CVN-77',
			stats: { hullHealth: 340, mobility: 2, range: 6, firepower: 65 },
			specialAbility: {
				name: 'DRONE SWARM',
				desc: 'Launches 4 autonomous attack drones to strike high-value armored targets anywhere on map.'
			}
		},
		{
			id: 'tank_01',
			slug: 'tank',
			name: 'HYPERION MAIN BATTLE TANK',
			category: 'land',
			role: 'ARMORED SPEARHEAD',
			designation: 'MBT-99X',
			stats: { hullHealth: 280, mobility: 3, range: 3, firepower: 85 },
			specialAbility: {
				name: 'SIEGE STANCE',
				desc: 'Locks chassis into defensive barricade, gaining +50% armor and +1 firing range.'
			}
		},
		{
			id: 'artillery_01',
			slug: 'artillery',
			name: 'TITAN SIEGE HOWITZER',
			category: 'land',
			role: 'LONG-RANGE SIEGE',
			designation: 'SPG-155',
			stats: { hullHealth: 140, mobility: 2, range: 5, firepower: 92 },
			specialAbility: {
				name: 'BOMBARDMENT ARC',
				desc: 'Deals massive area-of-effect blast damage that suppresses enemy mobility in 2-HEX radius.'
			}
		},
		{
			id: 'hovercraft_01',
			slug: 'hovercraft',
			name: 'AMPHIBIOUS HOVERCRAFT',
			category: 'amphibious',
			role: 'RAPID INFILTRATOR',
			designation: 'LCAC-22',
			stats: { hullHealth: 190, mobility: 5, range: 2, firepower: 60 },
			specialAbility: {
				name: 'SHORE INVASION',
				desc: 'Transits seamlessly between ocean water and land terrain without incurring movement penalties.'
			}
		}
	];

	const units = $derived(
		serverUnits && serverUnits.length > 0
			? serverUnits.map((u: any, idx: number) => ({
					id: u.id || `unit_${idx}`,
					slug: u.slug || u.name?.toLowerCase().replace(/\s+/g, '_') || 'destroyer',
					name: u.name || 'VESSEL',
					category: u.category?.toLowerCase() || 'sea',
					role: u.role || 'COMBAT FRAME',
					designation: u.designation || `HEX-${100 + idx}`,
					stats: {
						hullHealth: u.hpStat || u.stats?.hp || 200,
						mobility: u.movRange || u.stats?.move || 3,
						range: u.atkRange || u.stats?.range || 3,
						firepower: u.dmgStat || u.stats?.atk || 75
					},
					specialAbility: {
						name: u.skillName || 'TACTICAL PROTOCOL',
						desc: u.skillDesc || 'Deploys combat telemetry enhancements to nearby fleet frames.'
					}
				}))
			: defaultUnits
	);

	let activeFilter = $state<string>('all');
	let selectedUnitIndex = $state<number>(0);
	let activeViewMode = $state<'spotlight' | 'customize'>('spotlight');
	let activeCustoCategory = $state<'camo' | 'board' | 'soundtrack'>('camo');

	let customItems = $state([
		{
			id: 'camo_01',
			type: 'camo',
			name: 'GLACIER CYAN CAMO',
			description: 'Matte ceramic polymer finish reflecting sub-zero arctic waters.',
			previewColor: 'linear-gradient(135deg, #4DD9FF, #0284C7)',
			isEquipped: true
		},
		{
			id: 'camo_02',
			type: 'camo',
			name: 'VOLCANIC OBSIDIAN',
			description: 'Thermal-resistant heat shielding for deep tectonic ocean rifts.',
			previewColor: 'linear-gradient(135deg, #EF4444, #7F1D1D)',
			isEquipped: false
		},
		{
			id: 'board_01',
			type: 'board',
			name: 'SANCTUARY SECTOR 07',
			description: 'High-tech hexagonal battle grid with pulsating energy conduits.',
			previewColor: 'linear-gradient(135deg, #1E293B, #0F172A)',
			isEquipped: true
		},
		{
			id: 'sound_01',
			type: 'soundtrack',
			name: 'NEURAL PULSE THEME',
			description: 'Hyper-kinetic synthwave score composed for Aspirants skirmishes.',
			previewColor: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
			isEquipped: true
		}
	]);

	const tabs = [
		{ key: 'all', label: 'ALL UNITS' },
		{ key: 'sea', label: 'NAVAL SURFACE' },
		{ key: 'land', label: 'ARMORED LAND' },
		{ key: 'amphibious', label: 'AMPHIBIOUS' }
	];

	const filteredUnits = $derived(
		units.filter((u: any) =>
			activeFilter === 'all' ? true : u.category?.toLowerCase() === activeFilter.toLowerCase()
		)
	);

	const selectedUnit = $derived(filteredUnits[selectedUnitIndex] || filteredUnits[0] || units[0]);
	const SkinComp = $derived(selectedUnit ? UNIT_SKIN_MAP[selectedUnit.slug] : null);

	function handleEquipItem(id: string, type: string) {
		customItems = customItems.map((item) => {
			if (item.type === type) {
				return { ...item, isEquipped: item.id === id };
			}
			return item;
		});
	}

	const filteredCustoItems = $derived(
		customItems.filter((i) => i.type === activeCustoCategory)
	);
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
					COMBAT ARMORY
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				{units.length} LAND & NAVAL UNITS REGISTERED TO COMMAND
			</p>
		</div>

		<!-- View Mode Toggle: Spotlight Specs vs Drydock & Camo -->
		<div class="flex items-center gap-2">
			<div
				class="flex items-center bg-[#E8ECF0] dark:bg-[#0E1522] p-1 border-2 border-[#94A3B8] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm"
			>
				<button
					onclick={() => (activeViewMode = 'spotlight')}
					class="px-3.5 py-1 text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer {activeViewMode ===
					'spotlight'
						? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
						: 'text-slate-600 dark:text-slate-300 hover:text-[#1A2332] dark:hover:text-white'}"
				>
					COMBAT SPECS
				</button>
				<button
					onclick={() => (activeViewMode = 'customize')}
					class="px-3.5 py-1 text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 {activeViewMode ===
					'customize'
						? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
						: 'text-slate-600 dark:text-slate-300 hover:text-[#1A2332] dark:hover:text-white'}"
				>
					<Palette class="w-3.5 h-3.5" />
					<span>DRYDOCK & CAMO</span>
				</button>
			</div>
		</div>
	</div>

	<!-- Filter Tabs Bar -->
	<div class="relative z-20 mb-6">
		<FilterTabs
			{tabs}
			active={activeFilter}
			onchange={(k) => {
				activeFilter = k;
				selectedUnitIndex = 0;
			}}
		/>
	</div>

	<!-- Main Two-Column Split Layout -->
	<div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
		<!-- Left Column: Hero Spotlight Card -->
		<div class="lg:col-span-5 flex flex-col">
			{#if activeViewMode === 'spotlight'}
				<div
					class="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-[0_16px_36px_rgba(0,0,0,0.3)] flex flex-col gap-4"
				>
					<!-- Spotlight Header -->
					<div class="border-b border-[#1A2332]/15 dark:border-white/10 pb-3">
						<span
							class="text-[10px] font-tech font-extrabold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest block mb-1"
						>
							// UNIT SPOTLIGHT
						</span>
						<h2
							class="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white leading-none"
						>
							{selectedUnit.name}
						</h2>
						<div class="flex items-center gap-2 mt-2">
							<span
								class="px-2 py-0.5 text-[10px] font-display font-black uppercase clip-chamfer-sm border {selectedUnit.category ===
								'land'
									? 'border-[#10B981] text-[#10B981] bg-[#10B981]/15'
									: selectedUnit.category === 'amphibious'
										? 'border-[#F59E0B] text-[#F59E0B] bg-[#F59E0B]/15'
										: 'border-[#0284C7] text-[#0284C7] bg-[#0284C7]/15'}"
							>
								{(selectedUnit.category || 'SEA').toUpperCase()}
							</span>
							<span
								class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase"
							>
								{selectedUnit.role} • {selectedUnit.designation}
							</span>
						</div>
					</div>

					<!-- 3D Holographic Pedestal Viewport -->
					<div
						class="relative w-full h-44 bg-[#DFE5EC] dark:bg-[#080D15] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md flex items-center justify-center overflow-hidden shadow-inner"
					>
						<div class="absolute inset-0 bg-speed-lines opacity-25 pointer-events-none"></div>

						<!-- Rotating Rings & Platform -->
						<div
							class="absolute bottom-2 w-48 h-10 flex items-center justify-center pointer-events-none"
						>
							<div
								class="w-44 h-10 rounded-full border border-[#0284C7]/40 dark:border-[#4DD9FF]/40 transform -rotate-x-70 shadow-sm"
							></div>
							<div
								class="absolute w-28 h-6 rounded-full border border-[#0284C7]/60 dark:border-[#4DD9FF]/60 transform -rotate-x-70"
							></div>
						</div>

						<!-- Unit Centerpiece -->
						<div class="relative z-10 flex flex-col items-center">
							{#if SkinComp}
								<SkinComp size={120} />
							{:else}
								<div
									class="w-20 h-20 bg-[#131B27] border-2 border-[#4DD9FF] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(77,217,255,0.4)]"
								>
									<span class="font-display font-black text-3xl text-[#4DD9FF]">
										{selectedUnit.name.charAt(0)}
									</span>
								</div>
							{/if}
						</div>
					</div>

					<!-- Combat Specs Matrix with Color-Coded Progress Bars -->
					<div
						class="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm space-y-2.5 shadow-sm"
					>
						<!-- Hull Integrity (Green) -->
						<div class="flex items-center justify-between text-xs font-tech">
							<span class="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase"
								>HULL INTEGRITY</span
							>
							<div
								class="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3"
							>
								<div
									class="h-full bg-[#10B981]"
									style="width: {Math.min(100, (selectedUnit.stats.hullHealth / 400) * 100)}%;"
								></div>
							</div>
							<span
								class="font-display font-black text-sm text-[#10B981] w-16 text-right"
							>
								{selectedUnit.stats.hullHealth} HP
							</span>
						</div>

						<!-- Propulsion Speed (Cyan) -->
						<div class="flex items-center justify-between text-xs font-tech">
							<span class="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase"
								>PROPULSION SPEED</span
							>
							<div
								class="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3"
							>
								<div
									class="h-full bg-[#0284C7] dark:bg-[#4DD9FF]"
									style="width: {(selectedUnit.stats.mobility / 6) * 100}%;"
								></div>
							</div>
							<span
								class="font-display font-black text-sm text-[#0284C7] dark:text-[#4DD9FF] w-16 text-right"
							>
								{selectedUnit.stats.mobility} HEX
							</span>
						</div>

						<!-- Firing Range (Gold) -->
						<div class="flex items-center justify-between text-xs font-tech">
							<span class="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase"
								>FIRING RANGE</span
							>
							<div
								class="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3"
							>
								<div
									class="h-full bg-[#F59E0B]"
									style="width: {(selectedUnit.stats.range / 6) * 100}%;"
								></div>
							</div>
							<span
								class="font-display font-black text-sm text-[#F59E0B] w-16 text-right"
							>
								{selectedUnit.stats.range} HEX
							</span>
						</div>

						<!-- Armament Atk (Red) -->
						<div class="flex items-center justify-between text-xs font-tech">
							<span class="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase"
								>ARMAMENT ATK</span
							>
							<div
								class="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3"
							>
								<div
									class="h-full bg-[#EF4444]"
									style="width: {selectedUnit.stats.firepower}%;"
								></div>
							</div>
							<span class="font-display font-black text-sm text-[#EF4444] w-16 text-right">
								{selectedUnit.stats.firepower} ATK
							</span>
						</div>
					</div>

					<!-- Tactical Engagement Ability -->
					<div
						class="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm"
					>
						<div class="flex items-center justify-between mb-1">
							<div class="flex items-center gap-2">
								<Zap class="w-4 h-4 text-[#F59E0B]" />
								<span
									class="font-display font-black text-sm uppercase text-[#1A2332] dark:text-white"
								>
									{selectedUnit.specialAbility.name}
								</span>
							</div>
							<span
								class="px-2 py-0.5 bg-[#0284C7]/10 text-[#0284C7] dark:text-[#4DD9FF] border border-[#0284C7]/40 dark:border-[#4DD9FF]/40 text-[9px] font-tech font-bold uppercase rounded"
							>
								TACTICAL SKILL
							</span>
						</div>
						<p
							class="text-xs font-tech text-slate-600 dark:text-slate-300 leading-relaxed mt-1"
						>
							{selectedUnit.specialAbility.desc}
						</p>
					</div>

					<!-- Inspect Drydock & Camouflage CTA -->
					<HudButton
						variant="cta"
						size="md"
						glow
						onclick={() => (activeViewMode = 'customize')}
						class="w-full mt-auto"
					>
						{#snippet leftIcon()}
							<Palette class="w-4 h-4" />
						{/snippet}
						INSPECT DRYDOCK & CAMOUFLAGE
					</HudButton>
				</div>
			{:else}
				<!-- Customization Mode Panel -->
				<div
					class="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-[0_16px_36px_rgba(0,0,0,0.3)] flex flex-col gap-4"
				>
					<div
						class="flex items-center justify-between border-b border-[#1A2332]/15 dark:border-white/10 pb-3"
					>
						<div>
							<h3
								class="font-display font-black text-lg uppercase italic text-[#1A2332] dark:text-white"
							>
								DRYDOCK & CAMOUFLAGE // {activeCustoCategory.toUpperCase()}
							</h3>
							<p class="text-xs font-tech text-slate-600 dark:text-slate-300">
								EQUIP POLYMER CAMOS, CYBER ARENAS & SOUNDTRACKS
							</p>
						</div>

						<div
							class="flex items-center gap-1.5 bg-[#DFE5EC] dark:bg-[#131C2A] p-1 border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
						>
							{#each ['camo', 'board', 'soundtrack'] as cat}
								<button
									onclick={() => (activeCustoCategory = cat as any)}
									class="px-2.5 py-1 text-[10px] font-display font-bold uppercase transition-all cursor-pointer {activeCustoCategory ===
									cat
										? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF]'
										: 'text-slate-600 dark:text-slate-300 hover:text-[#1A2332] dark:hover:text-white'}"
								>
									{cat}
								</button>
							{/each}
						</div>
					</div>

					<div class="space-y-3 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
						{#each filteredCustoItems as item (item.id)}
							<div
								class="p-3.5 bg-white dark:bg-[#131C2A] border clip-chamfer-sm flex items-center justify-between gap-3 shadow-sm {item.isEquipped
									? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.3)]'
									: 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-slate-400'}"
							>
								<div class="flex items-center gap-3">
									<div
										class="w-8 h-8 rounded-full border border-slate-400 shrink-0"
										style="background: {item.previewColor};"
									></div>
									<div>
										<h4
											class="font-display font-bold text-xs uppercase text-[#1A2332] dark:text-white"
										>
											{item.name}
										</h4>
										<p
											class="text-[11px] font-tech text-slate-500 dark:text-slate-400 line-clamp-1"
										>
											{item.description}
										</p>
									</div>
								</div>

								<button
									onclick={() => handleEquipItem(item.id, item.type)}
									class="px-3 py-1 text-xs font-display font-black uppercase clip-chamfer-sm cursor-pointer shrink-0 transition-all {item.isEquipped
										? 'bg-[#CBD5E1] dark:bg-[#1E2B3E] text-slate-600 dark:text-slate-300 border border-slate-400 dark:border-slate-600'
										: 'bg-[#0284C7] dark:bg-[#4DD9FF] hover:bg-[#38BDF8] text-white dark:text-[#060A10] border border-[#0284C7] dark:border-[#4DD9FF]'}"
								>
									{item.isEquipped ? 'ACTIVE' : 'EQUIP'}
								</button>
							</div>
						{/each}
					</div>

					<HudButton
						variant="outline"
						size="md"
						onclick={() => (activeViewMode = 'spotlight')}
						class="w-full mt-auto"
					>
						‹ RETURN TO COMBAT SPECS
					</HudButton>
				</div>
			{/if}
		</div>

		<!-- Right Column: Vessel / Frame Roster Grid -->
		<div class="lg:col-span-7 flex flex-col gap-3">
			<div
				class="flex items-center justify-between pb-2 border-b border-[#CBD5E1] dark:border-[#1E2B3E]"
			>
				<span
					class="font-display font-black text-sm uppercase italic text-[#1A2332] dark:text-white tracking-wider"
				>
					// FLEET REGISTRY
				</span>
				<span
					class="font-tech font-bold text-xs text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider"
				>
					{filteredUnits.length} VESSELS IN THEATER
				</span>
			</div>

			<div
				class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[640px] overflow-y-auto custom-scrollbar pr-1"
			>
				{#each filteredUnits as unit, idx (unit.id)}
					{@const isSelected = selectedUnit.id === unit.id}
					{@const cat = (unit.category || 'sea').toLowerCase()}
					{@const UnitIcon = UNIT_SKIN_MAP[unit.slug]}

					<div
						onclick={() => (selectedUnitIndex = idx)}
						class="
							relative flex flex-col justify-between p-3.5 min-h-[210px] text-left cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02]
							bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr shadow-[0_4px_12px_rgba(0,0,0,0.2)]
							{isSelected
							? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)] bg-white dark:bg-[#121A28]'
							: 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] hover:bg-white dark:hover:bg-[#121A28]'}
						"
						role="button"
						tabindex="0"
						onkeydown={(e) => e.key === 'Enter' && (selectedUnitIndex = idx)}
					>
						<!-- Selected Active Corner Tag -->
						{#if isSelected}
							<div
								class="absolute top-0 right-0 px-2 py-0.5 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-[9px] font-display font-black uppercase clip-chamfer-sm shadow-md"
							>
								SELECTED
							</div>
						{/if}

						<!-- Top Bar: Category Tag & Range Badge -->
						<div class="flex items-center justify-between z-10">
							<span
								class="px-2 py-0.5 text-[9px] font-display font-black uppercase clip-chamfer-sm border {cat ===
								'land'
									? 'border-[#10B981] text-[#10B981] bg-[#10B981]/15'
									: cat === 'amphibious'
										? 'border-[#F59E0B] text-[#F59E0B] bg-[#F59E0B]/15'
										: 'border-[#0284C7] dark:border-[#4DD9FF] text-[#0284C7] dark:text-[#4DD9FF] bg-[#0284C7]/15'}"
							>
								{cat.toUpperCase()}
							</span>
							<span
								class="px-2 py-0.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] text-[#1A2332] dark:text-white border border-slate-300 dark:border-slate-700 text-[9px] font-tech font-bold uppercase rounded"
							>
								{unit.stats.range} RNG
							</span>
						</div>

						<!-- Center Canvas Stage with Pedestal Ellipse -->
						<div class="relative flex-1 flex flex-col items-center justify-center my-3">
							<div
								class="absolute bottom-2 w-28 h-6 rounded-full border border-slate-400/40 dark:border-slate-600/40 transform -rotate-x-70 shadow-sm"
							></div>
							{#if UnitIcon}
								<div class="transform scale-75">
									<UnitIcon size={80} />
								</div>
							{:else}
								<div
									class="w-14 h-14 rounded-xl border flex items-center justify-center font-display font-black text-xl transition-transform {isSelected
										? 'border-[#0284C7] dark:border-[#4DD9FF] text-[#0284C7] dark:text-[#4DD9FF] bg-white dark:bg-[#182333] scale-110 shadow-[0_0_12px_rgba(77,217,255,0.3)]'
										: 'border-[#CBD5E1] dark:border-[#1E2B3E] text-slate-600 dark:text-slate-400 bg-[#DFE5EC] dark:bg-[#131C2A]'}"
								>
									{unit.name.charAt(0)}
								</div>
							{/if}
						</div>

						<!-- Bottom Footer Strip -->
						<div
							class="pt-2 border-t border-[#CBD5E1] dark:border-[#1E2B3E] z-10 flex flex-col gap-0.5"
						>
							<h4
								class="font-display font-black text-sm uppercase italic truncate {isSelected
									? 'text-[#0284C7] dark:text-[#4DD9FF]'
									: 'text-[#1A2332] dark:text-white'}"
							>
								{unit.name}
							</h4>
							<div class="flex items-center justify-between text-[10px] font-tech">
								<span
									class="text-slate-500 dark:text-slate-400 font-bold uppercase truncate max-w-[100px]"
								>
									{unit.role}
								</span>
								<span class="font-display font-black text-[#10B981]">
									{unit.stats.hullHealth} HP
								</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
