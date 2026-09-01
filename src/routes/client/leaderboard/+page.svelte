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
			playerName: 'AETHER_VALKYRIE',
			favoriteCommander: 'Valkyrie // Seraph',
			rating: 3840,
			tier: 'Apex',
			winRate: 78.4,
			wins: 268,
			losses: 74,
			isCurrentUser: false
		},
		{
			rank: 2,
			playerName: 'KIRIN_07',
			favoriteCommander: 'Kassandra // Aegis',
			rating: 3385,
			tier: 'Sovereign',
			winRate: 68.4,
			wins: 265,
			losses: 123,
			isCurrentUser: true
		},
		{
			rank: 3,
			playerName: 'SOLAR_SERAPH',
			favoriteCommander: 'Aurelia // Vanguard',
			rating: 3120,
			tier: 'Ascendant',
			winRate: 69.8,
			wins: 182,
			losses: 78,
			isCurrentUser: false
		},
		{
			rank: 4,
			playerName: 'CRIMSON_ARCHON',
			favoriteCommander: 'Rurik // Juggernaut',
			rating: 2890,
			tier: 'Archon',
			winRate: 66.5,
			wins: 163,
			losses: 82,
			isCurrentUser: false
		},
		{
			rank: 5,
			playerName: 'VOID_SENTINEL',
			favoriteCommander: 'Nyx // Phantom',
			rating: 2450,
			tier: 'Sentinel',
			winRate: 64.1,
			wins: 135,
			losses: 75,
			isCurrentUser: false
		},
		{
			rank: 6,
			playerName: 'KINETIC_STRIKER',
			favoriteCommander: 'Ren // Velocity',
			rating: 1980,
			tier: 'Striker',
			winRate: 61.4,
			wins: 110,
			losses: 70,
			isCurrentUser: false
		},
		{
			rank: 7,
			playerName: 'AERO_VANGUARD',
			favoriteCommander: 'Draven // Artillery',
			rating: 1420,
			tier: 'Vanguard',
			winRate: 58.9,
			wins: 91,
			losses: 64,
			isCurrentUser: false
		},
		{
			rank: 8,
			playerName: 'NEURAL_INITIATE',
			favoriteCommander: 'Isolde // Tempest',
			rating: 850,
			tier: 'Initiate',
			winRate: 52.0,
			wins: 47,
			losses: 43,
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
			const winRateNum =
				typeof item.winRate === 'number'
					? item.winRate
					: typeof item.winRate === 'string'
						? parseFloat(item.winRate) || 65.0
						: 65.0;
			return {
				rank: item.rank ?? idx + 1,
				playerName: item.playerName || item.name || item.callsign || `COMMANDER_0${idx + 1}`,
				favoriteCommander: item.favoriteCommander || 'Kassandra // Aegis',
				rating: ratingVal,
				tier: item.tier || 'Sentinel',
				tierKey: normalizeTier(item.tier),
				winRate: winRateNum,
				wins: item.wins ?? 100,
				losses: item.losses ?? 50,
				isCurrentUser: item.isCurrentUser ?? (data?.userId ? item.userId === data.userId : idx === 1)
			};
		});
	});

	const top3 = $derived.by(() => {
		const res = [...leaderboard.slice(0, 3)];
		while (res.length < 3) {
			const nextRank = res.length + 1;
			const fallback = defaultLeaderboard.find((d) => d.rank === nextRank) || {
				rank: nextRank,
				playerName: `COMMANDER_0${nextRank}`,
				favoriteCommander: 'Kassandra // Aegis',
				rating: 3000 - nextRank * 200,
				tier: nextRank === 1 ? 'Apex' : nextRank === 2 ? 'Sovereign' : 'Ascendant',
				winRate: 65.0,
				wins: 100,
				losses: 50,
				isCurrentUser: false
			};
			res.push({
				...fallback,
				tierKey: normalizeTier(fallback.tier)
			});
		}
		return res;
	});

	const podiumOrder = $derived([top3[1] || top3[0], top3[0] || top3[1], top3[2] || top3[0]]);

	const currentUser = $derived(
		leaderboard.find((e: any) => e.isCurrentUser) || leaderboard[1] || defaultLeaderboard[1]
	);

	const myRR = $derived(currentUser?.rating || 3385);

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
			description: 'Entry-level pilot calibrating neural link and awakening the baseline core shard.',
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
			description: 'Frontline operative with awakened twin aero wings for high-velocity hex maneuvers.',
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
			colorHex: '#6366F1',
			clearance: 'NEURAL SYNC 60% // SUPERSONIC PILOT',
			description: 'High-tempo strike pilot commanding triple supersonic blade wings and pulse lasers.',
			rewards: 'Striker Rail Skin & 500 Nanites'
		},
		{
			id: 'sentinel',
			tier: 4,
			name: 'Sentinel',
			wingStructure: 'Quad Barrier Prism',
			rankKey: 'sentinel',
			minRR: 1500,
			maxRR: 1999,
			colorHex: '#A855F7',
			clearance: 'NEURAL SYNC 75% // FORTRESS AEGIS',
			description: 'Master of heavy area dominance deploying 4-winged fortified diamond shield matrices.',
			rewards: 'Aegis Barrier Board & 800 Nanites'
		},
		{
			id: 'archon',
			tier: 5,
			name: 'Archon',
			wingStructure: '5-Point Corona Diadem',
			rankKey: 'archon',
			minRR: 2000,
			maxRR: 2499,
			colorHex: '#F43F5E',
			clearance: 'NEURAL SYNC 85% // WARGROUP STRATEGIST',
			description: 'Crowned combat director commanding grand swept archon wings and orbital halo discs.',
			rewards: 'Archon Diadem Aura & 1,200 Nanites'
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
			clearance: 'NEURAL SYNC 95% // SOLAR OVERCLOCK',
			description: 'Radiant 4-winged Seraph directing theater maneuvers with glowing solar halo energy.',
			rewards: 'Solar Seraph Helm & 1,800 Nanites'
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
			clearance: 'NEURAL SYNC 99% // HIGH COUNCIL PARAGON',
			description: 'Pinnacle high-tier paragon commanding grand 6-winged Crimson Nova archon wings.',
			rewards: 'Crimson Nova Matrix & 2,500 Nanites'
		},
		{
			id: 'apex',
			tier: 8,
			name: 'Apex',
			wingStructure: '8-Wing Celestial Archon',
			rankKey: 'apex',
			minRR: 3500,
			maxRR: 9999,
			colorHex: '#F59E0B',
			clearance: 'NEURAL SINGULARITY // TOP 0.1% GLOBAL',
			description: 'The supreme highest singularity. 8-winged celestial archon commanding infinite resonance.',
			rewards: 'Apex Singularity Frame & 5,000 Nanites'
		}
	];

	const currentTier = $derived(
		RANK_TIERS_MATRIX.find((t) => myRR >= t.minRR && myRR <= t.maxRR) || RANK_TIERS_MATRIX[6]
	);
	const nextTier = $derived(
		RANK_TIERS_MATRIX[RANK_TIERS_MATRIX.indexOf(currentTier) + 1] || null
	);
	const rrToNext = $derived(nextTier ? Math.max(0, nextTier.minRR - myRR) : 0);
	const currentProgress = $derived(
		nextTier
			? Math.min(
					100,
					Math.max(0, ((myRR - currentTier.minRR) / (nextTier.minRR - currentTier.minRR)) * 100)
				)
			: 100
	);

	const filteredEntries = $derived(
		leaderboard.filter(
			(e: any) =>
				e.playerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
				e.favoriteCommander.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);
</script>

<svelte:head>
	<title>HEXARCH // COMPETITIVE PROTOCOL</title>
</svelte:head>

<div
	class="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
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
					COMPETITIVE PROTOCOL
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				SEASON 04 // STANDINGS & TIER CLASSIFICATION
			</p>
		</div>

		<!-- Sub-Nav Filter Tabs -->
		<FilterTabs
			{tabs}
			active={activeTab}
			onChange={(k) => (activeTab = k as 'leaderboard' | 'tiers')}
			size="sm"
		/>
	</div>

	<!-- TAB 1: Global Leaderboard & Top 3 Podium -->
	{#if activeTab === 'leaderboard'}
		<div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
			<!-- Main Left Stage: Podium + Table -->
			<div class="lg:col-span-8 flex flex-col gap-4">
				<!-- Holographic Top 3 Podium -->
				<div
					class="p-4 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr shadow-md flex flex-col gap-3"
				>
					<span
						class="font-tech text-xs font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider"
					>
						// TOP FLEET ACES
					</span>

					<div class="flex items-end justify-center gap-4 sm:gap-8 pt-4 pb-2">
						{#each podiumOrder as entry, idx (`podium-${entry?.rank}-${idx}`)}
							{@const isFirst = idx === 1}
							{@const isSecond = idx === 0}
							{@const rankNum = isFirst ? 1 : isSecond ? 2 : 3}
							{@const height = isFirst ? 'h-36' : isSecond ? 'h-28' : 'h-24'}
							{@const borderColor = isFirst
								? 'border-[#4DD9FF]'
								: isSecond
									? 'border-[#CBD5E1] dark:border-[#26374F]'
									: 'border-[#CD7F32]'}
							{@const rankColor = isFirst
								? 'text-[#0284C7] dark:text-[#4DD9FF]'
								: isSecond
									? 'text-slate-600 dark:text-slate-300'
									: 'text-[#CD7F32]'}

							<div
								class="flex flex-col items-center gap-1.5 min-w-[80px] sm:min-w-[110px]"
							>
								<div class="relative mb-1">
									<RankIcon
										rank={isFirst ? 'apex' : isSecond ? 'sovereign' : 'ascendant'}
										size={isFirst ? 'lg' : 'md'}
									/>
								</div>

								<h4
									class="font-display font-black text-xs sm:text-sm uppercase italic text-[#1A2332] dark:text-white truncate max-w-[100px] text-center"
								>
									{entry?.playerName}
								</h4>
								<span
									class="font-tech text-[10px] font-bold text-[#0284C7] dark:text-[#4DD9FF]"
								>
									{entry?.rating?.toLocaleString()} RR
								</span>

								<!-- Podium Pedestal Block -->
								<div
									class="w-full {height} {borderColor} border-t-2 border-x-2 bg-gradient-to-b from-white dark:from-[#131C2A] to-[#DFE5EC] dark:to-[#0A0F18] flex items-center justify-center clip-chamfer-sm shadow-sm"
								>
									<span class="font-display font-black text-xl sm:text-2xl {rankColor}">
										#{rankNum}
									</span>
								</div>
							</div>
						{/each}
					</div>
				</div>

				<!-- Leaderboard Table -->
				<div
					class="bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md shadow-md overflow-x-auto"
				>
					<table class="w-full text-left border-collapse min-w-[620px]">
						<thead>
							<tr
								class="bg-[#DFE5EC] dark:bg-[#141D2B] text-slate-600 dark:text-slate-300 border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] text-[10px] font-tech font-extrabold uppercase tracking-wider"
							>
								<th class="py-3 px-4 w-16 text-center">RANK</th>
								<th class="py-3 px-4">COMMANDER CALLSIGN</th>
								<th class="py-3 px-4">TIER</th>
								<th class="py-3 px-4 text-center">WIN%</th>
								<th class="py-3 px-4 text-right">RATING (RR)</th>
							</tr>
						</thead>
						<tbody
							class="divide-y divide-[#CBD5E1] dark:divide-[#1E2B3E] text-xs font-tech"
						>
							{#each filteredEntries as entry, rowIdx (`row-${entry.rank}-${rowIdx}`)}
								{@const isUser = entry.isCurrentUser}
								<tr
									class="transition-colors {isUser
										? 'bg-[#0284C7]/20 font-bold border-l-4 border-l-[#0284C7] dark:border-l-[#4DD9FF]'
										: 'hover:bg-white dark:hover:bg-[#152030]'}"
								>
									<td class="py-3 px-4 text-center">
										<span
											class="inline-flex items-center justify-center w-6 h-6 rounded font-display font-black text-xs {entry.rank ===
											1
												? 'bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] shadow-sm'
												: entry.rank === 2
													? 'bg-[#CBD5E1] dark:bg-[#2B3B52] text-black dark:text-white'
													: entry.rank === 3
														? 'bg-[#CD7F32] text-white'
														: 'bg-[#131B27] text-white'}"
										>
											{entry.rank}
										</span>
									</td>

									<td class="py-3 px-4">
										<div class="flex items-center gap-2">
											<span
												class="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white"
											>
												{entry.playerName}
											</span>
											{#if isUser}
												<span
													class="px-1.5 py-0.2 bg-[#131B27] text-[#4DD9FF] text-[8px] font-bold rounded"
												>
													YOU
												</span>
											{/if}
										</div>
									</td>

									<td class="py-3 px-4">
										<div class="flex items-center gap-1.5">
											<RankIcon
												rank={entry.tierKey || 'sentinel'}
												size="xs"
											/>
											<span
												class="font-display font-bold text-xs uppercase text-[#0284C7] dark:text-[#4DD9FF]"
											>
												{entry.tier}
											</span>
										</div>
									</td>

									<td class="py-3 px-4 text-center font-bold text-[#10B981]">
										{entry.winRate}%
									</td>

									<td
										class="py-3 px-4 text-right font-display font-black text-sm text-[#1A2332] dark:text-white"
									>
										{entry.rating?.toLocaleString()} RR
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>

			<!-- Right Sidebar: Your Standing + Season Stats + Gap to Top 5 -->
			<div class="lg:col-span-4 flex flex-col gap-4">
				<!-- Your Standing Card -->
				<div
					class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md shadow-md text-center flex flex-col items-center gap-2"
				>
					<span
						class="font-tech text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase"
					>
						YOUR STANDING
					</span>

					<div class="my-1">
						<RankIcon rank="sovereign" size="xl" />
					</div>

					<div
						class="font-display font-black text-4xl uppercase italic text-[#0284C7] dark:text-[#4DD9FF] leading-none"
					>
						#{currentUser?.rank || 2}
					</div>

					<span
						class="font-display font-black text-xs uppercase tracking-wider text-[#1A2332] dark:text-white"
					>
						SOVEREIGN // GLOBAL RANK
					</span>

					<div class="mt-1">
						<span
							class="font-display font-black text-2xl text-[#1A2332] dark:text-white"
						>
							{myRR.toLocaleString()} RR
						</span>
						<span
							class="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase"
						>
							RANK RATING
						</span>
					</div>

					<button
						onclick={() => (activeTab = 'tiers')}
						class="w-full mt-3 py-2 bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] text-[#0284C7] dark:text-[#4DD9FF] border-2 border-[#CBD5E1] dark:border-[#26374F] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] text-xs font-display font-black uppercase tracking-wider clip-chamfer-sm transition-all cursor-pointer shadow-sm"
					>
						◈ VIEW RANK TIERS & RR MATRIX ›
					</button>
				</div>

				<!-- Season Telemetry Card -->
				<div
					class="p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-md"
				>
					<span
						class="font-display font-black text-xs uppercase text-[#1A2332] dark:text-white block mb-2"
					>
						SEASON TELEMETRY
					</span>

					<div class="grid grid-cols-2 gap-2">
						<div
							class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center"
						>
							<span class="text-base font-display font-black text-[#10B981]"
								>{currentUser?.wins || 265}</span
							>
							<span
								class="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5"
								>WINS</span
							>
						</div>
						<div
							class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center"
						>
							<span class="text-base font-display font-black text-[#EF4444]"
								>{currentUser?.losses || 123}</span
							>
							<span
								class="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5"
								>LOSSES</span
							>
						</div>
						<div
							class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center"
						>
							<span
								class="text-base font-display font-black text-[#0284C7] dark:text-[#4DD9FF]"
								>{currentUser?.winRate || 68.4}%</span
							>
							<span
								class="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5"
								>WIN RATE</span
							>
						</div>
						<div
							class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center"
						>
							<span class="text-base font-display font-black text-[#8B5CF6]"
								>TIER 07</span
							>
							<span
								class="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5"
								>RANK TIER</span
							>
						</div>
					</div>
				</div>

				<!-- Distance to Top 5 -->
				<div
					class="p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-md"
				>
					<span
						class="font-display font-black text-xs uppercase text-[#1A2332] dark:text-white block mb-2"
					>
						DISTANCE TO LEADERBOARD #1
					</span>
					<div class="space-y-1.5 text-xs font-tech">
						<div
							class="p-2 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between"
						>
							<span class="font-bold text-[#1A2332] dark:text-white"
								>#1 AETHER_VALKYRIE</span
							>
							<span class="font-bold text-[#EF4444]">−455 RR GAP</span>
						</div>
						<div
							class="p-2 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between"
						>
							<span class="font-bold text-[#1A2332] dark:text-white"
								>#3 SOLAR_SERAPH</span
							>
							<span class="font-bold text-[#10B981]">+265 RR AHEAD</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<!-- TAB 2: RANK TIERS & RR MATRIX (1-Line Horizontal Scrollable Roadmap Track) -->
		<div class="relative z-20 flex flex-col gap-5 flex-1">
			<!-- Top Player Tier Progression Header Banner -->
			<div
				class="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#0284C7] dark:border-[#4DD9FF] clip-diagonal-dual shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
			>
				<div class="flex items-center gap-4">
					<div class="relative">
						<RankIcon rank="sovereign" size="lg" />
					</div>
					<div>
						<span
							class="font-tech text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase"
						>
							CURRENT COMPETITIVE RANK
						</span>
						<h3
							class="font-display font-black text-2xl uppercase italic text-[#1A2332] dark:text-white"
						>
							{currentTier.name.toUpperCase()}
							<span class="text-sm text-slate-500 dark:text-slate-400 font-bold"
								>// TIER 0{currentTier.tier} ({currentTier.wingStructure})</span
							>
						</h3>
						<p
							class="font-tech text-xs text-[#0284C7] dark:text-[#4DD9FF] font-bold uppercase mt-0.5"
						>
							{currentTier.clearance}
						</p>
					</div>
				</div>

				<div class="flex flex-col gap-2 min-w-[300px] w-full lg:w-auto">
					<div class="flex items-center justify-between text-xs font-tech">
						<div class="flex flex-col">
							<span
								class="font-display font-black text-xl text-[#1A2332] dark:text-white"
								>{myRR.toLocaleString()} RR</span
							>
							<span
								class="text-[9px] text-slate-500 dark:text-slate-400 uppercase"
								>CURRENT RR</span
							>
						</div>

						<div class="text-right">
							{#if nextTier}
								<span
									class="font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] block uppercase"
								>
									NEXT: {nextTier.name.toUpperCase()} ({nextTier.wingStructure})
								</span>
								<span class="text-[10px] text-slate-500 dark:text-slate-400 block">
									Requires {nextTier.minRR} RR ({rrToNext} RR remaining)
								</span>
							{:else}
								<span
									class="font-display font-black text-sm text-[#0284C7] dark:text-[#4DD9FF] uppercase"
								>
									PINNACLE TIER ACHIEVED
								</span>
							{/if}
						</div>
					</div>

					<!-- Progress Bar -->
					<div
						class="w-full h-2.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] rounded-full overflow-hidden"
					>
						<div
							class="h-full bg-[#0284C7] dark:bg-[#4DD9FF] rounded-full transition-all duration-300"
							style="width: {currentProgress}%;"
						></div>
					</div>
				</div>
			</div>

			<!-- Track Header & Controls -->
			<div
				class="flex items-center justify-between border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] pb-2"
			>
				<div>
					<span
						class="font-tech text-xs font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider block"
					>
						// COMPETITIVE RANK ROADMAP
					</span>
					<span
						class="font-display font-bold text-xs text-slate-600 dark:text-slate-300 uppercase"
					>
						NEURAL WING ROADMAP: TIER 01 SINGLE PRISM → TIER 08 CELESTIAL ARCHON SINGULARITY
					</span>
				</div>

				<div class="flex items-center gap-2">
					<button
						onclick={() => scrollTrack(-360)}
						title="Scroll Left"
						class="w-8 h-8 rounded bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] border border-[#CBD5E1] dark:border-[#26374F] text-[#1A2332] dark:text-white font-black flex items-center justify-center cursor-pointer transition-colors shadow-sm"
					>
						‹
					</button>
					<button
						onclick={() => scrollTrack(360)}
						title="Scroll Right"
						class="w-8 h-8 rounded bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] border border-[#CBD5E1] dark:border-[#26374F] text-[#1A2332] dark:text-white font-black flex items-center justify-center cursor-pointer transition-colors shadow-sm"
					>
						›
					</button>
				</div>
			</div>

			<!-- 8-Tier Horizontal Scrollable Roadmap Track -->
			<div
				bind:this={trackElement}
				class="flex-1 flex gap-4 overflow-x-auto pb-4 scrollbar-none scroll-smooth items-stretch"
			>
				{#each RANK_TIERS_MATRIX as tier (tier.id)}
					{@const isCurrent = currentTier.id === tier.id}
					{@const isAchieved = myRR >= tier.minRR && !isCurrent}

					<div
						class="
							w-80 shrink-0 p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr shadow-md flex flex-col justify-between min-h-[500px] transition-all
							{isCurrent
							? 'border-[#0284C7] dark:border-[#4DD9FF] bg-white dark:bg-[#121A28] shadow-[0_0_24px_rgba(77,217,255,0.35)]'
							: isAchieved
								? 'border-[#10B981]'
								: 'border-[#CBD5E1] dark:border-[#1E2B3E]'}
						"
					>
						<div class="flex flex-col flex-1">
							<!-- Tier Number & Status Pill -->
							<div class="flex items-center justify-between mb-2">
								<span
									class="font-mono text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider"
								>
									TIER 0{tier.tier}
								</span>
								{#if isCurrent}
									<span
										class="px-2 py-0.5 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-[9px] font-display font-black uppercase rounded shadow-sm"
									>
										◈ CURRENT RANK
									</span>
								{:else if isAchieved}
									<span
										class="px-2 py-0.5 bg-[#10B981] text-white text-[9px] font-display font-black uppercase rounded shadow-sm"
									>
										✓ ACHIEVED
									</span>
								{:else}
									<span
										class="px-2 py-0.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] text-slate-600 dark:text-slate-400 text-[9px] font-tech font-bold uppercase rounded"
									>
										🔒 +{tier.minRR - myRR} RR
									</span>
								{/if}
							</div>

							<!-- Large Emblem Showcase -->
							<div class="flex flex-col items-center justify-center my-auto py-3">
								<div class="mb-3 transition-transform hover:scale-105">
									<RankIcon rank={tier.rankKey} size="xl" />
								</div>
								<h4
									class="font-display font-black text-xl uppercase italic tracking-wide text-center"
									style="color: {tier.colorHex};"
								>
									{tier.name}
								</h4>
								<span
									class="text-[11px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5"
								>
									{tier.wingStructure}
								</span>
								<div
									class="px-3.5 py-1 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-xs font-tech font-black text-[#1A2332] dark:text-white mt-2 shadow-sm"
								>
									{tier.minRR} – {tier.maxRR === 9999 ? 'MAX' : tier.maxRR} RR
								</div>
							</div>

							<p
								class="text-xs font-tech text-slate-600 dark:text-slate-300 mt-2 leading-relaxed text-center"
							>
								{tier.description}
							</p>
						</div>

						<!-- Rewards Footer -->
						<div
							class="mt-4 pt-3.5 border-t border-[#CBD5E1] dark:border-[#1E2B3E] space-y-1.5 text-xs font-tech bg-white/50 dark:bg-[#070B12]/60 -mx-5 -mb-5 p-4 rounded-b"
						>
							<div>
								<span
									class="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase block tracking-wider"
									>SEASON REWARD</span
								>
								<span class="font-bold text-[#1A2332] dark:text-white block truncate"
									>{tier.rewards}</span
								>
							</div>
							<div>
								<span
									class="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase block tracking-wider"
									>CLEARANCE</span
								>
								<span
									class="text-[10px] text-[#0284C7] dark:text-[#4DD9FF] font-bold truncate block"
									>{tier.clearance}</span
								>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
