<script lang="ts">
	import { goto } from '$app/navigation';
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import StatCard from '$lib/components/admin/StatCard.svelte';
	import { Badge, ProgressBar } from '$lib/components/primitives';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import { formatInt } from '$lib/format';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	let { data }: { data: any } = $props();
	const stats = $derived(data?.stats);

	let liveMatchCount = $state(0);

	$effect(() => {
		liveMatchCount = data?.stats?.liveMatches ?? 0;
		const interval = setInterval(() => {
			const delta = Math.floor(Math.random() * 5) - 2;
			liveMatchCount = Math.max(0, liveMatchCount + delta);
		}, 4000);
		return () => clearInterval(interval);
	});

	const ACTIVITY = [
		{
			dot: 'green',
			text: '<b>ADM_Alpha</b> reached <b style="color:var(--gold)">Admiral</b> rank',
			time: '2m ago'
		},
		{
			dot: 'blue',
			text: 'Bundle <b>Arctic Storm</b> purchased by <b>TyphoonK</b> (₡1800)',
			time: '4m ago'
		},
		{
			dot: 'red',
			text: 'Report <b>#RPT-221</b> submitted against <b>NullSector</b>',
			time: '7m ago'
		},
		{ dot: 'gold', text: 'Shop rotation updated · 6 bundles active', time: '11m ago' },
		{
			dot: 'green',
			text: '<b>SteelWave</b> won a ranked match vs <b>IronFleet</b>',
			time: '13m ago'
		},
		{ dot: 'purple', text: 'New user <b>CoralStrike</b> registered from EU', time: '15m ago' },
		{ dot: 'blue', text: 'Match <b>#MTH-8841</b> started (Ranked · APAC)', time: '17m ago' }
	];

	const REVENUE = [38200, 42100, 35800, 48900, 52200, 44100, 51140];
	const REVENUE_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
	const REVENUE_MAX = Math.max(...REVENUE);
	const REVENUE_TOTAL = REVENUE.reduce((a, b) => a + b, 0);

	const SERVERS = [
		{ name: 'APAC-01', ping: 18, load: 62, status: 'ok' as const },
		{ name: 'NA-01', ping: 44, load: 78, status: 'ok' as const },
		{ name: 'EU-01', ping: 31, load: 55, status: 'ok' as const },
		{ name: 'SA-01', ping: 88, load: 41, status: 'warn' as const }
	];

	function refreshDash() {
		showNotif?.('Dashboard refreshed');
	}
</script>

<svelte:head>
	<title>HEXARCH // MISSION CONTROL</title>
</svelte:head>

<AdminPageHeader
	eyebrow="Control Panel"
	title="Dashboard"
	sub="Real-time overview · Season 4 'Iron Depths'"
>
	<div class="live-indicator">
		<StatusDot status="online" pulse />
		<span class="live-text">{liveMatchCount} LIVE MATCHES</span>
	</div>
	<button class="btn btn-ghost btn-sm" onclick={refreshDash}>↻ REFRESH</button>
</AdminPageHeader>

