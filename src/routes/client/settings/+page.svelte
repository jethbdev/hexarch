<script lang="ts">
	import { SETTINGS_NAV, SETTINGS_CONTENT } from '$lib/data/player';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';
	import { signOut } from '$lib/auth-client';


	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const user = $derived(data?.user);

	// Flatten nav items into a single list for easy lookup
	const allNavItems = SETTINGS_NAV.flatMap((s) => s.items);
	let activeSection = $state(allNavItems[0].lbl);

	// Initialize state from SETTINGS_CONTENT
	const initToggle: Record<string, boolean> = {};
	const initSelect: Record<string, string> = {};
	const initRange: Record<string, number> = {};
	for (const section of Object.values(SETTINGS_CONTENT)) {
		for (const row of section.rows) {
			const k = row.key;
			if (!k) continue;
			if (row.type === 'toggle') {
				initToggle[k] = row.on ?? false;
			} else if (row.type === 'select') {
				initSelect[k] = String(row.val ?? '');
			} else if (row.type === 'range') {
				initRange[k] = Number(row.val ?? 0);
			}
		}
	}

	let toggleState = $state<Record<string, boolean>>(initToggle);
	let selectState = $state<Record<string, string>>(initSelect);
	let rangeState = $state<Record<string, number>>(initRange);

	const sectionData = $derived(SETTINGS_CONTENT[activeSection] ?? null);
</script>

