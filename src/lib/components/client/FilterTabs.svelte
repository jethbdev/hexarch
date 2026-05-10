<script lang="ts">
	interface Props {
		tabs: Array<{ key: string; label: string }>;
		active: string;
		onchange: (key: string) => void;
	}

	let { tabs, active, onchange }: Props = $props();
</script>

<div class="ftabs">
	{#each tabs as tab (tab.key)}
		<button
			class="ftab"
			class:on={active === tab.key}
			onclick={() => onchange(tab.key)}
		>
			{tab.label}
		</button>
	{/each}
</div>

<style>
	.ftabs {
		display: flex;
		gap: 5px;
	}

	.ftab {
		padding: 4px 13px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-dim);
		transition: all 0.13s;
		background: transparent;
		cursor: pointer;
	}

	.ftab:hover {
		border-color: rgba(59, 130, 246, 0.3);
		color: var(--text-muted);
	}

	.ftab.on {
		border-color: var(--primary);
		background: rgba(59, 130, 246, 0.1);
		color: var(--primary);
	}
</style>
