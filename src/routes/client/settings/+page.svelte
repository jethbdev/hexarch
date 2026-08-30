<script lang="ts">
	import { goto } from '$app/navigation';
	import { SETTINGS_NAV, SETTINGS_CONTENT } from '$lib/data/player';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import { signOut } from '$lib/auth-client';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const user = $derived(data?.user);

	// Flatten nav items into a single list for easy lookup
	const allNavItems = SETTINGS_NAV.flatMap((s) => s.items);
	let activeSection = $state(allNavItems[0].lbl);

	// Flagship showcase units list
	const flagshipHulls = [
		{ id: 'dreadnought', name: 'DREADNOUGHT', role: 'HEAVY SIEGE BATTLECRUISER', hp: 350, atk: 90 },
		{ id: 'battleship', name: 'BATTLESHIP', role: 'CAPITAL BOMBARDMENT VESSEL', hp: 280, atk: 75 },
		{ id: 'carrier', name: 'CARRIER', role: 'FLEET LOGISTICS & DRONE LAUNCHER', hp: 240, atk: 45 },
		{ id: 'submarine', name: 'SUBMARINE', role: 'COVERT STEALTH INTERCEPTOR', hp: 160, atk: 65 },
		{ id: 'tank', name: 'MAIN BATTLE TANK', role: 'HEAVY FRONTLINE ASSAULT', hp: 200, atk: 60 }
	];

	let flagshipIdx = $state(0);
	const activeFlagship = $derived(flagshipHulls[flagshipIdx]);
	const FlagshipComponent = $derived(UNIT_SKIN_MAP[activeFlagship.id]);

	function cycleFlagship() {
		flagshipIdx = (flagshipIdx + 1) % flagshipHulls.length;
	}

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

	const totalMatches = $derived((profile?.wins ?? 0) + (profile?.losses ?? 0));
	const winRatePct = $derived(
		totalMatches > 0 ? Math.round(((profile?.wins ?? 0) / totalMatches) * 100) : 0
	);
</script>

