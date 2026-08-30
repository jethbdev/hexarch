<script lang="ts">
	import { Divider } from '$lib/components/primitives';
	import LeaderboardRow from '$lib/components/client/LeaderboardRow.svelte';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const lb = $derived(data?.leaderboard ?? []);
	const profile = $derived(data?.profile);
	const myUserId = $derived(data?.userId);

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
	<PageHeader title="GLOBAL LEADERBOARD" sub="FLEET COMMAND CLASSIFIED STANDINGS" />

	<div class="lb-body">
		<div class="lb-main-col">
			<div class="lb-content">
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


			<div class="lb-sidebar">
				<div class="lb-sidebar-card panel clip-sm accent-cyan">
					<div class="blk-title">YOUR STANDING</div>
					<div class="my-rank-display">
						<RankIcon rank={profile?.rankTier?.name ?? you.tier ?? 'Ensign'} size="lg" />
						<div class="mrd-pos">#{you.rank || '—'}</div>
						<div class="mrd-label">{profile?.rankTier?.name?.toUpperCase() ?? 'ENSIGN'} // GLOBAL RANK</div>
						<div style="height: 6px"></div>
						<div class="mrd-pts">{formatInt(myRR)} RR</div>
						<div class="mrd-ptslabel">RATING POINTS</div>
					</div>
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
							<div class="mstat-val purple">{profile?.rankTier?.name ?? 'Ensign'}</div>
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
	</div>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		height: 100%;
		width: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 16px 20px;
	}

	.lb-layout {
		display: grid;
		grid-template-columns: 1fr 280px;
		gap: 16px;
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
		gap: 20px;
		padding: 0 10px;
	}


	.podium-slot {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
	}

	.pod-avatar {
		width: 46px;
		height: 46px;
		display: grid;
		place-items: center;
		font-family: var(--f-display);
		font-size: 22px;
		border: 1px solid;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.pod-avatar.p1 {
		background: rgba(255, 176, 32, 0.15);
		border-color: var(--amber);
		color: var(--amber);
		box-shadow: 0 0 18px rgba(255, 176, 32, 0.3);
	}

	.pod-avatar.p2 {
		background: rgba(192, 192, 192, 0.1);
		border-color: #c0c0c0;
		color: #c0c0c0;
		box-shadow: 0 0 12px rgba(192, 192, 192, 0.2);
	}

	.pod-avatar.p3 {
		background: rgba(180, 120, 60, 0.1);
		border-color: #cd7f32;
		color: #cd7f32;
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
		width: 86px;
		justify-content: flex-end;
		padding-bottom: 6px;
		clip-path: polygon(4px 0, 100% 0, 100% 100%, 0 100%, 0 4px);
	}

	.pod-block.p1 {
		background: linear-gradient(180deg, rgba(255, 176, 32, 0.18), var(--panel-2));
		border: 1px solid rgba(255, 176, 32, 0.4);
		border-bottom: none;
	}

	.pod-block.p2 {
		background: linear-gradient(180deg, rgba(192, 192, 192, 0.14), var(--panel-2));
		border: 1px solid rgba(192, 192, 192, 0.25);
		border-bottom: none;
	}

	.pod-block.p3 {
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

	.lb-hdr-rank {
		width: 48px;
		flex-shrink: 0;
	}
	.lb-hdr-player {
		flex: 1;
	}
	.lb-hdr-wins {
		width: 55px;
		text-align: right;
		flex-shrink: 0;
	}
	.lb-hdr-rate {
		width: 55px;
		text-align: right;
		flex-shrink: 0;
	}
	.lb-hdr-pts {
		width: 90px;
		text-align: right;
		flex-shrink: 0;
	}

	/* ── Sidebar Cards ── */
	.lb-sidebar-card {
		padding: 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		margin-bottom: 12px;
	}

	/* ── Your Standing ── */
	.my-rank-display {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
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
		font-size: 16px;
		font-weight: 700;
		color: var(--ink);
	}

	.mrd-ptslabel {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		letter-spacing: 1px;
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

	.mstat-val.red {
		color: var(--red);
	}

	.mstat-val.green {
		color: var(--green);
	}

	.mstat-val.purple {
		font-size: 12px;
		color: var(--purple);
	}

	.mstat-key {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
		margin-top: 2px;
	}

	/* ── Distance to Top ── */
	.dist-row {
		display: flex;
		justify-content: space-between;
		padding: 7px 0;
		border-bottom: 1px solid var(--line);
	}

	.dist-row:last-child {
		border-bottom: none;
	}

	.dist-name {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		color: var(--ink);
	}

	.dist-gap {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--red);
	}
</style>