<div class="page">
	<PageHeader title="SYSTEM CONFIGURATION" sub="HARDWARE, NETWORK & IDENTITY SETTINGS" />
	<div class="settings-layout">
		<nav class="snav">
			{#each SETTINGS_NAV as group (group.sec)}
				<div class="snav-sec">{group.sec}</div>
				{#each group.items as item (item.lbl)}
					<button
						class="snav-it"
						class:on={activeSection === item.lbl}
						onclick={() => (activeSection = item.lbl)}
					>
						<span class="snav-ico">{item.ico}</span>
						{item.lbl}
					</button>
				{/each}
			{/each}

			<div class="snav-logout-wrap">
				<button class="snav-logout-btn" onclick={() => signOut()}>
					<span class="snav-ico">⏻</span>
					<span>LOG OUT</span>
				</button>
			</div>
		</nav>
		<div class="scontent">
			{#if sectionData}
				<div class="blk-title">{sectionData.title}</div>

				{#if activeSection === 'Profile'}
					<!-- Profile hero card -->
					<div class="profile-hero panel clip-sm accent-cyan">
						<div class="ph-avatar">
							<RankIcon rank={profile?.rankTier?.name ?? 'Ensign'} size="lg" />
						</div>
						<div class="ph-info">
							<div class="ph-name">{profile?.callsign ?? 'Commander'}</div>
							<div class="ph-rank">
								<RankIcon rank={profile?.rankTier?.name ?? 'Ensign'} size="xs" />
								<span>{profile?.rankTier?.name?.toUpperCase() ?? 'ENSIGN'} // TIER 1</span>
							</div>

							<div class="ph-stats">
								<div class="ph-stat">
									<div class="ph-stat-val hi-cyan">#{profile?.rr ?? 0}</div>
									<div class="ph-stat-key">GLOBAL RANK</div>
								</div>
								<div class="ph-stat">
									<div class="ph-stat-val hi-amber">{profile?.rr ?? 0} RR</div>
									<div class="ph-stat-key">RATING</div>
								</div>
								<div class="ph-stat">
									<div class="ph-stat-val hi-green">{profile?.wins ?? 0}</div>
									<div class="ph-stat-key">VICTORIES</div>
								</div>
								<div class="ph-stat">
									<div class="ph-stat-val hi-purple">LVL {profile?.level ?? 1}</div>
									<div class="ph-stat-key">CLEARANCE</div>
								</div>
							</div>
						</div>
					</div>

					<div class="blk-title" style="margin-top: 24px;">COMMAND IDENTITY & CLEARANCE</div>
					<div class="s-row">
						<div class="s-label">CALLSIGN</div>
						<span class="s-readonly">{profile?.callsign ?? 'Commander'}</span>
					</div>
					<div class="s-row">
						<div class="s-label">SEC-NET ID</div>
						<span class="s-readonly">{user?.email ?? 'commander@fleet.hex'}</span>
					</div>
					<div class="s-row">
						<div class="s-label">THEATRE NODE</div>
						<span class="s-readonly">{profile?.region ?? 'APAC-01 (PACIFIC STRAIT)'}</span>
					</div>

					<div class="blk-title" style="margin-top: 24px;">SECURITY & SESSION MANAGEMENT</div>
					<div class="session-card panel clip-sm accent-red">
						<div class="sc-info">
							<div class="sc-title">TERMINATE ACTIVE SESSION</div>
							<div class="sc-desc">Disconnect neural link clearance, purge tactical cache, and return to the authorization gate.</div>
						</div>
						<button class="ghost-btn logout-action-btn" onclick={() => signOut()}>
							<span>⏻ LOG OUT</span>
						</button>
					</div>
				{:else}

					{#each sectionData.rows as row (row.key ?? row.label)}
						{#if row.type === 'toggle'}
							{@const k = row.key}
							<div class="s-row">
								<div>
									<div class="s-label">{row.label}</div>
									{#if row.desc}
										<div class="s-desc">{row.desc}</div>
									{/if}
								</div>
								<button
									class="tog-sw"
									class:on={toggleState[k] ?? row.on ?? false}
									aria-label="Toggle {row.label}"
									onclick={() => {
										toggleState[k] = !(toggleState[k] ?? row.on ?? false);
									}}
								>
									<span class="sr-only">Toggle {row.label}</span>
									<span class="tog-knob"></span>
								</button>
							</div>
						{:else if row.type === 'select'}
							{@const k = row.key}
							<div class="s-row">
								<div class="s-label">{row.label}</div>
								<select
									class="sel-inp"
									value={selectState[k] ?? row.val}
									onchange={(e) => {
										selectState[k] = e.currentTarget.value;
									}}
								>
									{#each row.opts ?? [] as opt (opt)}
										<option value={opt}>{opt}</option>
									{/each}
								</select>
							</div>
						{:else if row.type === 'range'}
							{@const k = row.key}
							<div class="s-row">
								<div class="s-label">{row.label}</div>
								<div class="range-wrap">
									<input
										type="range"
										class="rng-inp"
										min={row.min ?? 0}
										max={row.max ?? 100}
										value={rangeState[k] ?? row.val}
										oninput={(e) => {
											rangeState[k] = Number(e.currentTarget.value);
										}}
									/>
									<span class="range-val">{rangeState[k] ?? row.val}%</span>
								</div>
							</div>
						{:else if row.type === 'keybind'}
							<div class="kb-row">
								<span class="kb-label">{row.label}</span>
								<span class="kb-key">{row.keybind}</span>
							</div>
						{/if}
					{/each}
				{/if}
			{/if}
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

	.settings-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
	}

	.snav {
		width: 220px;
		background: var(--panel);
		border-right: 1px solid var(--line);
		padding: 14px 10px;
		display: flex;
		flex-direction: column;
		gap: 3px;
		flex-shrink: 0;
		overflow-y: auto;
	}

	.snav-sec {
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 1.5px;
		color: var(--ink-faint);
		text-transform: uppercase;
		padding: 10px 10px 4px;
	}

	.snav-it {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border: 1px solid transparent;
		background: transparent;
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink-dim);
		cursor: pointer;
		text-align: left;
		transition: all 0.14s;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.snav-it:hover {
		background: var(--panel-2);
		color: var(--ink);
	}

	.snav-it.on {
		background: rgba(62, 230, 255, 0.1);
		border-color: var(--cyan);
		color: var(--cyan);
		box-shadow: 0 0 10px rgba(62, 230, 255, 0.2);
	}

	.snav-ico {
		font-size: 13px;
	}

	.scontent {
		flex: 1;
		padding: 24px 36px;
		overflow-y: auto;
		max-width: 800px;
	}

	.blk-title {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		margin-bottom: 20px;
		color: var(--ink);
	}

	.s-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 14px 0;
		border-bottom: 1px solid var(--line);
	}

	.s-row:last-child {
		border-bottom: none;
	}

	.s-label {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
	}

	.s-desc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		margin-top: 2px;
	}

	.s-readonly {
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--cyan);
		font-weight: 600;
	}

	.tog-sw {
		width: 40px;
		height: 20px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		position: relative;
		cursor: pointer;
		transition: all 0.15s;
		padding: 0;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.tog-sw.on {
		background: rgba(62, 230, 255, 0.25);
		border-color: var(--cyan);
	}

	.tog-knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 14px;
		height: 14px;
		background: var(--ink-dim);
		transition: transform 0.15s;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.tog-sw.on .tog-knob {
		transform: translateX(20px);
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	.sel-inp {
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		padding: 6px 14px;
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--ink);
		cursor: pointer;
		outline: none;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.range-wrap {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.rng-inp {
		appearance: none;
		background: var(--panel-2);
		height: 6px;
		width: 160px;
		cursor: pointer;
		border: 1px solid var(--line);
	}

	.rng-inp::-webkit-slider-thumb {
		appearance: none;
		width: 14px;
		height: 14px;
		background: var(--cyan);
		cursor: pointer;
		box-shadow: 0 0 8px var(--cyan);
	}

	.range-val {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--cyan);
		width: 36px;
		text-align: right;
		font-weight: 700;
	}

	.kb-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 0;
		border-bottom: 1px solid var(--line);
	}

	.kb-row:last-child {
		border-bottom: none;
	}

	.kb-label {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		color: var(--ink);
	}

	.kb-key {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		padding: 4px 12px;
		border: 1px solid var(--cyan);
		background: rgba(62, 230, 255, 0.1);
		color: var(--cyan);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		box-shadow: 0 0 8px rgba(62, 230, 255, 0.2);
	}

	.profile-hero {
		display: flex;
		align-items: center;
		gap: 20px;
		padding: 18px 22px;
		background: var(--panel);
		border: 1px solid var(--line);
		margin-bottom: 20px;
	}

	.ph-avatar {
		width: 64px;
		height: 64px;
		background: var(--panel-2);
		border: 1px solid var(--cyan);
		display: grid;
		place-items: center;
		font-size: 28px;
		color: var(--cyan);
		font-family: var(--f-display);
		flex-shrink: 0;
		box-shadow: 0 0 18px rgba(62, 230, 255, 0.3);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.ph-info {
		display: flex;
		flex-direction: column;
		gap: 3px;
		flex: 1;
	}

	.ph-name {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--ink);
		line-height: 1;
	}

	.ph-rank {
		font-family: var(--f-mono);
		font-size: 9.5px;
		color: var(--purple);
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.ph-stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 12px;
		margin-top: 10px;
		padding-top: 10px;
		border-top: 1px solid var(--line);
	}

	.ph-stat {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ph-stat-val {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
	}

	.ph-stat-key {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.hi-cyan { color: var(--cyan); }
	.hi-amber { color: var(--amber); }
	.hi-green { color: var(--green); }
	.hi-purple { color: var(--purple); }

	/* ── Sidebar Logout ── */
	.snav-logout-wrap {
		margin-top: auto;
		padding-top: 14px;
		border-top: 1px solid var(--line);
	}

	.snav-logout-btn {
		width: 100%;
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border: 1px solid rgba(255, 70, 85, 0.3);
		background: rgba(255, 70, 85, 0.06);
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.8px;
		color: #ff6e7b;
		cursor: pointer;
		text-align: left;
		transition: all 0.14s;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.snav-logout-btn:hover {
		background: rgba(255, 70, 85, 0.18);
		border-color: var(--red);
		color: #fff;
		box-shadow: 0 0 12px rgba(255, 70, 85, 0.4);
	}

	/* ── Security & Session Card ── */
	.session-card {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 16px 20px;
		background: var(--panel);
		border: 1px solid rgba(255, 70, 85, 0.25);
		border-left: 3px solid var(--red);
		margin-top: 10px;
	}

	.sc-info {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.sc-title {
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		color: var(--red);
		letter-spacing: 0.8px;
		text-transform: uppercase;
	}

	.sc-desc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		line-height: 1.35;
	}

	.logout-action-btn {
		padding: 8px 18px;
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1px;
		background: rgba(255, 70, 85, 0.12);
		border: 1px solid var(--red);
		color: var(--red);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		box-shadow: 0 0 10px rgba(255, 70, 85, 0.2);
		cursor: pointer;
		white-space: nowrap;
		transition: all 0.15s ease;
	}

	.logout-action-btn:hover {
		background: var(--red);
		color: #04080c;
		box-shadow: 0 0 16px var(--red);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border-width: 0;
	}
</style>


