<script lang="ts">
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { Divider } from '$lib/components/primitives';
	import LeaderboardRow from '$lib/components/client/LeaderboardRow.svelte';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import FilterTabs from '$lib/components/client/FilterTabs.svelte';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';
	import { formatInt } from '$lib/format';
	import { RANK_TIERS, getRankTierByRR, getNextRankTier } from '$lib/data/ranks';

	let { data }: { data: any } = $props();
	const lb = $derived(data?.leaderboard ?? []);
	const profile = $derived(data?.profile);
	const myUserId = $derived(data?.userId);

	let activeTab = $state<'leaderboard' | 'tiers'>('leaderboard');
	let trackContainer = $state<HTMLDivElement | null>(null);

	function scrollTrack(delta: number) {
		if (trackContainer) {
			trackContainer.scrollBy({ left: delta, behavior: 'smooth' });
		}
	}

	onMount(() => {
		const paramTab = $page.url.searchParams.get('tab');
		if (paramTab === 'tiers' || paramTab === 'matrix') {
			activeTab = 'tiers';
		}
	});

	const tabs = [
		{ key: 'leaderboard', label: '🏆 GLOBAL RANKINGS' },
		{ key: 'tiers', label: '◈ RANK TIERS & RR MATRIX' }
	];

	const top3 = $derived(
		lb.filter((e: any) => e.rank <= 3 && e.userId !== myUserId).sort((a: any, b: any) => a.rank - b.rank)
	);
	const rest = $derived(lb.filter((e: any) => e.rank > 3 && e.userId !== myUserId));
	const you = $derived(
		lb.find((e: any) => e.userId === myUserId) ?? {
			rank: 0,
			name: profile?.callsign ?? 'You',
			wins: profile?.wins ?? 0,
			losses: profile?.losses ?? 0,
			rr: profile?.rr ?? 0,
			tier: profile?.rankTier?.name ?? 'Ensign',
			rate: profile?.totalMatches
				? `${Math.round((profile.wins / profile.totalMatches) * 100)}%`
				: '0%'
		}
	);

	const podiumOrder = $derived([top3[1], top3[0], top3[2]]);
	const podiumHeights = ['110px', '140px', '85px'];
	const podiumColors = ['var(--silver)', 'var(--amber)', '#cd7f32'];
	const podiumClasses = ['second', 'first', 'third'];

	const myRR = $derived(profile?.rr ?? you.rr ?? you.pts ?? 0);
	const currentTier = $derived(getRankTierByRR(myRR));
	const nextTier = $derived(getNextRankTier(myRR));

	const rrToNext = $derived.by(() => {
		if (!nextTier) return 0;
		return Math.max(0, nextTier.minRR - myRR);
	});

	const currentTierProgress = $derived.by(() => {
		if (!nextTier) return 100;
		const range = nextTier.minRR - currentTier.minRR;
		const progress = myRR - currentTier.minRR;
		return Math.max(0, Math.min(100, (progress / range) * 100));
	});

	const distanceTop5 = $derived(
		lb
			.filter((e: any) => e.userId !== myUserId && e.rank <= 5)
			.map((e: any) => ({
				...e,
				diff: e.rr - myRR
			}))
	);
</script>

