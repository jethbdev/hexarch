<script lang="ts">
	import { goto } from '$app/navigation';
	import { formatInt } from '$lib/format';
	import NavButton from './NavButton.svelte';

	interface Props {
		playerName: string;
		playerUid?: string;
		playerLevel: number;
		playerRank: string;
		xpCurrent: number;
		xpMax: number;
		credits: number;
		inboxUnread: number;
		activePath: string;
		onSignOut?: () => void;
	}

	let {
		playerName,
		playerUid = '100004135',
		playerLevel,
		playerRank,
		xpCurrent,
		xpMax,
		credits,
		inboxUnread,
		activePath,
		onSignOut
	}: Props = $props();

	let copied = $state(false);

	function handleCopyUid(e: MouseEvent) {
		e.stopPropagation();
		navigator.clipboard.writeText(playerUid);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	}

	const xpPct = $derived(Math.max(0, Math.min(100, (xpCurrent / xpMax) * 100)));

	const navItems = $derived([
		{ label: 'PLAY', path: '/client', icon: 'play' },
		{ label: 'ARMORY', path: '/client/fleet', icon: 'armory' },
		{ label: 'COMMANDERS', path: '/client/commanders', icon: 'protocols' },
		{ label: 'SHOP', path: '/client/shop', icon: 'shop' },
		{ label: 'LEADERBOARD', path: '/client/leaderboard', icon: 'leaderboard' },
		{ label: 'PROFILE', path: '/client/profile', icon: 'profile' }
	]);
</script>

