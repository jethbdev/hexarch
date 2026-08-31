<script lang="ts">
	interface Props {
		tabs: Array<{ key: string; label: string }>;
		active: string;
		onchange: (key: string) => void;
	}

	let { tabs, active, onchange }: Props = $props();
</script>

<div class="rivals-ftabs">
	{#each tabs as tab (tab.key)}
		<button
			class="rivals-ftab"
			class:on={active === tab.key}
			onclick={() => onchange(tab.key)}
		>
			<span class="tab-label">{tab.label}</span>
		</button>
	{/each}
</div>

<style>
	.rivals-ftabs {
		display: flex;
		gap: 6px;
		user-select: none;
	}

	.rivals-ftab {
		padding: 5px 14px;
		border: 1px solid #28364a;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #94a3b8;
		transition: all 0.15s ease;
		background: #141c28;
		cursor: pointer;
		transform: skewX(-12deg);
	}

	.tab-label {
		display: inline-block;
		transform: skewX(12deg);
	}

	.rivals-ftab:hover {
		border-color: #38bdf8;
		color: #ffffff;
		background: #1a2536;
	}

	.rivals-ftab.on {
		border-color: var(--rivals-gold);
		background: rgba(245, 197, 24, 0.15);
		color: var(--rivals-gold);
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.25);
	}
</style>