<div class="lb-page">
	<PageHeader
		title="COMPETITIVE PROTOCOL"
		sub="SEASON 04 // STANDINGS & TIER CLASSIFICATION"
	/>

	<!-- Sub-Nav Tab Bar -->
	<div class="filter-bar">
		<FilterTabs {tabs} active={activeTab} onchange={(key) => (activeTab = key as 'leaderboard' | 'tiers')} />
	</div>

	<div class="lb-body">
		{#if activeTab === 'leaderboard'}
			<!-- ── Tab 1: Global Leaderboard ── -->
			<div class="lb-layout">
				<div class="lb-main">
					<!-- Holographic Podium -->
					<div class="podium-section panel clip-sm">
						<div class="pod-sec-tag">// TOP FLEET ACES</div>
						<div class="podium">
							{#each podiumOrder as entry, i (i)}
								{#if entry}
									<div class="podium-slot {podiumClasses[i]}">
										<div class="pod-avatar {podiumClasses[i]}">
											<RankIcon rank={entry.tier} size="md" />
										</div>
										<div class="pod-name">{entry.name}</div>
										<div class="pod-pts">{formatInt(entry.rr ?? entry.pts ?? 0)} RR</div>
										<div class="pod-block {podiumClasses[i]}" style="height: {podiumHeights[i]}">
											<div class="pod-rank-num" style="color: {podiumColors[i]}">
												{#if entry.rank === 1}
													🏆 #1
												{:else}
													#{entry.rank}
												{/if}
											</div>
										</div>
									</div>
								{/if}
							{/each}
						</div>
					</div>

					<div class="lb-table-wrap">
						<div class="lb-hdr">
							<span class="lb-hdr-rank">RANK</span>
							<span class="lb-hdr-player">COMMANDER</span>
							<span class="lb-hdr-wins">WINS</span>
							<span class="lb-hdr-rate">WIN%</span>
							<span class="lb-hdr-pts">RATING</span>
						</div>
						{#each rest as entry (entry.rank)}
							<LeaderboardRow
								rank={entry.rank}
								name={entry.name}
								wins={entry.wins}
								rate={entry.losses
									? `${Math.round((entry.wins / (entry.wins + entry.losses)) * 100)}%`
									: '0%'}
								pts={entry.rr ?? entry.pts ?? 0}
								tier={entry.tier}
							/>
						{/each}
						<Divider label="RANK GAP" />
						<LeaderboardRow
							rank={you.rank}
							name={you.name}
							wins={you.wins}
							rate={you.rate ?? '0%'}
							pts={you.rr ?? you.pts ?? 0}
							tier={you.tier}
							you={true}
						/>
					</div>
				</div>

				<!-- Leaderboard Sidebar -->
				<div class="lb-sidebar">
					<div class="lb-sidebar-card panel clip-sm accent-cyan">
						<div class="blk-title">YOUR STANDING</div>
						<div class="my-rank-display">
							<RankIcon rank={currentTier.name} size="lg" />
							<div class="mrd-pos">#{you.rank || '—'}</div>
							<div class="mrd-label">{currentTier.name.toUpperCase()} // GLOBAL RANK</div>
							<div style="height: 6px"></div>
							<div class="mrd-pts">{formatInt(myRR)} RR</div>
							<div class="mrd-ptslabel">RANK RATING</div>
						</div>

						<button class="ghost-btn tiers-switch-btn" onclick={() => (activeTab = 'tiers')}>
							<span>◈ VIEW RANK TIERS & RR ›</span>
						</button>
					</div>

					<div class="lb-sidebar-card panel clip-sm accent-amber">
						<div class="blk-title">SEASON TELEMETRY</div>
						<div class="mini-stat-grid">
							<div class="mstat">
								<div class="mstat-val">{profile?.wins ?? 0}</div>
								<div class="mstat-key">WINS</div>
							</div>
							<div class="mstat">
								<div class="mstat-val red">{profile?.losses ?? 0}</div>
								<div class="mstat-key">LOSSES</div>
							</div>
							<div class="mstat">
								<div class="mstat-val green">
									{profile?.totalMatches
										? `${Math.round((profile.wins / profile.totalMatches) * 100)}%`
										: '0%'}
								</div>
								<div class="mstat-key">WIN RATE</div>
							</div>
							<div class="mstat">
								<div class="mstat-val purple">{currentTier.name}</div>
								<div class="mstat-key">RANK TIER</div>
							</div>
						</div>
					</div>

					<div class="lb-sidebar-card panel clip-sm accent-purple">
						<div class="blk-title">DISTANCE TO TOP 5</div>
						{#each distanceTop5 as entry (entry.rank)}
							<div class="dist-row">
								<div>
									<div class="dist-name">#{entry.rank} {entry.name}</div>
								</div>
								<div class="dist-gap">−{formatInt(entry.diff)} RR</div>
							</div>
						{/each}
					</div>
				</div>
			</div>

		{:else}
			<!-- ── Tab 2: Rank Tiers & Required RR Matrix (Scrollable 1-Line Row) ── -->
			<div class="tiers-codex-layout">
				<!-- Top Player Tier Progression Header Banner -->
				<div class="my-tier-banner panel clip-sm accent-cyan">
					<div class="mtb-left">
						<div class="mtb-icon">
							<RankIcon rank={currentTier.name} size="xl" />
						</div>
						<div class="mtb-info">
							<div class="mtb-tag">CURRENT COMPETITIVE RANK</div>
							<h2 class="mtb-name">{currentTier.name.toUpperCase()} <span class="mtb-tier-sub">// TIER 0{currentTier.tier}</span></h2>
							<div class="mtb-clearance">{currentTier.clearance}</div>
						</div>
					</div>

					<div class="mtb-right">
						<div class="mtb-rr-status">
							<div class="mtb-curr-rr">
								<span class="mrr-val">{formatInt(myRR)}</span>
								<span class="mrr-unit">CURRENT RR</span>
							</div>
							<div class="mtb-next-info">
								{#if nextTier}
									<span class="next-lbl">NEXT PROMOTION: <strong>{nextTier.name.toUpperCase()}</strong></span>
									<span class="next-req">Requires <strong>{nextTier.minRR} RR</strong> ({rrToNext} RR remaining)</span>
								{:else}
									<span class="next-lbl hi-gold">PINNACLE TIER ACHIEVED</span>
									<span class="next-req">Global Sovereign Fleet Apex</span>
								{/if}
							</div>
						</div>

						<div class="mtb-progress-bar">
							<div class="mtb-fill" style="width: {currentTierProgress}%;"></div>
						</div>
					</div>
				</div>

				<!-- Track Header & Scroll Buttons -->
				<div class="tiers-track-header">
					<div class="tth-left">
						<span class="tth-tag">// COMPETITIVE RANK ROADMAP</span>
						<span class="tth-sub">LINEAR PROGRESSION: TIER 01 ENSIGN → TIER 08 GRAND ADMIRAL</span>
					</div>
					<div class="tth-controls">
						<button class="track-nav-btn" onclick={() => scrollTrack(-320)} title="Scroll Left">‹</button>
						<button class="track-nav-btn" onclick={() => scrollTrack(320)} title="Scroll Right">›</button>
					</div>
				</div>

				<!-- 8-Tier Horizontal Scrollable Track -->
				<div class="tiers-track-container" bind:this={trackContainer}>
					{#each RANK_TIERS as tier (tier.id)}
						{@const isCurrent = currentTier.id === tier.id}
						{@const isAchieved = myRR >= tier.minRR && !isCurrent}
						{@const isLocked = myRR < tier.minRR}
						<div
							class="tier-card panel clip-sm"
							class:is-current={isCurrent}
							class:is-achieved={isAchieved}
							class:is-locked={isLocked}
							style="--tier-col: {tier.colorHex};"
						>
							<div class="tc-header">
								<span class="tc-num">TIER 0{tier.tier}</span>
								{#if isCurrent}
									<span class="tc-status-pill current">◈ CURRENT RANK</span>
								{:else if isAchieved}
									<span class="tc-status-pill achieved">✓ ACHIEVED</span>
								{:else}
									<span class="tc-status-pill locked">🔒 +{tier.minRR - myRR} RR</span>
								{/if}
							</div>

							<div class="tc-body">
								<div class="tc-emblem">
									<RankIcon rank={tier.name} size="lg" />
								</div>
								<div class="tc-titles">
									<h3 class="tc-name" style="color: {tier.colorHex};">{tier.name.toUpperCase()}</h3>
									<div class="tc-rr-range">
										<span class="tc-rr-badge">{tier.minRR} – {tier.maxRR === 9999 ? 'MAX' : tier.maxRR} RR</span>
									</div>
								</div>
							</div>

							<p class="tc-desc">{tier.description}</p>

							<div class="tc-footer">
								<div class="tc-reward-row">
									<span class="tcr-lbl">SEASON REWARD</span>
									<span class="tcr-val">{tier.rewards}</span>
								</div>
								<div class="tc-clearance-row">
									<span class="tcr-lbl">CLEARANCE</span>
									<span class="tcr-clearance">{tier.clearance}</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.lb-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		width: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.filter-bar {
		display: flex;
		align-items: center;
		padding: 8px 24px;
		border-bottom: 1px solid var(--line);
		background: var(--panel-2);
		flex-shrink: 0;
	}

	.lb-body {
		flex: 1;
		overflow-y: auto;
		padding: 20px 24px;
	}

	.lb-layout {
		display: grid;
		grid-template-columns: 1fr 300px;
		gap: 20px;
	}

	/* ── Podium ── */
	.podium-section {
		padding: 16px 20px 0;
		background:
			radial-gradient(ellipse at center top, rgba(255, 176, 32, 0.08), transparent 70%),
			var(--panel);
		border: 1px solid var(--line);
		margin-bottom: 20px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.pod-sec-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--amber);
		letter-spacing: 1.5px;
	}

	.podium {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 24px;
		padding: 0 10px;
	}

	.podium-slot {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
	}

	.pod-avatar {
		width: 48px;
		height: 48px;
		display: grid;
		place-items: center;
		border: 1px solid;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.pod-avatar.first {
		background: rgba(255, 176, 32, 0.15);
		border-color: var(--amber);
		box-shadow: 0 0 18px rgba(255, 176, 32, 0.3);
	}

	.pod-avatar.second {
		background: rgba(192, 192, 192, 0.1);
		border-color: #c0c0c0;
		box-shadow: 0 0 12px rgba(192, 192, 192, 0.2);
	}

	.pod-avatar.third {
		background: rgba(180, 120, 60, 0.1);
		border-color: #cd7f32;
		box-shadow: 0 0 12px rgba(180, 120, 60, 0.2);
	}

	.pod-name {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-align: center;
		color: var(--ink);
	}

	.pod-pts {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
	}

	.pod-block {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 90px;
		justify-content: flex-end;
		padding-bottom: 6px;
		clip-path: polygon(4px 0, 100% 0, 100% 100%, 0 100%, 0 4px);
	}

	.pod-block.first {
		background: linear-gradient(180deg, rgba(255, 176, 32, 0.18), var(--panel-2));
		border: 1px solid rgba(255, 176, 32, 0.4);
		border-bottom: none;
	}

	.pod-block.second {
		background: linear-gradient(180deg, rgba(192, 192, 192, 0.14), var(--panel-2));
		border: 1px solid rgba(192, 192, 192, 0.25);
		border-bottom: none;
	}

	.pod-block.third {
		background: linear-gradient(180deg, rgba(180, 120, 60, 0.14), var(--panel-2));
		border: 1px solid rgba(180, 120, 60, 0.25);
		border-bottom: none;
	}

	.pod-rank-num {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
	}

	/* ── Table ── */
	.lb-table-wrap {
		margin-top: 4px;
	}

	.lb-hdr {
		display: flex;
		padding: 6px 14px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1px;
		color: var(--ink-faint);
		text-transform: uppercase;
		margin-bottom: 6px;
	}

	.lb-hdr-rank { width: 48px; flex-shrink: 0; }
	.lb-hdr-player { flex: 1; }
	.lb-hdr-wins { width: 55px; text-align: right; flex-shrink: 0; }
	.lb-hdr-rate { width: 55px; text-align: right; flex-shrink: 0; }
	.lb-hdr-pts { width: 90px; text-align: right; flex-shrink: 0; }

	/* ── Sidebar Cards ── */
	.lb-sidebar-card {
		padding: 16px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		margin-bottom: 14px;
	}

	.blk-title {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		margin-bottom: 10px;
		color: var(--ink);
	}

	/* ── Your Standing ── */
	.my-rank-display {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
		padding: 8px 0;
	}

	.mrd-pos {
		font-family: var(--f-display);
		font-size: 38px;
		color: var(--cyan);
		text-shadow: 0 0 20px rgba(62, 230, 255, 0.4);
		letter-spacing: 1px;
		line-height: 1;
	}

	.mrd-label {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1.5px;
		text-transform: uppercase;
	}

	.mrd-pts {
		font-family: var(--f-mono);
		font-size: 18px;
		font-weight: 700;
		color: var(--ink);
	}

	.mrd-ptslabel {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		letter-spacing: 1px;
	}

	.tiers-switch-btn {
		width: 100%;
		margin-top: 10px;
		padding: 8px;
		font-family: var(--f-head);
		font-size: 10.5px;
		font-weight: 700;
		letter-spacing: 0.8px;
		border-color: var(--cyan);
		color: var(--cyan);
	}

	/* ── Season Stats ── */
	.mini-stat-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
		margin-top: 6px;
	}

	.mstat {
		padding: 8px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		text-align: center;
	}

	.mstat-val {
		font-family: var(--f-head);
		font-size: 15px;
		font-weight: 700;
		color: var(--cyan);
	}

	.mstat-val.red { color: var(--red); }
	.mstat-val.green { color: var(--green); }
	.mstat-val.purple { font-size: 11px; color: var(--purple); }

	.mstat-key {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
		margin-top: 2px;
	}

	.dist-row {
		display: flex;
		justify-content: space-between;
		padding: 7px 0;
		border-bottom: 1px solid var(--line);
	}

	.dist-row:last-child { border-bottom: none; }
	.dist-name { font-family: var(--f-head); font-size: 11px; font-weight: 700; color: var(--ink); }
	.dist-gap { font-family: var(--f-mono); font-size: 10px; color: var(--red); }

	/* ═════════════════════════════════════════════════════════
	   ── TAB 2: RANK TIERS & RR MATRIX (1-Line Scrollable) ──
	   ═════════════════════════════════════════════════════════ */
	.tiers-codex-layout {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	/* Top My Tier Header */
	.my-tier-banner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 16px 24px;
		background: linear-gradient(90deg, rgba(62, 230, 255, 0.08), rgba(21, 28, 36, 0.95));
		border: 1px solid var(--line);
		gap: 24px;
	}

	.mtb-left {
		display: flex;
		align-items: center;
		gap: 18px;
	}

	.mtb-icon {
		filter: drop-shadow(0 0 16px rgba(62, 230, 255, 0.4));
	}

	.mtb-info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.mtb-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1.5px;
	}

	.mtb-name {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 2px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
	}

	.mtb-tier-sub {
		font-family: var(--f-mono);
		font-size: 12px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.mtb-clearance {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--silver);
		letter-spacing: 1px;
	}

	.mtb-right {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 320px;
	}

	.mtb-rr-status {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
	}

	.mtb-curr-rr {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.mrr-val {
		font-family: var(--f-display);
		font-size: 22px;
		color: var(--ink);
		line-height: 1;
	}

	.mrr-unit {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--cyan);
		letter-spacing: 1px;
		font-weight: 700;
	}

	.mtb-next-info {
		display: flex;
		flex-direction: column;
		text-align: right;
		gap: 1px;
	}

	.next-lbl {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.next-lbl strong { color: var(--ink); }
	.hi-gold { color: var(--amber); }

	.next-req {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--silver);
	}

	.next-req strong { color: var(--cyan); }

	.mtb-progress-bar {
		width: 100%;
		height: 6px;
		background: rgba(255, 255, 255, 0.08);
		border-radius: 2px;
		overflow: hidden;
	}

	.mtb-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), #8ff2ff);
		box-shadow: 0 0 10px var(--cyan);
		transition: width 0.3s ease;
	}

	/* ── Track Header & Scroll Buttons ── */
	.tiers-track-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 4px 2px;
	}

	.tth-left {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.tth-tag {
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1.5px;
	}

	.tth-sub {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.tth-controls {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.track-nav-btn {
		width: 32px;
		height: 32px;
		display: grid;
		place-items: center;
		background: var(--panel);
		border: 1px solid var(--line);
		color: var(--ink);
		font-family: var(--f-display);
		font-size: 18px;
		cursor: pointer;
		transition: all 0.15s ease;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.track-nav-btn:hover {
		border-color: var(--cyan);
		color: var(--cyan);
		background: var(--panel-2);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.3);
	}

	/* ── 1-Line Scrollable Track ── */
	.tiers-track-container {
		display: flex;
		gap: 14px;
		overflow-x: auto;
		overflow-y: hidden;
		padding: 4px 2px 14px 2px;
		scroll-snap-type: x mandatory;
		-webkit-overflow-scrolling: touch;
	}

	.tiers-track-container::-webkit-scrollbar {
		height: 6px;
	}

	.tiers-track-container::-webkit-scrollbar-track {
		background: var(--panel-2);
		border: 1px solid var(--line);
		border-radius: 3px;
	}

	.tiers-track-container::-webkit-scrollbar-thumb {
		background: var(--line-strong);
		border-radius: 3px;
	}

	.tiers-track-container::-webkit-scrollbar-thumb:hover {
		background: var(--cyan);
	}

	.tier-card {
		flex: 0 0 280px;
		width: 280px;
		min-width: 280px;
		max-width: 280px;
		scroll-snap-align: start;
		padding: 16px;
		background: var(--panel);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 10px;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		position: relative;
	}

	.tier-card:hover {
		transform: translateY(-3px);
		border-color: var(--tier-col);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 16px var(--tier-col);
	}

	.tier-card.is-current {
		border-color: var(--cyan);
		background: linear-gradient(160deg, rgba(62, 230, 255, 0.08), var(--panel));
		box-shadow: 0 0 20px rgba(62, 230, 255, 0.25);
	}

	.tier-card.is-achieved {
		border-color: rgba(190, 215, 240, 0.18);
	}

	.tier-card.is-locked {
		opacity: 0.8;
	}

	.tc-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 6px;
		border-bottom: 1px solid var(--line);
	}

	.tc-num {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.tc-status-pill {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 0.8px;
		padding: 2px 6px;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.tc-status-pill.current {
		background: var(--cyan);
		color: #04080c;
		box-shadow: 0 0 8px var(--cyan);
	}

	.tc-status-pill.achieved {
		background: rgba(62, 255, 163, 0.12);
		border: 1px solid rgba(62, 255, 163, 0.4);
		color: var(--green);
	}

	.tc-status-pill.locked {
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--line);
		color: var(--ink-faint);
	}

	.tc-body {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 4px 0;
	}

	.tc-emblem {
		width: 48px;
		height: 48px;
		display: grid;
		place-items: center;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		flex-shrink: 0;
	}

	.tc-titles {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.tc-name {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1.5px;
		margin: 0;
		line-height: 1;
	}

	.tc-rr-range {
		display: flex;
		align-items: center;
	}

	.tc-rr-badge {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
	}

	.tc-desc {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.4;
		margin: 0;
		min-height: 34px;
	}

	.tc-footer {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding-top: 8px;
		border-top: 1px solid var(--line);
		margin-top: auto;
	}

	.tc-reward-row, .tc-clearance-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	.tcr-lbl {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--ink-faint);
		letter-spacing: 0.8px;
		text-transform: uppercase;
	}

	.tcr-val {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		color: var(--amber);
		text-align: right;
	}

	.tcr-clearance {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--silver);
		letter-spacing: 0.5px;
		text-align: right;
	}
</style>
