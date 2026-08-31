<script lang="ts">
	import {
		User,
		Copy,
		Check,
		Shield,
		Trophy,
		Award,
		Swords,
		Flame,
		Zap,
		Clock,
		ChevronRight,
		TrendingUp,
		Crosshair,
		BarChart2
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import FilterTabs from '$lib/components/common/FilterTabs.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import RankIcon from '$lib/components/common/RankIcon.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const stats = $derived(data?.stats);

	let copiedUid = $state(false);
	let activeTab = $state<'history' | 'medals' | 'doctrine'>('history');

	const playerUid = $derived(profile?.userId || '100004135');
	const playerName = $derived(profile?.callsign || 'NEXUS_COMMANDER');
	const playerLevel = $derived(profile?.level || 42);
	const xpCurrent = $derived(profile?.xpCurrent || 4200);
	const xpMax = $derived(profile?.xpMax || 8000);

	function handleCopyUid() {
		navigator.clipboard.writeText(playerUid);
		copiedUid = true;
		setTimeout(() => {
			copiedUid = false;
		}, 2000);
	}

	const tabs = [
		{ key: 'history' as const, label: 'MATCH LEDGER REPLAYS' },
		{ key: 'medals' as const, label: 'MEDALS & BADGES (4)' },
		{ key: 'doctrine' as const, label: 'DOCTRINE EFFICIENCY' }
	];

	const medals = [
		{
			title: 'HEX DOMINATOR',
			desc: 'Won 100 Skirmish matches with over 70% winrate',
			icon: '🏆',
			rarity: 'LEGENDARY'
		},
		{
			title: 'FIRST STRIKE ACE',
			desc: 'Secured first blood in round 1 for 50 consecutive battles',
			icon: '⚡',
			rarity: 'EPIC'
		},
		{
			title: 'IRON BASTION',
			desc: 'Defended flagships taking zero hull breaches',
			icon: '🛡️',
			rarity: 'EPIC'
		},
		{
			title: 'ABYSSAL GHOST',
			desc: 'Eliminated 30 capital ships from submerged stealth',
			icon: '🌊',
			rarity: 'RARE'
		}
	];

	const matchHistory = [
		{
			id: 'm_01',
			outcome: 'VICTORY',
			mode: 'Ranked 1v1',
			map: 'Sanctuary Grid 01',
			duration: '14m 32s',
			commander: 'VALE (BLITZ)',
			score: '5 - 1',
			rrChange: '+32 RR',
			date: 'TODAY 14:20',
			isMvp: true
		},
		{
			id: 'm_02',
			outcome: 'VICTORY',
			mode: 'Ranked 1v1',
			map: 'Linear Core Bridge',
			duration: '18m 10s',
			commander: 'RURIK (FORTRESS)',
			score: '5 - 3',
			rrChange: '+28 RR',
			date: 'YESTERDAY',
			isMvp: false
		},
		{
			id: 'm_03',
			outcome: 'DEFEAT',
			mode: 'Standard Match',
			map: 'Cyber Frontier',
			duration: '11m 45s',
			commander: 'LYRA (RECON)',
			score: '2 - 5',
			rrChange: '-18 RR',
			date: '2 DAYS AGO',
			isMvp: false
		},
		{
			id: 'm_04',
			outcome: 'VICTORY',
			mode: 'Ranked 1v1',
			map: 'Valkyrie Spire',
			duration: '22m 04s',
			commander: 'MALIK (SIEGE)',
			score: '5 - 4',
			rrChange: '+35 RR',
			date: '3 DAYS AGO',
			isMvp: true
		}
	];

	const xpPct = $derived(Math.max(0, Math.min(100, (xpCurrent / Math.max(1, xpMax)) * 100)));
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Screen Header -->
	<div
		class="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					OPERATIVE DOSSIER
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				COMBAT TELEMETRY & PILOT RECORD
			</p>
		</div>
	</div>

	<!-- Operative Identity Dossier Card -->
	<div class="relative z-20 mb-5">
		<div
			class="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-[0_16px_36px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
		>
			<!-- Avatar & Callsign -->
			<div class="flex items-center gap-4">
				<div class="relative">
					<div
						class="w-16 h-16 sm:w-20 sm:h-20 bg-[#131B27] border-2 border-[#4DD9FF] clip-chamfer-md flex items-center justify-center text-2xl font-black font-display text-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.4)]"
					>
						{playerName ? playerName.charAt(0).toUpperCase() : 'C'}
					</div>
					<div class="absolute -bottom-1 -right-1">
						<RankIcon rank="apex" size="sm" />
					</div>
				</div>

				<div>
					<div class="flex flex-wrap items-center gap-2 mb-1">
						<span
							class="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] text-[10px] font-tech font-extrabold uppercase clip-chamfer-sm"
						>
							ELITE ACE // PILOT
						</span>
						<button
							onclick={handleCopyUid}
							class="flex items-center gap-1 text-[10px] font-tech font-bold text-slate-500 hover:text-[#1A2332] dark:hover:text-white bg-[#CBD5E1] dark:bg-[#1E2B3E] px-2 py-0.5 rounded cursor-pointer transition-colors"
						>
							<span>UID: {playerUid}</span>
							{#if copiedUid}
								<Check class="w-3 h-3 text-[#10b981]" />
							{:else}
								<Copy class="w-3 h-3" />
							{/if}
						</button>
					</div>

					<h3
						class="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-[#1A2332] dark:text-white"
					>
						{playerName}
					</h3>

					<!-- Level & XP bar -->
					<div class="flex items-center gap-3 mt-1.5 min-w-[200px] max-w-sm">
						<span class="text-xs font-display font-black text-[#0284C7] dark:text-[#4DD9FF]">
							LV.{playerLevel}
						</span>
						<div
							class="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden border border-slate-300 dark:border-slate-700"
						>
							<div
								class="h-full bg-gradient-to-r from-[#0284C7] to-[#4DD9FF] rounded-full"
								style="width: {xpPct}%;"
							></div>
						</div>
						<span class="text-[10px] font-tech font-bold text-slate-500">
							{xpCurrent} / {xpMax} XP
						</span>
					</div>
				</div>
			</div>

			<!-- Quick Stats Grid -->
			<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
				<div
					class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm text-center min-w-[100px]"
				>
					<span
						class="text-[9px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
					>
						WIN RATE
					</span>
					<span class="font-display font-black text-xl text-[#10B981]">74.2%</span>
				</div>

				<div
					class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm text-center min-w-[100px]"
				>
					<span
						class="text-[9px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
					>
						COMBAT RR
					</span>
					<span
						class="font-display font-black text-xl text-[#0284C7] dark:text-[#4DD9FF]"
					>
						3,385
					</span>
				</div>

				<div
					class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm text-center min-w-[100px]"
				>
					<span
						class="text-[9px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
					>
						MATCHES
					</span>
					<span class="font-display font-black text-xl text-[#1A2332] dark:text-white">
						289
					</span>
				</div>

				<div
					class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm text-center min-w-[100px]"
				>
					<span
						class="text-[9px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block"
					>
						MVP HONORS
					</span>
					<span class="font-display font-black text-xl text-[#F59E0B]">48</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Sub-Tabs Bar -->
	<div class="relative z-20 mb-4">
		<FilterTabs
			{tabs}
			active={activeTab}
			onchange={(k) => (activeTab = k as 'history' | 'medals' | 'doctrine')}
		/>
	</div>

	<!-- Main Tab Views -->
	<div class="relative z-20 flex-1">
		{#if activeTab === 'history'}
			<!-- Match Ledger -->
			<div class="space-y-3 pb-8">
				{#each matchHistory as match (match.id)}
					{@const isWin = match.outcome === 'VICTORY'}
					<div
						class="
							p-4 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 clip-diagonal-tr shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
							{isWin
							? 'border-emerald-400 dark:border-emerald-600/50'
							: 'border-red-300 dark:border-red-900/40'}
						"
					>
						<div class="flex items-center gap-4">
							<div
								class="px-3 py-1.5 text-xs font-display font-black uppercase clip-chamfer-sm text-center min-w-[80px] {isWin
									? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500'
									: 'bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500'}"
							>
								{match.outcome}
							</div>

							<div>
								<div class="flex items-center gap-2">
									<h4 class="font-display font-black text-base uppercase italic">
										{match.mode} // {match.map}
									</h4>
									{#if match.isMvp}
										<span
											class="px-1.5 py-0.2 bg-amber-400 text-black text-[9px] font-display font-black uppercase rounded shadow-sm"
										>
											MVP
										</span>
									{/if}
								</div>
								<p class="text-xs font-tech text-slate-500 dark:text-slate-400 mt-0.5">
									DOCTRINE // {match.commander} • DURATION {match.duration}
								</p>
							</div>
						</div>

						<div class="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
							<div class="text-right">
								<span
									class="font-display font-black text-base text-[#1A2332] dark:text-white block"
								>
									{match.score}
								</span>
								<span class="text-[10px] font-tech text-slate-500 uppercase font-bold">
									HEX SCORE
								</span>
							</div>

							<div class="text-right min-w-[70px]">
								<span
									class="font-display font-black text-base {isWin
										? 'text-[#10B981]'
										: 'text-[#EF4444]'}"
								>
									{match.rrChange}
								</span>
								<span class="text-[10px] font-tech text-slate-500 uppercase font-bold block">
									{match.date}
								</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		{:else if activeTab === 'medals'}
			<!-- Medals Grid -->
			<div
				class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-8"
			>
				{#each medals as medal (medal.title)}
					<div
						class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr shadow-md flex flex-col justify-between"
					>
						<div>
							<div class="flex items-center justify-between mb-3">
								<span class="text-3xl">{medal.icon}</span>
								<span
									class="px-2 py-0.5 text-[9px] font-tech font-bold uppercase rounded {medal.rarity ===
									'LEGENDARY'
										? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300 border border-amber-300'
										: medal.rarity === 'EPIC'
											? 'bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300 border border-purple-300'
											: 'bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-300'}"
								>
									{medal.rarity}
								</span>
							</div>

							<h4
								class="font-display font-black text-lg uppercase italic text-[#1A2332] dark:text-white leading-tight"
							>
								{medal.title}
							</h4>
							<p class="text-xs font-tech text-slate-600 dark:text-slate-300 mt-1.5">
								{medal.desc}
							</p>
						</div>

						<div
							class="mt-4 pt-2 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-between text-[10px] font-tech font-bold text-[#10B981]"
						>
							<span>STATUS</span>
							<span>UNLOCKED ✓</span>
						</div>
					</div>
				{/each}
			</div>
		{:else}
			<!-- Doctrine Efficiency -->
			<div class="grid grid-cols-1 md:grid-cols-3 gap-5 pb-8">
				<div
					class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-md"
				>
					<h4
						class="font-display font-black text-base uppercase italic text-[#1A2332] dark:text-white mb-2"
					>
						MOST DEPLOYED DOCTRINE
					</h4>
					<div
						class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
					>
						<span
							class="font-display font-black text-xl text-[#0284C7] dark:text-[#4DD9FF]"
						>
							VALE // BLITZ PROTOCOL
						</span>
						<p class="text-xs font-tech text-slate-500 mt-1">
							142 Matches • 76.8% Win Rate
						</p>
					</div>
				</div>

				<div
					class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-md"
				>
					<h4
						class="font-display font-black text-base uppercase italic text-[#1A2332] dark:text-white mb-2"
					>
						HIGHEST SURVIVAL RATE
					</h4>
					<div
						class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
					>
						<span class="font-display font-black text-xl text-[#10B981]">
							RURIK // FORTRESS
						</span>
						<p class="text-xs font-tech text-slate-500 mt-1">
							88 Matches • 82.4% Win Rate
						</p>
					</div>
				</div>

				<div
					class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-md"
				>
					<h4
						class="font-display font-black text-base uppercase italic text-[#1A2332] dark:text-white mb-2"
					>
						AVG COMBAT DURATION
					</h4>
					<div
						class="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
					>
						<span class="font-display font-black text-xl text-[#F59E0B]">
							14m 45s
						</span>
						<p class="text-xs font-tech text-slate-500 mt-1">
							Fast Decisive Victory Rating
						</p>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>
