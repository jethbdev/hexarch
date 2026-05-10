<script lang="ts">
	interface Props {
		color?: 'default' | 'red' | 'gold' | 'green' | 'orange';
		children?: import('svelte').Snippet;
	}
	let { color = 'default', children }: Props = $props();
</script>

<span class="chip chip-{color}">{@render children?.()}</span>

<style>
	.chip {
		display: inline-flex;
		align-items: center;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		padding: 2px 5px;
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.08);
		border: 1px solid var(--border-dim);
		color: var(--text-muted);
		white-space: nowrap;
	}
	.chip-red {
		background: rgba(255, 51, 85, 0.08);
		border-color: rgba(255, 51, 85, 0.2);
		color: var(--red);
	}
	.chip-gold {
		background: rgba(255, 204, 68, 0.08);
		border-color: rgba(255, 204, 68, 0.2);
		color: var(--gold);
	}
	.chip-green {
		background: rgba(34, 238, 136, 0.08);
		border-color: rgba(34, 238, 136, 0.2);
		color: var(--green);
	}
	.chip-orange {
		background: rgba(249, 115, 22, 0.08);
		border-color: rgba(249, 115, 22, 0.2);
		color: #f97316;
	}
</style>
