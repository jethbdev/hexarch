<script lang="ts">
	interface Props {
		icon?: 'play' | 'armory' | 'protocols' | 'shop' | 'leaderboard' | string;
		label: string;
		active?: boolean;
		badge?: number;
		onclick?: () => void;
	}

	let { icon, label, active = false, badge = 0, onclick }: Props = $props();
</script>

<button class="rivals-tab-btn" class:active {onclick}>
	<span class="tab-content">
		{#if icon === 'play'}
			<svg class="tab-svg" viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
				<polygon points="6 4 20 12 6 20 6 4" />
			</svg>
		{:else if icon === 'armory'}
			<svg class="tab-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
			</svg>
		{:else if icon === 'protocols'}
			<svg class="tab-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
				<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" fill-opacity="0.15" />
			</svg>
		{:else if icon === 'shop'}
			<svg class="tab-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
				<circle cx="9" cy="21" r="1" />
				<circle cx="20" cy="21" r="1" />
				<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
			</svg>
		{:else if icon === 'leaderboard'}
			<svg class="tab-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
				<path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
				<path d="M4 22h16" />
				<path d="M10 14.66V17c0 .55-.45 1-1 1H7c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h10c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-2c-.55 0-1-.45-1-1v-2.34" />
				<path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
			</svg>
		{:else if icon === 'profile'}
			<svg class="tab-svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
				<circle cx="12" cy="7" r="4" />
			</svg>
		{:else if icon}
			<span class="tab-icon">{icon}</span>
		{/if}
		<span class="tab-label">{label}</span>
	</span>

	{#if active}
		<div class="active-indicator"></div>
	{/if}

	{#if badge > 0}
		<span class="badge-pip">{badge}</span>
	{/if}
</button>

<style>
	.rivals-tab-btn {
		position: relative;
		padding: 6px 14px;
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #94a3b8;
		background: transparent;
		border: none;
		cursor: pointer;
		transform: skewX(-12deg);
		transition: all 0.15s ease;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.rivals-tab-btn:hover {
		color: #ffffff;
		background: rgba(255, 255, 255, 0.05);
	}

	.rivals-tab-btn.active {
		color: var(--rivals-gold);
		filter: drop-shadow(0 0 8px rgba(245, 197, 24, 0.4));
	}

	.tab-content {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		transform: skewX(12deg);
	}

	.tab-svg {
		display: inline-block;
		flex-shrink: 0;
		transition: transform 0.15s ease, filter 0.15s ease;
	}

	.rivals-tab-btn:hover .tab-svg {
		color: #ffffff;
	}

	.rivals-tab-btn.active .tab-svg {
		color: var(--rivals-gold);
		filter: drop-shadow(0 0 6px rgba(245, 197, 24, 0.6));
	}

	.tab-icon {
		font-size: 12px;
		opacity: 0.8;
	}

	.active-indicator {
		position: absolute;
		bottom: 0;
		left: 4px;
		right: 4px;
		height: 2.5px;
		background: var(--rivals-gold);
		box-shadow: 0 0 10px var(--rivals-gold);
	}

	.badge-pip {
		position: absolute;
		top: -4px;
		right: -2px;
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
		transform: skewX(12deg);
		box-shadow: 0 0 8px rgba(239, 68, 68, 0.8);
	}
</style>

