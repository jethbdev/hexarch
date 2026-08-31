<script lang="ts">
	import { page } from '$app/state';
	import { Divider } from '$lib/components/primitives';

	interface NavItem {
		icon: string;
		label: string;
		href: string;
		count?: string | number;
		countAlert?: boolean;
		countPurple?: boolean;
		countAnimated?: boolean;
	}

	interface NavSection {
		section: string;
		items: NavItem[];
	}

	let liveMatchCount = $state(342);

	$effect(() => {
		const interval = setInterval(() => {
			const delta = Math.floor(Math.random() * 5) - 2;
			liveMatchCount = Math.max(300, liveMatchCount + delta);
		}, 4000);
		return () => clearInterval(interval);
	});

	const NAV_ITEMS: NavSection[] = [
		{
			section: 'CORE',
			items: [
				{ icon: '▦', label: 'Dashboard', href: '/admin' },
				{ icon: '👥', label: 'Users', href: '/admin/users', count: '14.2k' },
				{ icon: '⚔', label: 'Matches', href: '/admin/matches', countAnimated: true }
			]
		},
		{
			section: 'SHOP',
			items: [
				{ icon: '🎨', label: 'Skin Bundles', href: '/admin/skins', count: '28' },
				{ icon: '🛒', label: 'Shop Listing', href: '/admin/listing' }
			]
		},
		{
			section: 'OPS',
			items: [
				{ icon: '🏆', label: 'Seasons', href: '/admin/seasons' },
				{ icon: '⚠', label: 'Reports', href: '/admin/reports', count: '7', countAlert: true },
				{ icon: '📊', label: 'Analytics', href: '/admin/analytics' },
				{ icon: '🤖', label: 'AI Players', href: '/admin/aiplayers', count: '4', countPurple: true }
			]
		}
	];

	function getCount(item: NavItem): string | number {
		if (item.countAnimated) return liveMatchCount;
		return item.count ?? '';
	}

	function normalizeAdminPath(urlPath: string) {
		if (urlPath.length > 1 && urlPath.endsWith('/')) return urlPath.slice(0, -1);
		return urlPath;
	}

	/** Explicit `page.url` read so runes subscribe to navigations (`url` may be swapped as a batch). */
	const pathname = $derived.by(() => normalizeAdminPath(page.url.pathname));

	/** True if this pathname should highlight `href`; `/admin` only matches dashboard itself. */
	function navMatches(p: string, href: string) {
		const h = normalizeAdminPath(href);
		if (p === h) return true;
		if (h === '/admin') return false;
		return p.startsWith(`${h}/`);
	}

	/** Longest matching href wins (only one sidebar row active). */
	const activeHref = $derived.by(() => {
		const p = pathname;
		let best: string | null = null;
		for (const group of NAV_ITEMS) {
			for (const item of group.items) {
				if (!navMatches(p, item.href)) continue;
				if (!best || item.href.length > best.length) best = item.href;
			}
		}
		return best;
	});
</script>

<nav class="sidebar">
	{#key pathname}
		{#each NAV_ITEMS as group (group.section)}
			<Divider label={group.section} />
			{#each group.items as item (item.href)}
				<a
					class="sb-item"
					class:is-current={item.href === activeHref}
					data-sveltekit-preload-data="tap"
					href={item.href}
					aria-current={item.href === activeHref ? 'page' : undefined}
				>
					<span class="sb-icon">{item.icon}</span>
					<span class="sb-label">{item.label}</span>
					{#if item.count !== undefined || item.countAnimated}
						<span
							class="sb-count"
							class:sb-alert={item.countAlert}
							class:sb-purple={item.countPurple}
						>
							{getCount(item)}
						</span>
					{/if}
				</a>
			{/each}
		{/each}
	{/key}
	<div class="sb-footer">
		<div class="sb-ver">HNT ADMIN v2.4.1 · BUILD 20250510</div>
	</div>
</nav>

<style>
	.sidebar {
		position: fixed;
		top: 48px;
		left: 0;
		bottom: 0;
		width: 210px;
		z-index: 100;
		background: rgba(14, 18, 26, 0.98);
		border-right: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		padding-top: 0;
		overflow-y: auto;
	}

	.sidebar::after {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		width: 1px;
		background: linear-gradient(
			180deg,
			transparent,
			rgba(245, 197, 24, 0.4) 30%,
			rgba(56, 189, 248, 0.2) 70%,
			transparent
		);
		pointer-events: none;
	}

	.sb-item {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 14px;
		cursor: pointer;
		transition: all 0.12s ease;
		border-left: 3px solid transparent;
		position: relative;
		background: none;
		border-top: none;
		border-right: none;
		border-bottom: none;
		width: 100%;
		text-align: left;
		text-decoration: none;
		color: inherit;
	}

	.sb-item:hover {
		background: rgba(255, 255, 255, 0.04);
		border-left-color: rgba(245, 197, 24, 0.4);
	}

	.sb-item.is-current {
		background: rgba(245, 197, 24, 0.12);
		border-left-color: var(--rivals-gold);
	}

	.sb-item.is-current::before {
		content: '';
		position: absolute;
		right: 0;
		top: 0;
		bottom: 0;
		width: 2px;
		background: var(--rivals-gold);
	}

	.sb-icon {
		font-size: 14px;
		width: 20px;
		text-align: center;
		opacity: 0.8;
		flex-shrink: 0;
	}

	.sb-item.is-current .sb-icon {
		opacity: 1;
		color: var(--rivals-gold);
	}

	.sb-label {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 800;
		font-style: italic;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #94a3b8;
		flex: 1;
		transform: skewX(-4deg);
	}

	.sb-item.is-current .sb-label {
		color: #ffffff;
		font-weight: 900;
	}

	.sb-count {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		background: rgba(56, 189, 248, 0.15);
		border: 1px solid rgba(56, 189, 248, 0.3);
		padding: 1px 6px;
		color: #38bdf8;
		transform: skewX(-6deg);
	}

	.sb-item.is-current .sb-count {
		background: var(--rivals-gold);
		color: #000000;
		border-color: #ffffff;
	}

	.sb-count.sb-alert {
		background: rgba(239, 68, 68, 0.2);
		border-color: rgba(239, 68, 68, 0.4);
		color: #ef4444;
	}

	.sb-count.sb-purple {
		background: rgba(168, 85, 247, 0.2);
		border-color: rgba(168, 85, 247, 0.4);
		color: #c084fc;
	}

	.sb-footer {
		margin-top: auto;
		padding: 12px 14px;
		border-top: 1px solid #28364a;
	}

	.sb-ver {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}
</style>
