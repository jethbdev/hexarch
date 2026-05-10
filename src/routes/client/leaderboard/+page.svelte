<script lang="ts">
	import { Divider } from '$lib/components/primitives';
	import LeaderboardRow from '$lib/components/client/LeaderboardRow.svelte';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import { LB, PLAYER } from '$lib/data/player';

	const top3 = LB.filter((e) => e.rank <= 3 && !e.you).sort((a, b) => a.rank - b.rank);
	const rest = LB.filter((e) => e.rank > 3 && !e.you);
	const you = LB.find((e) => e.you) ?? {
		rank: PLAYER.globalRank,
		name: PLAYER.name + ' (You)',
		wins: 42,
		rate: '61%',
		pts: PLAYER.seasonPoints,
		you: true
	};

	const podiumOrder = [top3[1], top3[0], top3[2]];
	const podiumClasses = ['p2', 'p1', 'p3'];
	const podiumColors = ['#c0c0c0', 'var(--gold)', '#cd7f32'];
	const podiumHeights = ['44px', '60px', '32px'];

	const distanceTop5 = LB.filter((e) => !e.you && e.rank <= 5).map((e) => ({
		...e,
		diff: e.pts - PLAYER.seasonPoints
	}));
</script>

<div class="page">
	<PageHeader title="LEADERBOARD" sub="SEASON {PLAYER.season} · {PLAYER.seasonName}" />
	<div class="ibody">
		<div class="lb-layout">
			<div class="lb-main">
				<div class="podium">
					{#each podiumOrder as entry, i (i)}
						{#if entry}
							<div class="podium-slot">
								<div class="pod-avatar {podiumClasses[i]}">
									{entry.name.charAt(0)}
								</div>
								<div class="pod-name">{entry.name}</div>
								<div class="pod-pts">{entry.pts.toLocaleString()}</div>
								<div class="pod-block {podiumClasses[i]}" style="height: {podiumHeights[i]}">
									<div class="pod-rank-num" style="color: {podiumColors[i]}">
										{#if entry.rank === 1}
											🏆
										{:else}
											#{entry.rank}
										{/if}
									</div>
								</div>
							</div>
						{/if}
					{/each}
				</div>

				<div class="lb-table-wrap">
					<div class="lb-hdr">
						<span class="lb-hdr-rank">RANK</span>
						<span class="lb-hdr-player">PLAYER</span>
						<span class="lb-hdr-wins">WINS</span>
						<span class="lb-hdr-rate">RATE</span>
						<span class="lb-hdr-pts">POINTS</span>
					</div>
					{#each rest as entry (entry.rank)}
						<LeaderboardRow
							rank={entry.rank}
							name={entry.name}
							wins={entry.wins}
							rate={entry.rate}
							pts={entry.pts}
						/>
					{/each}
					<Divider label="RANK GAP" />
					<LeaderboardRow
						rank={you.rank}
						name={you.name}
						wins={you.wins}
						rate={you.rate}
						pts={you.pts}
						you={true}
					/>
				</div>
			</div>

			<div class="lb-sidebar">
				<div class="lb-sidebar-card">
					<div class="slabel">YOUR STANDING</div>
					<div class="my-rank-display">
						<div class="mrd-pos">#{PLAYER.globalRank}</div>
						<div class="mrd-label">GLOBAL RANK</div>
						<div style="height: 6px"></div>
						<div class="mrd-pts">{PLAYER.seasonPoints.toLocaleString()}</div>
						<div class="mrd-ptslabel">SEASON POINTS</div>
					</div>
				</div>

				<div class="lb-sidebar-card">
					<div class="slabel">SEASON STATS</div>
					<div class="mini-stat-grid">
						<div class="mstat">
							<div class="mstat-val">42</div>
							<div class="mstat-key">WINS</div>
						</div>
						<div class="mstat">
							<div class="mstat-val red">27</div>
							<div class="mstat-key">LOSSES</div>
						</div>
						<div class="mstat">
							<div class="mstat-val green">61%</div>
							<div class="mstat-key">WIN RATE</div>
						</div>
						<div class="mstat">
							<div class="mstat-val purple">ADMIRAL</div>
							<div class="mstat-key">RANK TIER</div>
						</div>
					</div>
				</div>

				<div class="lb-sidebar-card">
					<div class="slabel">DISTANCE TO TOP</div>
					{#each distanceTop5 as entry (entry.rank)}
						<div class="dist-row">
							<div>
								<div class="dist-name">#{entry.rank} {entry.name}</div>
							</div>
							<div class="dist-gap">−{entry.diff.toLocaleString()} pts</div>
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
	}

	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 18px 20px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	.lb-layout {
		display: grid;
		grid-template-columns: 1fr 260px;
		gap: 14px;
	}

	/* ── Podium ─────────────────────────────────────── */
	.podium {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 10px;
		margin-bottom: 20px;
		padding: 0 10px;
	}

	.podium-slot {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
	}

	.pod-avatar {
		width: 44px;
		height: 44px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		font-family: var(--font-title);
		font-size: 18px;
		font-weight: 700;
		border: 2px solid;
	}

	.pod-avatar.p1 {
		background: rgba(255, 204, 68, 0.12);
		border-color: var(--gold);
		color: var(--gold);
		box-shadow: 0 0 16px rgba(255, 204, 68, 0.2);
	}

	.pod-avatar.p2 {
		background: rgba(192, 192, 192, 0.1);
		border-color: #c0c0c0;
		color: #c0c0c0;
		box-shadow: 0 0 12px rgba(192, 192, 192, 0.15);
	}

	.pod-avatar.p3 {
		background: rgba(180, 120, 60, 0.1);
		border-color: #cd7f32;
		color: #cd7f32;
		box-shadow: 0 0 12px rgba(180, 120, 60, 0.15);
	}

	.pod-name {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-align: center;
	}

	.pod-pts {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
	}

	.pod-block {
		display: flex;
		flex-direction: column;
		align-items: center;
		border-radius: 3px 3px 0 0;
		width: 80px;
		justify-content: flex-end;
		padding-bottom: 6px;
	}

	.pod-block.p1 {
		background: linear-gradient(180deg, rgba(255, 204, 68, 0.1), rgba(255, 204, 68, 0.04));
		border: 1px solid rgba(255, 204, 68, 0.2);
		border-bottom: none;
	}

	.pod-block.p2 {
		background: linear-gradient(180deg, rgba(192, 192, 192, 0.08), rgba(192, 192, 192, 0.03));
		border: 1px solid rgba(192, 192, 192, 0.12);
		border-bottom: none;
	}

	.pod-block.p3 {
		background: linear-gradient(180deg, rgba(180, 120, 60, 0.08), rgba(180, 120, 60, 0.03));
		border: 1px solid rgba(180, 120, 60, 0.12);
		border-bottom: none;
	}

	.pod-rank-num {
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 700;
	}

	/* ── Table ──────────────────────────────────────── */
	.lb-table-wrap {
		margin-top: 4px;
	}

	.lb-hdr {
		display: flex;
		padding: 5px 14px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.12em;
		color: var(--text-dim);
		text-transform: uppercase;
		margin-bottom: 4px;
	}

	.lb-hdr-rank {
		width: 46px;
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
		width: 50px;
		text-align: right;
		flex-shrink: 0;
	}
	.lb-hdr-pts {
		width: 90px;
		text-align: right;
		flex-shrink: 0;
	}

	/* ── Sidebar Cards ──────────────────────────────── */
	.lb-sidebar-card {
		padding: 14px;
		background: linear-gradient(160deg, #0a1e30, #050e1c, #030a14);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow: var(--panel-shadow);
		position: relative;
		overflow: hidden;
		margin-bottom: 10px;
	}

	.lb-sidebar-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.4), transparent);
		pointer-events: none;
	}

	.slabel {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.2em;
		color: var(--text-dim);
		text-transform: uppercase;
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 8px;
	}

	.slabel::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-dim), transparent);
	}

	/* ── Your Standing ─────────────────────────────── */
	.my-rank-display {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		padding: 8px 0;
	}

	.mrd-pos {
		font-family: var(--font-mono);
		font-size: 32px;
		font-weight: 700;
		color: var(--primary);
		text-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
		letter-spacing: 0.05em;
		line-height: 1;
	}

	.mrd-label {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}

	.mrd-pts {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		color: var(--text);
		letter-spacing: 0.08em;
	}

	.mrd-ptslabel {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
	}

	/* ── Season Stats ───────────────────────────────── */
	.mini-stat-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
		margin-top: 6px;
	}

	.mstat {
		padding: 8px;
		background: rgba(59, 130, 246, 0.03);
		border: 1px solid rgba(59, 130, 246, 0.08);
		border-radius: 3px;
		text-align: center;
	}

	.mstat-val {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		color: var(--primary);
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
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		margin-top: 1px;
	}

	/* ── Distance to Top ────────────────────────────── */
	.dist-row {
		display: flex;
		justify-content: space-between;
		padding: 7px 0;
		border-bottom: 1px solid var(--border-dim);
	}

	.dist-row:last-child {
		border-bottom: none;
	}

	.dist-name {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
	}

	.dist-gap {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-dim);
	}
</style>
