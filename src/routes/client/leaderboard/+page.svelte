<script lang="ts">
	import {
		Trophy,
		Award,
		Flame,
		Users,
		Globe,
		Radio,
		Search,
		ChevronRight,
		ChevronLeft,
		Sparkles,
		Shield,
		Layers,
		Clock,
		Swords,
		Lock,
		Check
	} from 'lucide-svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import FilterTabs from '$lib/components/common/FilterTabs.svelte';
	import RankIcon from '$lib/components/common/RankIcon.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';
	import type { RankTierKey } from '$lib/components/common/RankIcon.svelte';

	let { data }: { data: any } = $props();

	let activeTab = $state<'leaderboard' | 'tiers'>('leaderboard');
	let searchQuery = $state('');
	let trackElement = $state<HTMLDivElement | null>(null);

	function scrollTrack(delta: number) {
		if (trackElement) {
			trackElement.scrollBy({ left: delta, behavior: 'smooth' });
		}
	}

	const tabs = [
		{ key: 'leaderboard' as const, label: '🏆 GLOBAL RANKINGS' },
		{ key: 'tiers' as const, label: '◈ RANK TIERS & RR MATRIX' }
	];

	const defaultLeaderboard = [
		{
			rank: 1,
			name: 'AETHER_VALKYRIE',
			rating: 3840,
			tier: 'apex' as RankTierKey,
			winRate: '78.4%',
			matches: 342,
			isCurrentUser: false
		},
		{
			rank: 2,
			name: 'NEXUS_COMMANDER',
			rating: 3385,
			tier: 'sovereign' as RankTierKey,
			winRate: '74.2%',
			matches: 289,
			isCurrentUser: true
		},
		{
			rank: 3,
			name: 'SOLAR_SERAPH',
			rating: 3120,
			tier: 'ascendant' as RankTierKey,
			winRate: '69.8%',
			matches: 260,
			isCurrentUser: false
		},
		{
			rank: 4,
			name: 'CRIMSON_ARCHON',
			rating: 2890,
			tier: 'archon' as RankTierKey,
			winRate: '66.5%',
			matches: 245,
			isCurrentUser: false
		},
		{
			rank: 5,
			name: 'VOID_SENTINEL',
			rating: 2450,
			tier: 'sentinel' as RankTierKey,
			winRate: '64.1%',
			matches: 210,
			isCurrentUser: false
		},
		{
			rank: 6,
			name: 'KINETIC_STRIKER',
			rating: 1980,
			tier: 'striker' as RankTierKey,
			winRate: '61.4%',
			matches: 180,
			isCurrentUser: false
		},
		{
			rank: 7,
			name: 'AERO_VANGUARD',
			rating: 1420,
			tier: 'vanguard' as RankTierKey,
			winRate: '58.9%',
			matches: 155,
			isCurrentUser: false
		},
		{
			rank: 8,
			name: 'NEURAL_INITIATE',
			rating: 850,
			tier: 'initiate' as RankTierKey,
			winRate: '52.0%',
			matches: 90,
			isCurrentUser: false
		}
	];

	function normalizeTier(tierName: string | undefined): RankTierKey {
		if (!tierName) return 'initiate';
		const lower = tierName.toLowerCase();
		if (lower.includes('apex')) return 'apex';
		if (lower.includes('sovereign')) return 'sovereign';
		if (lower.includes('ascendant')) return 'ascendant';
		if (lower.includes('archon')) return 'archon';
		if (lower.includes('sentinel')) return 'sentinel';
		if (lower.includes('striker')) return 'striker';
		if (lower.includes('vanguard')) return 'vanguard';
		return 'initiate';
	}

	const leaderboard = $derived.by(() => {
		const raw =
			data?.leaderboard && data.leaderboard.length > 0 ? data.leaderboard : defaultLeaderboard;
		return raw.map((item: any, idx: number) => {
			const ratingVal =
				typeof item.rating === 'number'
					? item.rating
					: typeof item.rr === 'number'
						? item.rr
						: 0;
			const winRateStr =
				typeof item.winRate === 'string'
					? item.winRate
					: typeof item.winRate === 'number'
						? `${item.winRate.toFixed(1)}%`
						: '65.0%';
			return {
				rank: item.rank ?? idx + 1,
				name: item.name || item.callsign || 'Commander',
				rating: ratingVal,
				tier: normalizeTier(item.tier),
				winRate: winRateStr,
				matches:
					item.matches ??
					(item.wins != null && item.losses != null ? item.wins + item.losses : 100),
				isCurrentUser: item.isCurrentUser ?? (data?.userId ? item.userId === data.userId : false)
			};
		});
	});

	const top3 = $derived.by(() => {
		const res = [...leaderboard.slice(0, 3)];
		while (res.length < 3) {
			const nextRank = res.length + 1;
			const fallback = defaultLeaderboard.find((d) => d.rank === nextRank) || {
				rank: nextRank,
				name: `COMMANDER_0${nextRank}`,
				rating: 3000 - nextRank * 200,
				tier: (nextRank === 1
					? 'apex'
					: nextRank === 2
						? 'sovereign'
						: 'ascendant') as RankTierKey,
				winRate: '65.0%',
				matches: 100,
				isCurrentUser: false
			};
			res.push(fallback);
		}
		return res;
	});

	const podiumOrder = $derived([
		top3[1] || defaultLeaderboard[1],
		top3[0] || defaultLeaderboard[0],
		top3[2] || defaultLeaderboard[2]
	]);

	const currentUser = $derived(
		leaderboard.find((e: any) => e.isCurrentUser) || leaderboard[0] || defaultLeaderboard[1]
	);

	const myRR = 3385;

	const RANK_TIERS_MATRIX: Array<{
		id: string;
		tier: number;
		name: string;
		wingStructure: string;
		rankKey: RankTierKey;
		minRR: number;
		maxRR: number;
		colorHex: string;
		clearance: string;
		description: string;
		rewards: string;
	}> = [
		{
			id: 'initiate',
			tier: 1,
			name: 'Initiate',
			wingStructure: 'Single Core Prism',
			rankKey: 'initiate',
			minRR: 0,
			maxRR: 499,
			colorHex: '#2DD4BF',
			clearance: 'NEURAL SYNC 20% // SIMULATOR CALIBRATOR',
			description:
				'Entry-level pilot calibrating neural link and awakening the baseline core shard.',
			rewards: 'Recruit Core Emblem & 100 Nanites'
		},
		{
			id: 'vanguard',
			tier: 2,
			name: 'Vanguard',
			wingStructure: 'Dual Aero Wings',
			rankKey: 'vanguard',
			minRR: 500,
			maxRR: 999,
			colorHex: '#38BDF8',
			clearance: 'NEURAL SYNC 40% // FRONTLINE BLADE',
			description:
				'Frontline operative with awakened twin aero wings for high-velocity hex maneuvers.',
			rewards: 'Vanguard Blade Plate & 250 Nanites'
		},
		{
			id: 'striker',
			tier: 3,
			name: 'Striker',
			wingStructure: 'Tri-Delta Shard',
			rankKey: 'striker',
			minRR: 1000,
			maxRR: 1499,
			colorHex: '#818CF8',
			clearance: 'NEURAL SYNC 55% // SUPERSONIC STRIKER',
			description:
				'High-mobility tactical ace utilizing triple delta blade wings with pulse laser arrays.',
			rewards: 'Striker Indigo Frame & 500 Nanites'
		},
		{
			id: 'sentinel',
			tier: 4,
			name: 'Sentinel',
			wingStructure: 'Quad Barrier Prism',
			rankKey: 'sentinel',
			minRR: 1500,
			maxRR: 1999,
			colorHex: '#C084FC',
			clearance: 'NEURAL SYNC 70% // AEGIS DEFENDER',
			description:
				'Fortified fleet commander wielding a 4-winged quantum diamond barrier shield.',
			rewards: 'Sentinel Barrier Badge & 750 Nanites'
		},
		{
			id: 'archon',
			tier: 5,
			name: 'Archon',
			wingStructure: '5-Point Corona Diadem',
			rankKey: 'archon',
			minRR: 2000,
			maxRR: 2499,
			colorHex: '#FB7185',
			clearance: 'NEURAL SYNC 85% // HIGH COMMAND CORONA',
			description:
				'Crowned battlefield commander surrounded by a rose diadem halo and dual swept wings.',
			rewards: 'Archon Diadem Livery & 1,000 Nanites'
		},
		{
			id: 'ascendant',
			tier: 6,
			name: 'Ascendant',
			wingStructure: '4-Wing Seraph Halo',
			rankKey: 'ascendant',
			minRR: 2500,
			maxRR: 2999,
			colorHex: '#FACC15',
			clearance: 'NEURAL SYNC 95% // SOLAR SERAPH',
			description:
				'Radiant 4-winged Seraph commander channels solar orbital rings for total battlefield dominion.',
			rewards: 'Solar Seraph Golden Crest & 1,500 Nanites'
		},
		{
			id: 'sovereign',
			tier: 7,
			name: 'Sovereign',
			wingStructure: '6-Wing Crimson Nova',
			rankKey: 'sovereign',
			minRR: 3000,
			maxRR: 3499,
			colorHex: '#EF4444',
			clearance: 'NEURAL SYNC 99% // SUPREME OVERLORD',
			description:
				'Grand 6-winged Crimson Nova Archon with dual orbital crowns and overwhelming firepower.',
			rewards: 'Sovereign Crimson Nova Frame & 2,500 Nanites'
		},
		{
			id: 'apex',
			tier: 8,
			name: 'Apex',
			wingStructure: '8-Wing Archon Singularity',
			rankKey: 'apex',
			minRR: 3500,
			maxRR: 5000,
			colorHex: '#FDE047',
			clearance: 'TRANSCENDENCE 100% // CELESTIAL IMMORTAL',
			description:
				'Transcendent 8-winged celestial deity with floating octagram starburst and cosmic aura.',
			rewards: 'Apex Singularity Livery, Holo-Wings & 5,000 Nanites'
		}
	];
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Page Header -->
	<div
		class="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					COMPETITIVE PROTOCOL // LEADERBOARD
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				SEASON 04 TACTICAL STANDINGS & RANK ROADMAP
			</p>
		</div>

		<!-- Sub-Nav Tab Group -->
		<FilterTabs
			{tabs}
			active={activeTab}
			onchange={(k) => (activeTab = k as 'leaderboard' | 'tiers')}
		/>
	</div>

	{#if activeTab === 'leaderboard'}
		<!-- TAB 1: GLOBAL LEADERBOARD & PODIUM -->
		<div class="relative z-20 flex-1 flex flex-col gap-6">
			<!-- Top 3 Podium Stage -->
			<div
				class="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-lg"
			>
				<div class="text-center mb-6">
					<span
						class="text-[10px] font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest block"
					>
						// SECTOR 07 CHAMPIONS
					</span>
					<h3
						class="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white"
					>
						TOP FLIGHT COMMANDERS
					</h3>
				</div>

				<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-end max-w-4xl mx-auto">
					{#each podiumOrder as player, idx (`podium-${player.rank}-${idx}`)}
						{@const isGold = player.rank === 1}
						{@const isSilver = player.rank === 2}
						{@const isBronze = player.rank === 3}

						<div
							class="flex flex-col items-center {isGold
								? 'order-1 sm:order-2 -mt-4'
								: isSilver
									? 'order-2 sm:order-1'
									: 'order-3'}"
						>
							<div class="mb-2 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">
								<RankIcon rank={player.tier} size={isGold ? 'xl' : 'lg'} />
							</div>

							<span
								class="px-2 py-0.5 text-xs font-display font-black uppercase rounded {isGold
									? 'bg-amber-400 text-black shadow-[0_0_10px_#F59E0B]'
									: isSilver
										? 'bg-slate-300 text-black'
										: 'bg-amber-700 text-white'}"
							>
								#{player.rank}
							</span>

							<h4
								class="font-display font-black text-base uppercase text-[#1A2332] dark:text-white mt-1.5 truncate max-w-[180px]"
							>
								{player.name}
							</h4>
							<span
								class="font-tech font-bold text-xs text-[#0284C7] dark:text-[#4DD9FF]"
							>
								{player.rating.toLocaleString()} RR
							</span>

							<!-- Pedestal Block -->
							<div
								class="w-full bg-white dark:bg-[#131C2A] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr mt-3 flex items-center justify-center {isGold
									? 'h-24 sm:h-28 border-[#F59E0B]'
									: isSilver
										? 'h-18 sm:h-20 border-slate-400'
										: 'h-14 sm:h-16 border-amber-700'}"
							>
								<span
									class="font-display font-black text-2xl sm:text-3xl text-slate-400 dark:text-slate-600"
								>
									{player.rank}
								</span>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Standings Table & Your Standing Deck -->
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
				<!-- Leaderboard Table -->
				<div class="lg:col-span-8 flex flex-col gap-2">
					<div
						class="flex items-center justify-between px-4 py-2 bg-[#DFE5EC] dark:bg-[#0A0F18] border border-[#CBD5E1] dark:border-[#1E2B3E] text-xs font-tech font-bold text-slate-600 dark:text-slate-400 uppercase"
					>
						<span class="w-12">RANK</span>
						<span class="flex-1">COMMANDER</span>
						<span class="w-28 text-center">TIER</span>
						<span class="w-20 text-center">WIN%</span>
						<span class="w-24 text-right">RATING</span>
					</div>

					<div class="space-y-2">
						{#each leaderboard as row, rowIdx (`row-${row.rank}-${rowIdx}`)}
							<div
								class="flex items-center justify-between px-4 py-3 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-chamfer-sm transition-all {row.isCurrentUser
									? 'border-[#0284C7] dark:border-[#4DD9FF] bg-white dark:bg-[#131C2A] shadow-[0_0_15px_rgba(77,217,255,0.3)] scale-[1.01]'
									: 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-slate-400'}"
							>
								<span
									class="w-12 font-display font-black text-base {row.rank <= 3
										? 'text-[#F59E0B]'
										: 'text-slate-500'}"
								>
									#{row.rank}
								</span>

								<div class="flex-1 flex items-center gap-2">
									<span
										class="font-display font-black text-sm uppercase text-[#1A2332] dark:text-white"
									>
										{row.name}
									</span>
									{#if row.isCurrentUser}
										<span
											class="px-1.5 py-0.2 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-[9px] font-display font-black uppercase rounded"
										>
											YOU
										</span>
									{/if}
								</div>

								<div class="w-28 flex items-center justify-center gap-1.5">
									<RankIcon rank={row.tier} size="xs" />
									<span
										class="text-xs font-display font-black uppercase text-[#1A2332] dark:text-white"
									>
										{row.tier}
									</span>
								</div>

								<span class="w-20 text-center font-tech font-bold text-xs text-slate-500">
									{row.winRate}
								</span>

								<span
									class="w-24 text-right font-display font-black text-base text-[#0284C7] dark:text-[#4DD9FF]"
								>
									{row.rating.toLocaleString()} RR
								</span>
							</div>
						{/each}
					</div>
				</div>

				<!-- Right Standing Deck -->
				<div class="lg:col-span-4 flex flex-col gap-4">
					<!-- Your Standing Card -->
					<div
						class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#0284C7] dark:border-[#4DD9FF] clip-diagonal-tr shadow-md text-[#1A2332] dark:text-white"
					>
						<span
							class="text-[10px] font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider block"
						>
							// PERSONAL STANDING
						</span>
						<h3
							class="text-xl font-black font-display uppercase italic text-[#1A2332] dark:text-white mt-0.5"
						>
							YOUR PILOT DOSSIER
						</h3>

						<div class="flex items-center gap-4 my-4">
							<div class="drop-shadow-[0_0_15px_rgba(77,217,255,0.5)]">
								<RankIcon rank={currentUser.tier} size="lg" />
							</div>
							<div>
								<span
									class="text-[10px] font-tech text-slate-500 uppercase font-bold block"
								>
									GLOBAL RANK #{currentUser.rank}
								</span>
								<h4
									class="font-display font-black text-2xl text-[#1A2332] dark:text-white uppercase leading-none"
								>
									{currentUser.tier.toUpperCase()}
								</h4>
								<span
									class="font-display font-black text-lg text-[#0284C7] dark:text-[#4DD9FF] mt-1 block"
								>
									{currentUser.rating.toLocaleString()} RR
								</span>
							</div>
						</div>

						<button
							onclick={() => (activeTab = 'tiers')}
							class="w-full py-2 px-3 bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] border border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] text-[#1A2332] dark:text-white flex items-center justify-between text-xs font-display font-black uppercase tracking-wider cursor-pointer transition-all clip-chamfer-sm shadow-sm"
						>
							<span>VIEW RANK TIERS & REWARDS</span>
							<span class="text-[#0284C7] dark:text-[#4DD9FF]">›</span>
						</button>
					</div>

					<!-- Season Telemetry Stats Card -->
					<div
						class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-md"
					>
						<span
							class="text-[10px] font-tech font-bold text-slate-500 uppercase tracking-wider block"
						>
							// SEASON 04 TELEMETRY
						</span>
						<h3
							class="text-lg font-black font-display uppercase italic text-[#1A2332] dark:text-white mb-3"
						>
							COMBAT EFFICIENCY
						</h3>

						<div class="grid grid-cols-2 gap-3">
							<div
								class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
							>
								<span class="text-[9px] font-tech font-bold text-slate-500 uppercase block"
									>TOTAL MATCHES</span
								>
								<span
									class="font-display font-black text-base text-[#1A2332] dark:text-white"
									>{currentUser.matches}</span
								>
							</div>

							<div
								class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm"
							>
								<span class="text-[9px] font-tech font-bold text-slate-500 uppercase block"
									>WIN RATE</span
								>
								<span class="font-display font-black text-base text-[#10B981]"
									>{currentUser.winRate}</span
								>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<!-- TAB 2: RANK TIERS & RR ROADMAP TRACK -->
		<div class="relative z-20 flex-1 flex flex-col gap-6">
			<!-- Current Rank Progress Banner -->
			<div
				class="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_30px_rgba(77,217,255,0.3)]"
			>
				<div class="flex flex-col sm:flex-row items-center justify-between gap-4">
					<div class="flex items-center gap-4">
						<div class="drop-shadow-[0_0_20px_rgba(77,217,255,0.6)]">
							<RankIcon rank="sovereign" size="lg" />
						</div>
						<div>
							<span
								class="text-[10px] font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest block"
							>
								CURRENT COMPETITIVE STATUS
							</span>
							<h3
								class="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white leading-none mt-0.5"
							>
								SOVEREIGN // 3,385 RR
							</h3>
							<p class="text-xs font-tech text-slate-600 dark:text-slate-300 mt-1">
								115 RR REQUIRED TO TRANSCEND TO APEX
							</p>
						</div>
					</div>

					<div class="w-full sm:w-64">
						<div
							class="flex items-center justify-between text-[10px] font-tech font-bold text-slate-500 mb-1"
						>
							<span>SOVEREIGN (3,000)</span>
							<span>APEX (3,500)</span>
						</div>
						<div
							class="w-full h-3 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden border border-slate-300 dark:border-slate-700"
						>
							<div
								class="h-full bg-gradient-to-r from-[#EF4444] to-[#FDE047] rounded-full shadow-[0_0_10px_#FDE047]"
								style="width: 77%;"
							></div>
						</div>
					</div>
				</div>
			</div>

			<!-- 8-Tier Horizontal Scrollable Track -->
			<div class="relative flex flex-col gap-3">
				<div class="flex items-center justify-between">
					<span
						class="font-display font-black text-sm uppercase italic text-[#1A2332] dark:text-white"
					>
						// NEURAL HALO & SERAPH WING PROGRESSION (8 TIERS)
					</span>
					<div class="flex items-center gap-2">
						<button
							onclick={() => scrollTrack(-300)}
							class="p-1.5 bg-[#E8ECF0] dark:bg-[#0E1522] border border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] rounded cursor-pointer"
						>
							<ChevronLeft class="w-4 h-4" />
						</button>
						<button
							onclick={() => scrollTrack(300)}
							class="p-1.5 bg-[#E8ECF0] dark:bg-[#0E1522] border border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] rounded cursor-pointer"
						>
							<ChevronRight class="w-4 h-4" />
						</button>
					</div>
				</div>

				<div
					bind:this={trackElement}
					class="flex items-stretch gap-4 overflow-x-auto pb-2 scrollbar-none scroll-smooth"
				>
					{#each RANK_TIERS_MATRIX as tier (tier.id)}
						{@const isCurrent = tier.id === 'sovereign'}
						{@const isUnlocked = myRR >= tier.minRR}

						<div
							class="
								min-w-[280px] max-w-[280px] p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr shadow-md flex flex-col justify-between
								{isCurrent
								? 'border-[#0284C7] dark:border-[#4DD9FF] bg-white dark:bg-[#131C2A] shadow-[0_0_20px_rgba(77,217,255,0.4)] scale-[1.02]'
								: isUnlocked
									? 'border-[#CBD5E1] dark:border-[#1E2B3E]'
									: 'border-slate-300 dark:border-slate-800 opacity-75'}
							"
						>
							<div>
								<div class="flex items-center justify-between mb-3">
									<span
										class="px-2 py-0.5 text-[9px] font-display font-black uppercase rounded"
										style="background-color: {tier.colorHex}20; color: {tier.colorHex}; border: 1px solid {tier.colorHex};"
									>
										TIER {tier.tier}
									</span>
									<span
										class="text-xs font-display font-black"
										style="color: {tier.colorHex};"
									>
										{tier.minRR} - {tier.maxRR} RR
									</span>
								</div>

								<!-- Rank Centerpiece -->
								<div class="flex flex-col items-center justify-center my-4">
									<div class="drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]">
										<RankIcon rank={tier.rankKey} size="xl" />
									</div>
									<h4
										class="font-display font-black text-xl uppercase italic text-[#1A2332] dark:text-white mt-3"
									>
										{tier.name}
									</h4>
									<span
										class="text-[10px] font-tech font-bold uppercase text-slate-500 dark:text-slate-400"
									>
										{tier.wingStructure}
									</span>
								</div>

								<p
									class="text-xs font-tech text-slate-600 dark:text-slate-300 leading-relaxed mt-2"
								>
									{tier.description}
								</p>
							</div>

							<div
								class="mt-4 pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex flex-col gap-1 text-[10px] font-tech font-bold"
							>
								<span class="text-slate-500 uppercase">SEASON CLEARANCE REWARD:</span>
								<span style="color: {tier.colorHex};" class="uppercase">
									{tier.rewards}
								</span>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	{/if}
</div>
