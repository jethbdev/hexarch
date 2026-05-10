<script lang="ts">
	interface Props {
		variant?: 'blue' | 'red' | 'gold' | 'green' | 'dim' | 'purple' | 'cyan';
		children?: import('svelte').Snippet;
	}
	let { variant = 'blue', children }: Props = $props();
</script>

<span class="badge badge-{variant}">{@render children?.()}</span>

<style>
	.badge {
		display: inline-flex;
		align-items: center;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		padding: 2px 6px;
		border-radius: 2px;
		white-space: nowrap;
	}
	.badge-blue {
		background: var(--primary-glow);
		border: 1px solid var(--border-primary);
		color: var(--primary-light);
	}
	.badge-red {
		background: var(--red-glow);
		border: 1px solid var(--border-red);
		color: var(--red);
	}
	.badge-gold {
		background: var(--gold-glow);
		border: 1px solid rgba(255, 204, 68, 0.25);
		color: var(--gold);
	}
	.badge-green {
		background: rgba(34, 238, 136, 0.08);
		border: 1px solid rgba(34, 238, 136, 0.25);
		color: var(--green);
	}
	.badge-dim {
		background: transparent;
		border: 1px solid var(--border-dim);
		color: var(--text-dim);
	}
	.badge-purple {
		background: rgba(168, 85, 247, 0.08);
		border: 1px solid rgba(168, 85, 247, 0.22);
		color: var(--purple);
	}
	.badge-cyan {
		background: rgba(6, 182, 212, 0.08);
		border: 1px solid rgba(6, 182, 212, 0.22);
		color: var(--cyan);
	}
</style>
