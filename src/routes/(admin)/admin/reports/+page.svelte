<script lang="ts">
	import { enhance } from '$app/forms';
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import AdminModal from '$lib/components/admin/AdminModal.svelte';
	import { Button, Badge } from '$lib/components/primitives';
	import { formatDate } from '$lib/format';
	let { data }: { data: any } = $props();

	const pendingReports = $derived(
		(data?.pending ?? []).map((r: any) => ({
			id: r.id,
			type: r.reason ?? 'Other',
			target: r.reportedUser?.name ?? 'Unknown',
			targetId: r.reportedUserId,
			by: r.reportedBy?.name ?? 'Unknown',
			match: r.matchId ? r.match?.id?.slice(0, 8) : '—',
			priority: r.reason === 'CHEATING' ? 'HIGH' : r.reason === 'TOXICITY' ? 'MED' : 'LOW',
			date: formatDate(r.createdAt)
		}))
	);

	const resolvedReports = $derived(
		(data?.resolved ?? []).map((r: any) => ({
			id: r.id,
			type: r.reason ?? 'Other',
			target: r.reportedUser?.name ?? 'Unknown',
			targetId: r.reportedUserId,
			by: r.reportedBy?.name ?? 'Unknown',
			match: r.matchId ? r.match?.id?.slice(0, 8) : '—',
			priority: r.reason === 'CHEATING' ? 'HIGH' : r.reason === 'TOXICITY' ? 'MED' : 'LOW',
			date: formatDate(r.resolvedAt ?? r.createdAt)
		}))
	);

	type ReportTab = 'pending' | 'resolved';

	let activeTab = $state<ReportTab>('pending');
	let showBanModal = $state(false);
	let banTarget = $state('');
	let banTargetId = $state('');
	let banReason = $state('CHEATING');
	let banDuration = $state('24h');
	let banNote = $state('');

	function getTypeVariant(type: string): 'red' | 'gold' | 'dim' {
		if (type === 'Cheating' || type === 'Fraud' || type === 'Exploiting') return 'red';
		if (type === 'Toxicity') return 'gold';
		return 'dim';
	}

	function getPriorityVariant(priority: string): 'red' | 'gold' | 'dim' {
		if (priority === 'HIGH') return 'red';
		if (priority === 'MED') return 'gold';
		return 'dim';
	}

	const currentReports = $derived(() => {
		return activeTab === 'pending' ? pendingReports : resolvedReports;
	});

	function setTab(tab: ReportTab) {
		activeTab = tab;
	}

	function openBanModal(name: string, id: string) {
		banTarget = name;
		banTargetId = id;
		banReason = 'CHEATING';
		banDuration = '24h';
		banNote = '';
		showBanModal = true;
	}
</script>

<svelte:head>
	<title>Reports — HNT Admin</title>
</svelte:head>

<AdminPageHeader eyebrow="PLAYER SAFETY" title="Reports" sub="{pendingReports.length} pending">
	<div class="tabs">
		<button class="tab" class:tab-on={activeTab === 'pending'} onclick={() => setTab('pending')}
			>Pending</button
		>
		<button class="tab" class:tab-on={activeTab === 'resolved'} onclick={() => setTab('resolved')}
			>Resolved</button
		>
	</div>
</AdminPageHeader>