<header class="rivals-header-nav">
	<!-- Left Section: Player Profile & Identity Slate Card -->
	<div class="brand-section">
		<div class="header-profile-card">
			<!-- Yellow Player Avatar Box with Rivals N Emblem -->
			<button
				class="player-avatar-box"
				onclick={() => goto('/client/profile')}
				title="Operative Profile & Dossier"
			>
				<div class="avatar-highlight"></div>
				<!-- Rivals N Emblem -->
				<svg viewBox="0 0 100 100" class="avatar-emblem-svg" fill="none">
					<path
						d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
						fill="#ffffff"
					/>
					<path d="M48 20L58 10L68 20L48 20Z" fill="#ffffff" opacity="0.9" />
					<path d="M32 80L42 90L52 80L32 80Z" fill="#ffffff" opacity="0.9" />
				</svg>
			</button>

			<!-- Player Info Slate Card -->
			<div class="player-info-slate">
				<!-- Top row: Name, Edit icon & UID -->
				<div class="info-top-row">
					<div class="name-edit-wrap">
						<span
							class="player-name-text"
							onclick={() => goto('/client/profile')}
							role="button"
							tabindex="0"
							onkeydown={(e) => e.key === 'Enter' && goto('/client/profile')}
						>
							{playerName}
						</span>
						<button
							class="edit-btn"
							onclick={() => goto('/client/settings')}
							title="Edit Profile"
						>
							<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
							</svg>
						</button>
					</div>

					<!-- UID Copy Button -->
					<button class="uid-copy-btn" onclick={handleCopyUid} title="Click to copy UID">
						<span>UID:{playerUid}</span>
						{#if copied}
							<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
								<polyline points="20 6 9 17 4 12"></polyline>
							</svg>
						{:else}
							<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
								<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
							</svg>
						{/if}
					</button>
				</div>

				<!-- Bottom row: Level and XP bar -->
				<div class="info-bottom-row">
					<span class="level-text">Lv. {playerLevel}</span>

					<div class="xp-bar-wrap">
						<div class="xp-track">
							<div class="xp-fill" style="width: {xpPct}%;"></div>
						</div>
						<span class="xp-numbers">{xpCurrent} / {xpMax}</span>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Center Tabs: Angled Trapezoid Ribbon -->
	<div class="center-ribbon-container">
		<div class="trapezoid-ribbon">
			<!-- Angled Left Edge of Ribbon -->
			<div class="ribbon-edge-left"></div>
			<!-- Angled Right Edge of Ribbon -->
			<div class="ribbon-edge-right"></div>

			<div class="tabs-list">
				{#each navItems as item (item.path)}
					<NavButton
						label={item.label}
						icon={item.icon}
						active={item.path === '/client' ? activePath === '/client' : activePath.startsWith(item.path)}
						badge={item.badge}
						onclick={() => goto(item.path)}
					/>
				{/each}
			</div>
		</div>
	</div>

	<!-- Far Right: Actions & Currency Cluster -->
	<div class="right-actions-section">
		<!-- Currency Badge -->
		<button class="currency-badge" onclick={() => goto('/client/shop')} title="Commissary Depot">
			<div class="currency-inner">
				<span class="curr-icon">◆</span>
				<span class="curr-val">{formatInt(credits)}</span>
				<span class="curr-unit">CR</span>
			</div>
		</button>

		<!-- Comms Inbox Icon Button -->
		<button
			class="action-icon-btn"
			class:has-unread={inboxUnread > 0}
			onclick={() => goto('/client/inbox')}
			title="Comms & Dispatch"
		>
			<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
				<polyline points="22,6 12,13 2,6" />
			</svg>
			{#if inboxUnread > 0}
				<span class="action-badge-pip">{inboxUnread}</span>
			{/if}
		</button>

		<!-- Settings Icon Button -->
		<button
			class="action-icon-btn"
			onclick={() => goto('/client/settings')}
			title="System Configuration"
		>
			<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
				<circle cx="12" cy="12" r="3"></circle>
				<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
			</svg>
		</button>
	</div>
</header>

<style>
	.rivals-header-nav {
		position: relative;
		width: 100%;
		z-index: 100;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 6px 20px;
		background: rgba(9, 13, 20, 0.94);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid #1e2738;
		user-select: none;
		box-sizing: border-box;
		height: 64px;
	}

	.brand-section {
		display: flex;
		align-items: center;
	}

	/* Player Profile Slate Card on Header */
	.header-profile-card {
		display: flex;
		align-items: stretch;
		position: relative;
		user-select: none;
	}

	.player-avatar-box {
		position: relative;
		z-index: 10;
		width: 48px;
		height: 48px;
		background: linear-gradient(135deg, #facc15 0%, #eab308 50%, #ca8a04 100%);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		border: none;
		padding: 0;
		box-shadow: 0 2px 10px rgba(245, 197, 24, 0.35);
		transition: transform 0.15s ease;
		flex-shrink: 0;
	}

	.player-avatar-box:hover {
		transform: scale(1.04);
	}

	.avatar-highlight {
		position: absolute;
		inset: 2px;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, transparent 100%);
		pointer-events: none;
	}

	.avatar-emblem-svg {
		width: 32px;
		height: 32px;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4));
	}

	.player-info-slate {
		position: relative;
		background: rgba(20, 27, 40, 0.96);
		border-top: 1px solid #283548;
		border-bottom: 1px solid #283548;
		border-right: 1px solid #283548;
		padding: 5px 16px 5px 12px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-width: 250px;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
		clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 100%, 0 100%);
	}

	.info-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.name-edit-wrap {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.player-name-text {
		font-family: var(--f-hud);
		font-size: 19px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		text-transform: uppercase;
		line-height: 1;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
		cursor: pointer;
		transition: color 0.15s ease;
	}

	.player-name-text:hover {
		color: var(--rivals-gold);
	}

	.edit-btn {
		width: 18px;
		height: 18px;
		background: #1c2636;
		color: #94a3b8;
		border: 1px solid #2a384e;
		border-radius: 2px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		padding: 0;
		transition: all 0.15s ease;
	}

	.edit-btn:hover {
		background: #28374d;
		color: #ffffff;
		border-color: #38bdf8;
	}

	.uid-copy-btn {
		display: flex;
		align-items: center;
		gap: 4px;
		font-family: var(--f-mono);
		font-size: 10px;
		color: #94a3b8;
		background: rgba(14, 20, 30, 0.8);
		border: 1px solid #222d3e;
		padding: 1px 6px;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.uid-copy-btn:hover {
		color: #ffffff;
		border-color: #38bdf8;
	}

	.info-bottom-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.level-text {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		color: #cbd5e1;
		letter-spacing: 0.05em;
	}

	.xp-bar-wrap {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.xp-track {
		flex: 1;
		height: 6px;
		background: #0d131f;
		border: 1px solid #2b3547;
		overflow: hidden;
	}

	.xp-fill {
		height: 100%;
		background: linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%);
	}

	.xp-numbers {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #94a3b8;
		white-space: nowrap;
	}

	/* Center Ribbon */
	.center-ribbon-container {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.trapezoid-ribbon {
		position: relative;
		display: flex;
		align-items: center;
		background: rgba(17, 23, 34, 0.96);
		border-top: 1px solid #283548;
		border-bottom: 1px solid #283548;
		padding: 0 8px;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
	}

	.ribbon-edge-left {
		position: absolute;
		left: -14px;
		top: -1px;
		bottom: -1px;
		width: 14px;
		background: rgba(17, 23, 34, 0.96);
		border-left: 1px solid #283548;
		border-top: 1px solid #283548;
		border-bottom: 1px solid #283548;
		clip-path: polygon(100% 0, 100% 100%, 0 100%);
	}

	.ribbon-edge-right {
		position: absolute;
		right: -14px;
		top: -1px;
		bottom: -1px;
		width: 14px;
		background: rgba(17, 23, 34, 0.96);
		border-right: 1px solid #283548;
		border-top: 1px solid #283548;
		border-bottom: 1px solid #283548;
		clip-path: polygon(0 0, 100% 0, 0 100%);
	}

	.tabs-list {
		display: flex;
		align-items: center;
		gap: 2px;
	}

	/* Right Actions Cluster */
	.right-actions-section {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.currency-badge {
		display: flex;
		align-items: center;
		background: rgba(18, 22, 31, 0.9);
		border: 1px solid #28364a;
		padding: 4px 12px;
		transform: skewX(-12deg);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.currency-badge:hover {
		border-color: var(--rivals-gold);
		background: rgba(245, 197, 24, 0.1);
	}

	.currency-inner {
		display: flex;
		align-items: center;
		gap: 5px;
		transform: skewX(12deg);
	}

	.curr-icon {
		color: var(--rivals-gold);
		font-size: 13px;
		text-shadow: 0 0 6px rgba(245, 197, 24, 0.5);
	}

	.curr-val {
		font-family: var(--f-hud);
		font-weight: 800;
		font-size: 15px;
		color: #e2e8f0;
		letter-spacing: 0.05em;
	}

	.curr-unit {
		font-family: var(--f-hud);
		font-weight: 900;
		font-size: 10px;
		color: #64748b;
		letter-spacing: 0.05em;
	}

	.action-icon-btn {
		position: relative;
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		background: #121824;
		border: 1px solid #28364a;
		color: #94a3b8;
		cursor: pointer;
		transform: skewX(-8deg);
		transition: all 0.15s ease;
		padding: 0;
	}

	.action-icon-btn svg {
		transform: skewX(8deg);
	}

	.action-icon-btn:hover {
		border-color: #38bdf8;
		color: #38bdf8;
		background: #182232;
		box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);
	}

	.action-badge-pip {
		position: absolute;
		top: -4px;
		right: -4px;
		min-width: 14px;
		height: 14px;
		padding: 0 3px;
		background: #ef4444;
		border-radius: 999px;
		font-size: 8px;
		font-family: var(--f-mono);
		font-weight: 900;
		color: #ffffff;
		display: grid;
		place-items: center;
		transform: skewX(8deg);
		box-shadow: 0 0 8px rgba(239, 68, 68, 0.8);
	}
</style>


