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
	const initial = $derived(playerName.charAt(0).toUpperCase());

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

<nav class="tnav">
	<div class="player-block">
		<div class="av">{initial}</div>
		<div class="pinfo">
			<div class="pname">{playerName}</div>
			<div class="prank">{playerRank}</div>
			<div class="xpt">
				<div class="xpf" style="width:{xpPct}%"></div>
			</div>
			<div class="xpl">LVL {playerLevel} · {xpCurrent}/{xpMax} XP</div>
		</div>
	</div>

	<div class="nav-credits">
		<span class="nav-credits-icon">◆</span>
		{formatInt(credits)}
	</div>

	<div class="nspc"></div>

	{#each navItems as item, i (item.path)}
		{#if i > 0}
			<div class="ndiv"></div>
		{/if}
		<NavButton
			icon={item.icon}
			label={item.label}
			active={activePath === item.path || (item.path !== '/' && activePath.startsWith(item.path))}
			badge={item.badge}
			onclick={() => goto(item.path)}
		/>
	{/each}

	<div class="ndiv"></div>

	<button class="nbtn nbtn-signout" onclick={onSignOut}>
		<span class="ni">⏻</span>
		Sign Out
	</button>
</nav>

<style>
	.tnav {
		display: flex;
		align-items: center;
		padding: 0 14px;
		height: 52px;
		gap: 5px;
		background: linear-gradient(180deg, rgba(2, 8, 18, 0.97), rgba(5, 14, 28, 0.92));
		border-bottom: 1px solid var(--border-dim);
		flex-shrink: 0;
		position: relative;
		z-index: 100;
	}

	.tnav::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent 0%,
			rgba(59, 130, 246, 0.5) 40%,
			rgba(59, 130, 246, 0.3) 60%,
			transparent
		);
		pointer-events: none;
	}

	.player-block {
		display: flex;
		align-items: center;
		gap: 9px;
		padding-right: 14px;
		border-right: 1px solid var(--border-dim);
		flex-shrink: 0;
	}

	.av {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(59, 130, 246, 0.04));
		border: 1.5px solid rgba(59, 130, 246, 0.45);
		display: grid;
		place-items: center;
		font-family: var(--font-title);
		font-size: 15px;
		font-weight: 700;
		color: var(--primary);
		box-shadow:
			0 0 10px rgba(59, 130, 246, 0.18),
			inset 0 0 6px rgba(59, 130, 246, 0.04);
		flex-shrink: 0;
	}

	.pinfo {
		display: flex;
		flex-direction: column;
	}

	.pname {
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.1em;
		line-height: 1;
	}

	.prank {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		letter-spacing: 0.07em;
		margin-top: 2px;
	}

	.xpt {
		height: 3px;
		background: rgba(59, 130, 246, 0.1);
		border-radius: 2px;
		width: 88px;
		overflow: hidden;
		margin-top: 3px;
	}

	.xpf {
		height: 100%;
		background: linear-gradient(90deg, var(--primary-dim), var(--primary-light));
		border-radius: 2px;
		transition: width 0.3s ease;
	}

	.xpl {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 1px;
	}

	.nav-credits {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 3px 10px;
		border: 1px solid rgba(255, 204, 68, 0.18);
		border-radius: 2px;
		background: rgba(255, 204, 68, 0.04);
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--gold);
		margin-left: 6px;
		letter-spacing: 0.06em;
	}

	.nav-credits-icon {
		opacity: 0.6;
		font-size: 10px;
	}

	.nspc {
		flex: 1;
	}

	.ndiv {
		width: 1px;
		height: 26px;
		background: var(--border-dim);
		margin: 0 3px;
		flex-shrink: 0;
	}

	.nbtn-signout {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 0 10px;
		height: 30px;
		border: 1px solid transparent;
		border-radius: 3px;
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--text-dim);
		transition: all 0.14s;
		text-transform: uppercase;
		position: relative;
		cursor: pointer;
		background: none;
	}

	.nbtn-signout:hover {
		border-color: rgba(255, 51, 85, 0.3);
		color: var(--red);
		background: rgba(255, 51, 85, 0.06);
	}

	.nbtn-signout .ni {
		font-size: 11px;
		opacity: 0.6;
	}
</style>
