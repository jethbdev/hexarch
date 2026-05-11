<script lang="ts">
	interface Props {
		variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'gold';
		size?: 'sm' | 'md';
		disabled?: boolean;
		loading?: boolean;
		type?: 'button' | 'submit' | 'reset';
		form?: string;
		onclick?: () => void;
		children?: import('svelte').Snippet;
	}
	let {
		variant = 'primary',
		size = 'md',
		disabled = false,
		loading = false,
		type = 'button',
		form,
		onclick,
		children
	}: Props = $props();
</script>

<button
	{type}
	{form}
	class="btn btn-{variant} btn-{size}"
	class:loading
	disabled={disabled || loading}
	{onclick}
>
	{#if loading}
		<span class="btn-spinner"></span>
	{/if}
	{@render children?.()}
</button>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		font-family: var(--font-title);
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		border-radius: 3px;
		cursor: pointer;
		transition: all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		position: relative;
		white-space: nowrap;
	}

	.btn-sm {
		font-size: 11px;
		padding: 5px 12px;
	}
	.btn-md {
		font-size: 13px;
		padding: 9px 18px;
	}

	.btn-primary {
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.18), rgba(59, 130, 246, 0.06));
		border: 1px solid var(--primary);
		color: var(--text);
		box-shadow:
			0 4px 6px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(59, 130, 246, 0.25),
			inset 0 1px 0 rgba(255, 255, 255, 0.05);
	}
	.btn-primary:hover:not(:disabled) {
		transform: translateY(-1px);
		box-shadow:
			0 6px 14px rgba(0, 0, 0, 0.5),
			0 0 22px rgba(59, 130, 246, 0.3),
			0 0 0 2px var(--primary),
			inset 0 1px 0 rgba(255, 255, 255, 0.08);
	}

	.btn-secondary {
		background: rgba(10, 30, 48, 0.6);
		border: 1px solid var(--border-primary);
		color: var(--text-muted);
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
	}
	.btn-secondary:hover:not(:disabled) {
		border-color: var(--primary);
		color: var(--text);
	}

	.btn-ghost {
		background: transparent;
		border: 1px solid var(--border-dim);
		color: var(--text-dim);
	}
	.btn-ghost:hover:not(:disabled) {
		border-color: var(--border-primary);
		color: var(--text-muted);
		background: rgba(59, 130, 246, 0.04);
	}

	.btn-danger {
		background: linear-gradient(135deg, rgba(255, 51, 85, 0.14), rgba(255, 51, 85, 0.04));
		border: 1px solid var(--red);
		color: var(--text);
		box-shadow:
			0 4px 6px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(255, 51, 85, 0.2);
	}
	.btn-danger:hover:not(:disabled) {
		transform: translateY(-1px);
		box-shadow:
			0 6px 14px rgba(0, 0, 0, 0.5),
			0 0 22px rgba(255, 51, 85, 0.3),
			0 0 0 2px var(--red);
	}

	.btn-success {
		background: rgba(34, 238, 136, 0.1);
		border: 1px solid rgba(34, 238, 136, 0.3);
		color: var(--green);
		box-shadow:
			0 4px 6px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(34, 238, 136, 0.2);
	}
	.btn-success:hover:not(:disabled) {
		background: rgba(34, 238, 136, 0.18);
		border-color: rgba(34, 238, 136, 0.5);
		box-shadow:
			0 6px 14px rgba(0, 0, 0, 0.5),
			0 0 22px rgba(34, 238, 136, 0.25),
			0 0 0 2px rgba(34, 238, 136, 0.4);
	}

	.btn-gold {
		background: rgba(255, 204, 68, 0.08);
		border: 1px solid rgba(255, 204, 68, 0.25);
		color: var(--gold);
		box-shadow:
			0 4px 6px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(255, 204, 68, 0.15);
	}
	.btn-gold:hover:not(:disabled) {
		background: rgba(255, 204, 68, 0.14);
		border-color: rgba(255, 204, 68, 0.45);
		box-shadow:
			0 6px 14px rgba(0, 0, 0, 0.5),
			0 0 22px rgba(255, 204, 68, 0.2),
			0 0 0 2px rgba(255, 204, 68, 0.35);
	}

	.btn:disabled {
		opacity: 0.38;
		cursor: not-allowed;
		transform: none !important;
	}

	.btn-spinner {
		width: 12px;
		height: 12px;
		border: 2px solid rgba(255, 255, 255, 0.2);
		border-top-color: currentColor;
		border-radius: 50%;
		animation: spin 0.7s linear infinite;
		flex-shrink: 0;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