<!-- STAT CARDS -->
<div class="grid-4" style="margin-bottom:12px;">
	<StatCard icon="👥" value={String(stats?.totalUsers ?? 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} label="Total Players" delta="" variant="default" />
	<StatCard
		icon="⚔"
		value={String(liveMatchCount)}
		label="Live Matches"
		delta=""
		variant="green"
	/>
	<StatCard icon="💰" value="₡ {formatInt(stats?.totalMatches ?? 0)}" label="Total Matches" delta="" variant="gold" />
	<StatCard
		icon="⚠"
		value={String(stats?.pendingReports ?? 0)}
		label="Pending Reports"
		delta=""
		deltaPositive={false}
		variant="red"
	/>
</div>

<!-- ACTIVITY + REVENUE + SERVERS -->
<div class="grid-2-3" style="margin-bottom:12px;">
	<!-- Activity Feed -->
	<AdminPanel title="Activity Log" sub="Last 15 minutes">
		{#snippet headerExtra()}
			<div class="live-indicator">
				<StatusDot status="online" pulse />
				<span class="live-text">LIVE</span>
			</div>
		{/snippet}
		{#each ACTIVITY as item, i (i)}
			<div class="activity-item">
				<div class="act-dot act-dot-{item.dot}"></div>
				<div class="act-text">{@html item.text}</div>
				<div class="act-time">{item.time}</div>
			</div>
		{/each}
	</AdminPanel>

	<!-- Revenue + Server Health Column -->
	<div class="right-column">
		<!-- Revenue Chart -->
		<AdminPanel title="Revenue — 7 Days" sub="Credits transacted">
			{#snippet headerExtra()}
				<Badge variant="gold">₡ {formatInt(REVENUE_TOTAL)} TOTAL</Badge>
			{/snippet}
			<div class="rev-chart">
				{#each REVENUE as val, i (i)}
					<div class="rev-bar-wrap">
						<div
							class="rev-bar"
							style:height="{Math.round((val / REVENUE_MAX) * 100)}%"
							style:background={i === 6 ? 'var(--primary)' : 'rgba(59,130,246,0.3)'}
							title="₡{formatInt(val)}"
						></div>
						<div class="rev-bar-lbl">{REVENUE_DAYS[i]}</div>
					</div>
				{/each}
			</div>
		</AdminPanel>

		<!-- Server Health -->
		<AdminPanel title="Server Health">
			{#each SERVERS as server (server.name)}
				<div class="metric-row">
					<div>
						<div class="metric-key">{server.name}</div>
					</div>
					<div class="metric-right">
						<div class="metric-label">LOAD</div>
						<ProgressBar
							value={server.load}
							max={100}
							color={server.load > 70 ? 'gold' : 'green'}
							height={4}
						/>
						<div
							class="metric-ping"
							style:color={server.status === 'warn' ? 'var(--gold)' : 'var(--green)'}
						>
							{server.ping}ms
						</div>
					</div>
				</div>
			{/each}
		</AdminPanel>
	</div>
</div>

<!-- Season Progress -->
<AdminPanel title="Season 4 — Iron Depths" sub="Progress & distribution">
	{#snippet headerExtra()}
		<div style="display:flex;gap:8px;">
			<Badge variant="green">ACTIVE</Badge>
			<button class="btn btn-ghost btn-sm" onclick={() => goto('/admin/seasons')}>MANAGE →</button>
		</div>
	{/snippet}
	<div class="grid-4" style="margin-bottom:14px;">
		<div>
			<div class="stat-label">TIME REMAINING</div>
			<div class="stat-value" style="color:var(--gold);">18d 04h 22m</div>
		</div>
		<div>
			<div class="stat-label">RANKED PLAYERS</div>
			<div class="stat-value" style="color:var(--primary);">9,412</div>
		</div>
		<div>
			<div class="stat-label">MATCHES PLAYED</div>
			<div class="stat-value">84,201</div>
		</div>
		<div>
			<div class="stat-label">AVG MATCH DURATION</div>
			<div class="stat-value">22m 14s</div>
		</div>
	</div>
	<div class="progress-label">SEASON PROGRESS (62%)</div>
	<ProgressBar value={62} max={100} color="primary" height={4} />
</AdminPanel>

<style>
	/* ── LIVE INDICATOR ───────────────────── */
	.live-indicator {
		display: inline-flex;
		align-items: center;
		gap: 5px;
	}
	.live-text {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--green);
		letter-spacing: 0.1em;
	}

	/* ── BUTTONS ──────────────────────────── */
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 6px 14px;
		border-radius: 3px;
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		transition: all 0.14s;
		cursor: pointer;
		border: none;
		background: none;
		color: inherit;
	}
	.btn-ghost {
		background: transparent;
		border: 1px solid rgba(59, 130, 246, 0.2);
		color: var(--text-muted);
	}
	.btn-ghost:hover {
		border-color: rgba(59, 130, 246, 0.35);
		color: var(--text);
	}
	.btn-sm {
		padding: 4px 10px;
		font-size: 9px;
	}

	/* ── GRIDS ────────────────────────────── */
	.grid-4 {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 10px;
	}
	.grid-2-3 {
		display: grid;
		grid-template-columns: 2fr 3fr;
		gap: 12px;
	}
	.right-column {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	/* ── ACTIVITY FEED ────────────────────── */
	.activity-item {
		display: flex;
		align-items: flex-start;
		gap: 10px;
		padding: 8px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
	}
	.activity-item:last-child {
		border-bottom: none;
	}
	.act-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		flex-shrink: 0;
		margin-top: 4px;
	}
	.act-dot-green {
		background: var(--green);
		box-shadow: 0 0 5px var(--green);
	}
	.act-dot-blue {
		background: var(--primary);
		box-shadow: 0 0 5px var(--primary);
	}
	.act-dot-red {
		background: var(--red);
		box-shadow: 0 0 5px var(--red);
	}
	.act-dot-gold {
		background: var(--gold);
		box-shadow: 0 0 5px var(--gold);
	}
	.act-dot-purple {
		background: var(--purple);
		box-shadow: 0 0 5px var(--purple);
	}
	.act-text {
		font-size: 11px;
		line-height: 1.5;
		flex: 1;
	}
	.act-text :global(b) {
		font-weight: 600;
	}
	.act-time {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		white-space: nowrap;
		padding-top: 3px;
	}

	/* ── REVENUE CHART ───────────────────── */
	.rev-chart {
		display: flex;
		align-items: flex-end;
		gap: 5px;
		height: 80px;
		padding: 0 4px;
	}
	.rev-bar-wrap {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 3px;
	}
	.rev-bar {
		width: 100%;
		border-radius: 2px 2px 0 0;
		transition: all 0.4s;
		min-height: 4px;
		cursor: pointer;
	}
	.rev-bar:hover {
		filter: brightness(1.3);
	}
	.rev-bar-lbl {
		font-family: var(--font-mono);
		font-size: 6px;
		color: var(--text-dim);
		letter-spacing: 0.05em;
		white-space: nowrap;
	}

	/* ── SERVER HEALTH / METRIC ROW ──────── */
	.metric-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 7px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
	}
	.metric-row:last-child {
		border-bottom: none;
	}
	.metric-key {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.08em;
	}
	.metric-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.metric-label {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
	}
	.metric-ping {
		font-family: var(--font-mono);
		font-size: 9px;
	}

	/* ── SEASON PROGRESS ─────────────────── */
	.stat-label {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
		margin-bottom: 4px;
	}
	.stat-value {
		font-family: var(--font-title);
		font-size: 18px;
		font-weight: 700;
	}
	.progress-label {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
		margin-bottom: 6px;
	}
</style>