<!-- Reports Table -->
<AdminPanel>
	<table class="tbl">
		<thead>
			<tr>
				<th>Report ID</th>
				<th>Type</th>
				<th>Reported Player</th>
				<th>Reported By</th>
				<th>Match</th>
				<th>Priority</th>
				<th>Date</th>
				<th>Actions</th>
			</tr>
		</thead>
		<tbody>
			{#each currentReports() as report (report.id)}
				<tr>
					<td class="report-id">{report.id}</td>
					<td>
						<Badge variant={getTypeVariant(report.type)}>{report.type}</Badge>
					</td>
					<td>
						<span class="player-name">{report.target}</span>
					</td>
					<td class="dim-cell">{report.by}</td>
					<td class="dim-cell">{report.match}</td>
					<td>
						<Badge variant={getPriorityVariant(report.priority)}>{report.priority}</Badge>
					</td>
					<td class="dim-cell">{report.date}</td>
					<td>
						<div class="actions-cell">
							<form method="POST" action="?/resolve" use:enhance>
								<input type="hidden" name="reportId" value={report.id} />
								<input type="hidden" name="status" value="RESOLVED" />
								<Button variant="ghost" size="sm" type="submit">REVIEW</Button>
							</form>
							<Button
								variant="danger"
								size="sm"
								onclick={() => openBanModal(report.target, report.targetId)}>BAN</Button
							>
							<form method="POST" action="?/resolve" use:enhance>
								<input type="hidden" name="reportId" value={report.id} />
								<input type="hidden" name="status" value="DISMISSED" />
								<Button variant="ghost" size="sm" type="submit">✓</Button>
							</form>
						</div>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	{#if currentReports().length === 0}
		<div class="empty-state">NO REPORTS FOUND</div>
	{/if}
</AdminPanel>

<!-- Ban Player Modal -->
<AdminModal open={showBanModal} title="Ban Player" onclose={() => (showBanModal = false)}>
	<form id="ban-form" method="POST" action="?/ban" use:enhance>
		<input type="hidden" name="userId" value={banTargetId} />
		<div class="ban-warning">
			⚠ This action will immediately revoke <strong>{banTarget}</strong>'s access.
		</div>
		<div class="field">
			<label class="field-label">Reason</label>
			<select class="fselect" name="reason" bind:value={banReason}>
				<option value="CHEATING">Cheating / Hacking</option>
				<option value="TOXICITY">Toxicity</option>
				<option value="EXPLOITING">Exploiting</option>
				<option value="FRAUD">Fraud</option>
				<option value="OTHER">Other</option>
			</select>
		</div>
		<div class="field">
			<label class="field-label">Duration</label>
			<select class="fselect" name="duration" bind:value={banDuration}>
				<option value="24h">24 Hours</option>
				<option value="7d">7 Days</option>
				<option value="30d">30 Days</option>
				<option value="permanent">Permanent</option>
			</select>
		</div>
		<div class="field">
			<label class="field-label">Internal Note</label>
			<textarea class="finput" rows="3" placeholder="Evidence / context..." bind:value={banNote}
			></textarea>
		</div>
	</form>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showBanModal = false)}>CANCEL</Button>
		<Button variant="danger" size="sm" type="submit" form="ban-form">BAN PLAYER</Button>
	{/snippet}
</AdminModal>

<style>
	/* ── Tabs ──────────────────────────────── */
	.tabs {
		display: flex;
		gap: 4px;
	}
	.tab {
		padding: 5px 14px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-dim);
		transition: all 0.12s;
		background: transparent;
		cursor: pointer;
	}
	.tab:hover {
		border-color: rgba(59, 130, 246, 0.3);
		color: var(--text-muted);
	}
	.tab-on {
		border-color: var(--primary);
		background: rgba(59, 130, 246, 0.1);
		color: var(--primary);
	}

	/* ── Table ─────────────────────────────── */
	.tbl {
		width: 100%;
		border-collapse: collapse;
	}
	.tbl thead th {
		padding: 8px 12px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--text-dim);
		text-align: left;
		border-bottom: 1px solid var(--border-dim);
	}
	.tbl thead th:last-child {
		text-align: right;
	}
	.tbl tbody tr {
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
		transition: background 0.1s;
	}
	.tbl tbody tr:hover {
		background: rgba(59, 130, 246, 0.03);
	}
	.tbl tbody td {
		padding: 9px 12px;
		font-size: 12px;
	}
	.tbl tbody td:last-child {
		text-align: right;
	}

	/* ── Cell Styles ───────────────────────── */
	.report-id {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
	}
	.player-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.06em;
	}
	.dim-cell {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
	}
	.actions-cell {
		display: flex;
		gap: 4px;
		justify-content: flex-end;
	}

	/* ── Empty State ───────────────────────── */
	.empty-state {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
		text-align: center;
		padding: 32px 0;
	}

	/* ── Form Elements ─────────────────────── */
	.field {
		margin-bottom: 14px;
	}
	.field-label {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
		margin-bottom: 5px;
		display: block;
	}
	.finput {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		transition: border 0.13s;
		outline: none;
		resize: vertical;
	}
	.finput:focus {
		border-color: rgba(59, 130, 246, 0.4);
		background: rgba(59, 130, 246, 0.07);
	}
	.fselect {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		outline: none;
		cursor: pointer;
		appearance: none;
	}
	.fselect:focus {
		border-color: rgba(59, 130, 246, 0.4);
	}

	/* ── Ban Warning ────────────────────────── */
	.ban-warning {
		padding: 10px 12px;
		background: rgba(255, 51, 85, 0.06);
		border: 1px solid rgba(255, 51, 85, 0.2);
		border-radius: 3px;
		margin-bottom: 14px;
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--red);
		line-height: 1.6;
	}
	.ban-warning strong {
		color: var(--text);
	}
</style>
