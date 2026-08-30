<script lang="ts">
	interface Props {
		current: number;
		max: number;
	}
	let { current, max }: Props = $props();

	const pct = $derived(Math.max(0, Math.min(100, (current / max) * 100)));
	const color = $derived(
		pct > 50 ? 'var(--cyan)' : pct > 25 ? 'var(--amber)' : 'var(--red)'
	);
	const lightColor = $derived(
		pct > 50 ? '#8ff2ff' : pct > 25 ? '#ffd266' : '#ff7a85'
	);
</script>

<div class="hp-track">
	<div
		class="hp-fill"
		style:width="{pct}%"
		style:background="linear-gradient(90deg, {color}, {lightColor})"
		style:box-shadow="0 0 6px {color}"
	></div>
</div>

<style>
	.hp-track {
		position: relative;
		height: 4px;
		background: rgba(255, 255, 255, 0.07);
		margin-bottom: 6px;
		overflow: hidden;
	}
	.hp-track::after {
		content: '';
		position: absolute;
		inset: 0;
		background-image: repeating-linear-gradient(
			90deg,
			transparent 0 calc(10% - 1px),
			rgba(0, 0, 0, 0.6) calc(10% - 1px) 10%
		);
		pointer-events: none;
	}
	.hp-fill {
		height: 100%;
		transition: width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
	}
</style>