<div class="page">
	<PageHeader
		title="COMMANDER CAREER"
		sub="DOSSIER TELEMETRY & SYSTEM CONFIGURATION"
	/>

	<div class="settings-layout">
		<!-- Sidebar Navigation -->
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

		<!-- Main Stage Content -->
		<div class="scontent" class:is-career-profile={activeSection === 'Profile'}>
			{#if activeSection === 'Profile'}
				<!-- ═══════════════════════════════════════════════════════
				     MARVEL RIVALS SPLIT-STAGE CAREER HUD
				     ═══════════════════════════════════════════════════════ -->
				<div class="mr-career-stage">
					<!-- Left Stage: Telemetry & Dossier Cards -->
					<div class="mr-telemetry-col">
						<!-- Top Player Identity Banner -->
						<div class="mr-player-banner panel clip-sm">
							<div class="mpb-avatar-box">
								<RankIcon rank={profile?.rankTier?.name ?? 'Ensign'} size="lg" />
								<div class="mpb-lvl-tag">Lv. {profile?.level ?? 1}</div>
							</div>

							<div class="mpb-meta">
								<div class="mpb-name-row">
									<h2 class="mpb-callsign">{profile?.callsign ?? 'Commander'}</h2>
									<button class="mpb-edit-btn" title="Edit Callsign">✎</button>
									<span class="mpb-uid">UID: {user?.id?.slice(0, 10) ?? '100004135'}</span>
								</div>

								<div class="mpb-xp-row">
									<div class="mpb-xp-bar">
										<div
											class="mpb-xp-fill"
											style="width: {Math.min(100, Math.max(0, ((profile?.xp ?? 250) / 1000) * 100))}%;"
										></div>
									</div>
									<span class="mpb-xp-text">{profile?.xp ?? 250} / 1000</span>
								</div>
							</div>

							<div class="mpb-filters">
								<div class="mpb-filter-pill">
									<span>ALL SEASONS</span>
									<span class="marr">▾</span>
								</div>
								<div class="mpb-filter-pill">
									<span>ALL MODES</span>
									<span class="marr">▾</span>
								</div>
							</div>
						</div>

						<!-- Core Content Grid: Season Tower + Basic Stats 6-Grid -->
						<div class="mr-stats-cluster">
							<!-- Left Season Tower -->
							<div class="mr-season-tower panel clip-sm">
								<div class="mst-header">
									<span class="mst-tag">ALL SEASONS</span>
								</div>
								<div class="mst-body">
									<div class="mst-emblem">
										<RankIcon rank={profile?.rankTier?.name ?? 'Ensign'} size="xl" />
									</div>
									<div class="mst-title">{profile?.rankTier?.name?.toUpperCase() ?? 'ENSIGN'}</div>
									<div class="mst-rr-badge">{profile?.rr ?? 0} RR</div>
									<div class="mst-sub">SEASON 04 · IRON DEPTHS</div>
								</div>
							</div>

							<!-- Right Stats Container -->
							<div class="mr-stats-main">
								<!-- Basic Stats Section -->
								<div class="mr-section-card panel clip-sm">
									<div class="msc-header">
										<span class="msc-title">BASIC STATS</span>
									</div>
									<div class="mr-basic-grid">
										<!-- Stat 1: Time Played -->
										<div class="mr-stat-slot">
											<div class="mr-stat-glyph-dark">⏱</div>
											<div class="mr-stat-vals">
												<span class="st-num">{(profile?.wins ?? 0) * 18 + 45}</span>
												<span class="st-lbl">MINS PLAYED</span>
											</div>
										</div>

										<!-- Stat 2: Matches Played -->
										<div class="mr-stat-slot">
											<div class="mr-stat-glyph-dark">🛡</div>
											<div class="mr-stat-vals">
												<span class="st-num">{totalMatches}</span>
												<span class="st-lbl">MATCHES PLAYED</span>
											</div>
										</div>

										<!-- Stat 3: Wins -->
										<div class="mr-stat-slot">
											<div class="mr-stat-glyph-dark">🏆</div>
											<div class="mr-stat-vals">
												<span class="st-num hi-cyan">{profile?.wins ?? 0}</span>
												<span class="st-lbl">VICTORIES</span>
											</div>
										</div>

										<!-- Stat 4: Vessels Destroyed -->
										<div class="mr-stat-slot">
											<div class="mr-stat-glyph-dark">⚔</div>
											<div class="mr-stat-vals">
												<span class="st-num hi-red">{(profile?.wins ?? 0) * 4 + 8}</span>
												<span class="st-lbl">KOS / DESTROYED</span>
											</div>
										</div>

										<!-- Stat 5: Tactical Assists -->
										<div class="mr-stat-slot">
											<div class="mr-stat-glyph-dark">⚡</div>
											<div class="mr-stat-vals">
												<span class="st-num hi-green">{(profile?.wins ?? 0) * 2 + 5}</span>
												<span class="st-lbl">ASSISTS / BUFFS</span>
											</div>
										</div>

										<!-- Stat 6: Win Rate -->
										<div class="mr-stat-slot">
											<div class="mr-stat-glyph-dark">🔥</div>
											<div class="mr-stat-vals">
												<span class="st-num hi-amber">{winRatePct}%</span>
												<span class="st-lbl">WIN RATE</span>
											</div>
										</div>
									</div>
								</div>

								<!-- Bottom Sub-Row: Badges & Honor -->
								<div class="mr-bottom-subrow">
									<!-- Achievement Badges -->
									<div class="mr-subcard panel clip-sm flex-2">
										<div class="msc-header">
											<span class="msc-title">ACHIEVEMENT BADGES</span>
										</div>
										<div class="mr-badges-tray">
											<div class="badge-slot active">
												<span class="b-ico">◈</span>
												<span class="b-name">FIRST BLOOD</span>
											</div>
											<div class="badge-slot active">
												<span class="b-ico">★</span>
												<span class="b-name">FLEET ACE</span>
											</div>
											<div class="badge-slot locked">
												<span class="b-ico">+</span>
												<span class="b-name">LOCKED</span>
											</div>
										</div>
									</div>

									<!-- Honor / Reliability -->
									<div class="mr-subcard panel clip-sm flex-1">
										<div class="msc-header">
											<span class="msc-title">HONOR CLEARANCE</span>
										</div>
										<div class="mr-honor-box">
											<div class="honor-crest">⬡</div>
											<div class="honor-name">RELIABLE</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<!-- Right Stage: Full-Scale 3D / Procedural Flagship Vessel Showcase -->
					<div class="mr-showcase-stage">
						<!-- Angled Energy Shard Backdrop -->
						<div class="showcase-mesh-bg"></div>
						<div class="showcase-grid-lines"></div>

						<!-- Top Swap Vessel Action Button -->
						<button class="swap-vessel-btn" onclick={cycleFlagship} title="Swap Flagship Hull">
							<span>⇄ SWAP FLAGSHIP</span>
						</button>

						<!-- Vessel Graphic Showcase Pedestal -->
						<div class="vessel-stage-center">
							<div class="pedestal-halo"></div>
							<div class="pedestal-platform">
								<div class="plat-ring-1"></div>
								<div class="plat-ring-2"></div>
							</div>

							<div class="vessel-model-wrap">
								{#if FlagshipComponent}
									<FlagshipComponent size={220} />
								{/if}
							</div>
						</div>

						<!-- Floating Vessel Telemetry Footer Pill -->
						<div class="vessel-telemetry-card panel clip-sm">
							<div class="vtc-name">{activeFlagship.name}</div>
							<div class="vtc-role">{activeFlagship.role}</div>
							<div class="vtc-stats">
								<span>HP <strong>{activeFlagship.hp}</strong></span>
								<span>·</span>
								<span>ATK <strong>{activeFlagship.atk}</strong></span>
								<span>·</span>
								<span class="hi-green">ARMOR ACTIVE</span>
							</div>
						</div>
					</div>
				</div>

				<!-- Bottom Tactical HUD Footer -->
				<div class="mr-hud-footer">
					<div class="mhf-left">
						<span class="chat-icon">💬</span>
						<span class="chat-prompt">Press Enter To Chat</span>
					</div>
					<div class="mhf-right">
						<button class="mr-btn-esc" onclick={() => goto('/client')}>
							<span>‹ RETURN // ESC</span>
						</button>
					</div>
				</div>

			{:else if sectionData}
				<!-- Other System Settings (Keybinds, Audio, Video, etc.) -->
				<div class="blk-title">{sectionData.title}</div>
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
		border-color: var(--line);
	}

	.snav-it.on {
		background: linear-gradient(90deg, rgba(62, 230, 255, 0.14), transparent);
		border-left: 3px solid var(--cyan);
		color: var(--cyan);
		font-weight: 700;
	}

	.snav-ico {
		font-size: 12px;
		width: 16px;
		text-align: center;
	}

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
		padding: 9px 12px;
		background: rgba(255, 70, 85, 0.08);
		border: 1px solid rgba(255, 70, 85, 0.3);
		color: var(--red);
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1px;
		cursor: pointer;
		transition: all 0.15s ease;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.snav-logout-btn:hover {
		background: rgba(255, 70, 85, 0.2);
		border-color: var(--red);
		box-shadow: 0 0 14px rgba(255, 70, 85, 0.35);
	}

	.scontent {
		flex: 1;
		overflow-y: auto;
		padding: 24px;
		position: relative;
	}

	.scontent.is-career-profile {
		padding: 16px 20px 8px 20px;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	/* ═══════════════════════════════════════════════════════
	   MARVEL RIVALS SPLIT-STAGE CAREER HUD STYLING
	   ═══════════════════════════════════════════════════════ */
	.mr-career-stage {
		flex: 1;
		display: grid;
		grid-template-columns: 1.15fr 0.85fr;
		gap: 18px;
		min-height: 0;
	}

	.mr-telemetry-col {
		display: flex;
		flex-direction: column;
		gap: 12px;
		overflow-y: auto;
		padding-right: 4px;
	}

	/* Player Identity Banner */
	.mr-player-banner {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 10px 16px;
		background: linear-gradient(90deg, rgba(255, 255, 255, 0.05), rgba(20, 28, 38, 0.95));
		border: 1px solid var(--line);
	}

	.mpb-avatar-box {
		width: 52px;
		height: 52px;
		display: grid;
		place-items: center;
		background: linear-gradient(135deg, rgba(255, 176, 32, 0.25), rgba(20, 28, 38, 0.8));
		border: 1px solid var(--amber);
		position: relative;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		box-shadow: 0 0 16px rgba(255, 176, 32, 0.25);
	}

	.mpb-lvl-tag {
		position: absolute;
		bottom: -4px;
		left: 50%;
		transform: translateX(-50%);
		background: #000000;
		border: 1px solid var(--amber);
		color: var(--amber);
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		padding: 1px 4px;
		border-radius: 2px;
		white-space: nowrap;
	}

	.mpb-meta {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.mpb-name-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.mpb-callsign {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 1.5px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
	}

	.mpb-edit-btn {
		background: rgba(255, 255, 255, 0.08);
		border: 1px solid var(--line);
		color: var(--ink-dim);
		width: 20px;
		height: 20px;
		display: grid;
		place-items: center;
		font-size: 11px;
		cursor: pointer;
		border-radius: 2px;
		transition: all 0.15s ease;
	}

	.mpb-edit-btn:hover {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.mpb-uid {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		letter-spacing: 0.5px;
		margin-left: auto;
	}

	.mpb-xp-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.mpb-xp-bar {
		flex: 1;
		height: 5px;
		background: rgba(255, 255, 255, 0.08);
		border-radius: 2px;
		overflow: hidden;
	}

	.mpb-xp-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), #8ff2ff);
		box-shadow: 0 0 8px var(--cyan);
	}

	.mpb-xp-text {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		font-weight: 700;
	}

	.mpb-filters {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.mpb-filter-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 5px 10px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
		cursor: pointer;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.mpb-filter-pill:hover {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.marr { font-size: 8px; color: var(--ink-dim); }

	/* Stats Cluster */
	.mr-stats-cluster {
		display: grid;
		grid-template-columns: 140px 1fr;
		gap: 12px;
	}

	/* Season Tower */
	.mr-season-tower {
		background: linear-gradient(180deg, rgba(168, 85, 247, 0.18) 0%, rgba(20, 28, 38, 0.95) 100%);
		border: 1px solid rgba(168, 85, 247, 0.35);
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 12px 10px;
		text-align: center;
		position: relative;
	}

	.mst-header {
		width: 100%;
		border-bottom: 1px solid rgba(168, 85, 247, 0.25);
		padding-bottom: 6px;
		margin-bottom: 12px;
	}

	.mst-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--purple);
		letter-spacing: 1px;
	}

	.mst-emblem {
		margin: 8px 0;
		filter: drop-shadow(0 0 16px rgba(168, 85, 247, 0.4));
	}

	.mst-title {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
		margin-top: 4px;
	}

	.mst-rr-badge {
		font-family: var(--f-mono);
		font-size: 11px;
		font-weight: 700;
		color: var(--amber);
		margin-top: 4px;
	}

	.mst-sub {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		margin-top: auto;
		padding-top: 8px;
	}

	/* Stats Main & 6-Grid */
	.mr-stats-main {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.mr-section-card, .mr-subcard {
		padding: 12px 16px;
		background: var(--panel);
		border: 1px solid var(--line);
	}

	.msc-header {
		border-bottom: 1px solid var(--line);
		padding-bottom: 6px;
		margin-bottom: 10px;
	}

	.msc-title {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1.5px;
		text-transform: uppercase;
	}

	.mr-basic-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 12px;
	}

	.mr-stat-slot {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.mr-stat-vals {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.st-num {
		font-family: var(--f-display);
		font-size: 22px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
	}

	.st-lbl {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.8px;
	}

	/* Bottom Sub-Row */
	.mr-bottom-subrow {
		display: flex;
		gap: 10px;
	}

	.flex-2 { flex: 2; }
	.flex-1 { flex: 1; }

	.mr-badges-tray {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.badge-slot {
		flex: 1;
		height: 48px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.badge-slot.active {
		border-color: var(--cyan);
		box-shadow: 0 0 10px rgba(62, 230, 255, 0.15);
	}

	.b-ico { font-size: 14px; color: var(--cyan); }
	.b-name { font-family: var(--f-mono); font-size: 7px; color: var(--ink-dim); font-weight: 700; }
	.badge-slot.locked .b-ico { color: var(--ink-faint); }
	.badge-slot.locked .b-name { color: var(--ink-faint); }

	.mr-honor-box {
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		background: var(--panel-2);
		border: 1px solid rgba(62, 255, 163, 0.3);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.honor-crest { font-size: 20px; color: var(--green); filter: drop-shadow(0 0 8px var(--green)); }
	.honor-name { font-family: var(--f-mono); font-size: 9px; font-weight: 700; color: var(--green); letter-spacing: 1px; }

	/* ════ RIGHT STAGE SHOWCASE ════ */
	.mr-showcase-stage {
		background: radial-gradient(circle at center, rgba(62, 230, 255, 0.08), rgba(8, 12, 16, 0.95)), var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 20px;
	}

	.showcase-mesh-bg {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, rgba(62, 230, 255, 0.04) 0%, rgba(168, 85, 247, 0.06) 100%);
		pointer-events: none;
	}

	.showcase-grid-lines {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
		background-size: 24px 24px;
		pointer-events: none;
	}

	.swap-vessel-btn {
		position: absolute;
		top: 14px;
		right: 14px;
		z-index: 10;
		padding: 6px 12px;
		background: rgba(62, 230, 255, 0.1);
		border: 1px solid var(--cyan);
		color: var(--cyan);
		font-family: var(--f-head);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 1px;
		cursor: pointer;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		transition: all 0.15s ease;
	}

	.swap-vessel-btn:hover {
		background: var(--cyan);
		color: #000000;
		box-shadow: 0 0 14px var(--cyan);
	}

	.vessel-stage-center {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		margin-top: -10px;
	}

	.vessel-model-wrap {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 14px 28px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 24px rgba(62, 230, 255, 0.3));
		transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.mr-showcase-stage:hover .vessel-model-wrap {
		transform: scale(1.05) translateY(-4px);
	}

	.pedestal-platform {
		position: absolute;
		bottom: -15px;
		width: 180px;
		height: 30px;
		border-radius: 50%;
		background: radial-gradient(ellipse at center, rgba(62, 230, 255, 0.25), transparent 70%);
		transform: rotateX(65deg);
		pointer-events: none;
	}

	.plat-ring-1 {
		position: absolute;
		inset: 0;
		border: 1px dashed rgba(62, 230, 255, 0.4);
		border-radius: 50%;
	}

	.vessel-telemetry-card {
		position: absolute;
		bottom: 14px;
		width: calc(100% - 28px);
		padding: 8px 14px;
		background: rgba(14, 20, 28, 0.9);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
		z-index: 8;
	}

	.vtc-name {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1.5px;
		color: var(--ink);
	}

	.vtc-role {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--cyan);
		letter-spacing: 1px;
	}

	.vtc-stats {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		display: flex;
		gap: 6px;
		margin-top: 2px;
	}

	.vtc-stats strong { color: var(--ink); }

	/* HUD Footer Bar */
	.mr-hud-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 6px 0;
		margin-top: auto;
		border-top: 1px solid var(--line);
		flex-shrink: 0;
	}

	.mhf-left {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
	}

	.chat-icon { font-size: 12px; }

	/* General Settings Form Rows */
	.blk-title {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		margin-bottom: 12px;
		color: var(--ink);
	}

	.s-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		margin-bottom: 8px;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.s-label { font-family: var(--f-head); font-size: 12px; font-weight: 700; color: var(--ink); }
	.s-desc { font-family: var(--f-mono); font-size: 8px; color: var(--ink-dim); margin-top: 2px; }

	.tog-sw {
		width: 42px;
		height: 22px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		border-radius: 11px;
		position: relative;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.tog-sw.on { background: var(--cyan); border-color: var(--cyan); }
	.tog-knob {
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background: #ffffff;
		position: absolute;
		top: 2px;
		left: 3px;
		transition: transform 0.2s ease;
	}
	.tog-sw.on .tog-knob { transform: translateX(20px); background: #000000; }

	.sel-inp {
		background: var(--panel-2);
		border: 1px solid var(--line);
		color: var(--ink);
		padding: 6px 12px;
		font-family: var(--f-mono);
		font-size: 9px;
		border-radius: 2px;
	}

	.range-wrap { display: flex; align-items: center; gap: 10px; }
	.rng-inp { width: 140px; }
	.range-val { font-family: var(--f-mono); font-size: 9px; color: var(--cyan); font-weight: 700; width: 35px; text-align: right; }

	.kb-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		margin-bottom: 6px;
	}

	.kb-label { font-family: var(--f-mono); font-size: 9.5px; color: var(--ink); }
	.kb-key {
		padding: 3px 8px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: var(--cyan);
		border-radius: 2px;
	}
</style>
