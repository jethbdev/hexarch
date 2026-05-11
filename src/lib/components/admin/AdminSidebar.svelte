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
		background: linear-gradient(180deg, rgba(5, 14, 28, 0.98), rgba(3, 10, 20, 0.98));
		border-right: 1px solid var(--border-dim);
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
			rgba(59, 130, 246, 0.3) 30%,
			rgba(59, 130, 246, 0.15) 70%,
			transparent
		);
		pointer-events: none;
	}

	.sb-item {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 7px 14px;
		cursor: pointer;
		transition: all 0.12s;
		border-left: 2px solid transparent;
		position: relative;
		background: none;
		border-top: none;
		border-right: none;
		border-bottom: none;
		width: 100%;
		text-align: left;
		text-decoration: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
	}

	.sb-item:hover {
		background: rgba(59, 130, 246, 0.04);
		border-left-color: rgba(59, 130, 246, 0.2);
	}

	.sb-item.is-current {
		background: rgba(59, 130, 246, 0.08);
		border-left-color: var(--primary);
	}

	.sb-item.is-current::before {
		content: '';
		position: absolute;
		right: 0;
		top: 0;
		bottom: 0;
		width: 1px;
		background: rgba(59, 130, 246, 0.3);
	}

	.sb-icon {
		font-size: 14px;
		width: 20px;
		text-align: center;
		opacity: 0.7;
		flex-shrink: 0;
	}

	.sb-item.is-current .sb-icon {
		opacity: 1;
	}

	.sb-label {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
		flex: 1;
	}

	.sb-item.is-current .sb-label {
		color: var(--primary);
	}

	.sb-count {
		font-family: var(--font-mono);
		font-size: 8px;
		background: rgba(59, 130, 246, 0.12);
		border: 1px solid rgba(59, 130, 246, 0.2);
		border-radius: 10px;
		padding: 1px 6px;
		color: var(--text-muted);
	}

	.sb-item.is-current .sb-count {
		background: rgba(59, 130, 246, 0.2);
		color: var(--primary);
	}

	.sb-count.sb-alert {
		background: rgba(255, 51, 85, 0.15);
		border-color: rgba(255, 51, 85, 0.3);
		color: var(--red);
	}

	.sb-count.sb-purple {
		background: rgba(168, 85, 247, 0.12);
		border-color: rgba(168, 85, 247, 0.25);
		color: var(--purple);
	}

	.sb-footer {
		margin-top: auto;
		padding: 10px 14px;
		border-top: 1px solid var(--border-dim);
	}

	.sb-ver {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
	}
</style>
