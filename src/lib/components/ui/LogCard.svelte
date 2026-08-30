<script lang="ts">
	interface Props {
		turn: string;
		text: string;
		hlPrimary?: string;
		hlRed?: string;
		hlGold?: string;
	}
	let { turn, text }: Props = $props();
</script>

<div class="log-item">
	<span class="log-t">{turn}</span>
	<span class="log-txt">{@html text}</span>
</div>

<style>
	.log-item {
		padding: 6px 0;
		border-bottom: 1px solid var(--line);
		font-family: var(--f-mono);
		font-size: 10px;
		display: flex;
		align-items: baseline;
	}
	.log-item:last-child {
		border-bottom: none;
	}
	.log-t {
		color: var(--ink-faint);
		font-size: 8.5px;
		margin-right: 8px;
		flex-shrink: 0;
	}
	.log-txt {
		color: var(--ink-dim);
		line-height: 1.4;
	}
	:global(.log-txt b) {
		color: var(--ink);
	}
	:global(.log-txt .hl-primary) {
		color: var(--cyan);
	}
	:global(.log-txt .hl-red) {
		color: var(--red);
	}
	:global(.log-txt .hl-gold),
	:global(.log-txt .hl-amber) {
		color: var(--amber);
	}
</style>

