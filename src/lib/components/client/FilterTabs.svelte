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
		gap: 6px;
	}

	.ftab {
		padding: 4px 14px;
		border: 1px solid var(--line-strong);
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 1px;
		text-transform: uppercase;
		color: var(--ink-dim);
		transition: all 0.15s;
		background: var(--panel-2);
		cursor: pointer;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.ftab:hover {
		border-color: var(--cyan);
		color: var(--ink);
	}

	.ftab.on {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.12);
		color: var(--cyan);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.2);
	}
</style>

