<script lang="ts">
	import { goto } from '$app/navigation';
	import { formatInt } from '$lib/format';
	import NavButton from './NavButton.svelte';

	interface Props {
		playerName: string;
		playerLevel: number;
		playerRank: string;
		xpCurrent: number;
		xpMax: number;
		credits: number;
		inboxUnread: number;
		activePath: string;
		onSignOut: () => void;
	}

	let {
		playerName,
		playerLevel,
		playerRank,
		xpCurrent,
		xpMax,
		credits,
		inboxUnread,
		activePath,
		onSignOut
	}: Props = $props();

	const xpPct = $derived(Math.max(0, Math.min(100, (xpCurrent / xpMax) * 100)));

	const navItems = $derived([
		{ icon: '⚓', label: 'Fleet', path: '/client/fleet', badge: 0 },
		{ icon: '◆', label: 'Protocols', path: '/client/protocols', badge: 0 },
		{ icon: '◈', label: 'Customize', path: '/client/customize', badge: 0 },
		{ icon: '⬡', label: 'Shop', path: '/client/shop', badge: 0 },
		{ icon: '▲', label: 'Leaderboard', path: '/client/leaderboard', badge: 0 },
		{ icon: '✉', label: 'Inbox', path: '/client/inbox', badge: inboxUnread },
		{ icon: '⚙', label: 'Settings', path: '/client/settings', badge: 0 }
	]);
</script>

<nav class="topbar">
	<div class="brand">
		<span class="shield">
			<svg viewBox="0 0 34 34" fill="none" stroke="var(--cyan)" stroke-width="1.5">
				<path d="M17 2 30 7v9c0 8-5.5 13.5-13 16C9.5 29.5 4 24 4 16V7l13-5z" />
				<path d="M11 17l4 4 8-8" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
		</span>
		COMMAND PROTOCOL
	</div>

	<div class="player-block">
		<div class="pinfo">
			<div class="pname">{playerName}</div>
			<div class="prank">{playerRank} · LVL {playerLevel}</div>
		</div>
		<div class="xpt">
			<div class="xpf" style="width: {xpPct}%;"></div>
		</div>
	</div>

	<div class="curr-wrap">
		<span class="curr"><i>◆</i> {formatInt(credits)} CR</span>
		<span class="curr amber"><i>★</i> {formatInt(xpCurrent)} XP</span>
	</div>

	<div class="nspc"></div>

	<div class="nav-links">
		{#each navItems as item (item.path)}
			<NavButton
				icon={item.icon}
				label={item.label}
				active={activePath === item.path || (item.path !== '/' && activePath.startsWith(item.path))}
				badge={item.badge}
				onclick={() => goto(item.path)}
			/>
		{/each}
	</div>

	<div class="ndiv"></div>

	<button class="icon-btn" onclick={onSignOut}>LOG OUT</button>
</nav>

<style>
	.topbar {
		height: 56px;
		flex: none;
		display: flex;
		align-items: center;
		padding: 0 18px;
		gap: 14px;
		background: linear-gradient(180deg, var(--panel), #0a0d0f);
		border-bottom: 1px solid var(--line);
		position: relative;
		z-index: 100;
		box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.6);
	}
	.topbar::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(62, 230, 255, 0.4), transparent);
		pointer-events: none;
	}

	.brand {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 2px;
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--ink);
		flex-shrink: 0;
	}
	.brand .shield {
		width: 24px;
		height: 24px;
		filter: drop-shadow(0 0 6px rgba(62, 230, 255, 0.5));
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.brand .shield svg {
		width: 100%;
		height: 100%;
	}

	.player-block {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding-left: 12px;
		border-left: 1px solid var(--line);
	}
	.pname {
		font-family: var(--f-display);
		font-size: 14px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
	}
	.prank {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}
	.xpt {
		width: 80px;
		height: 3px;
		background: rgba(255, 255, 255, 0.08);
		position: relative;
		overflow: hidden;
	}
	.xpf {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), #8ff2ff);
		box-shadow: 0 0 4px rgba(62, 230, 255, 0.5);
	}

	.curr-wrap {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-left: 6px;
	}
	.curr {
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--ink);
		display: flex;
		align-items: center;
		gap: 5px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		padding: 4px 10px;
		clip-path: polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px);
	}
	.curr i {
		font-style: normal;
		color: var(--cyan);
		text-shadow: 0 0 6px rgba(62, 230, 255, 0.6);
	}
	.curr.amber i {
		color: var(--amber);
		text-shadow: 0 0 6px rgba(255, 176, 32, 0.6);
	}

	.nspc {
		flex: 1;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 4px;
	}

	.ndiv {
		width: 1px;
		height: 22px;
		background: var(--line);
		margin: 0 4px;
	}

	.icon-btn {
		background: transparent;
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
		font-family: var(--f-mono);
		font-size: 9.5px;
		letter-spacing: 1.5px;
		padding: 6px 12px;
		cursor: pointer;
		transition: 0.15s;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}
	.icon-btn:hover {
		color: var(--ink);
		border-color: var(--red);
		box-shadow: 0 0 12px rgba(255, 70, 85, 0.3);
	}
</style>

