<script lang="ts">
	import '$lib/animations/providers/benin_bronze/beninBronze.css';

	interface Props {
		size?: number;
		/** viewBox height / width */
		aspect?: number;
		markup: string;
	}

	let { size = 32, aspect = 1, markup }: Props = $props();
	let h = $derived(Math.max(1, Math.round(size * aspect)));

	let host: HTMLDivElement | undefined = $state();

	/** Avoid `{@html}` — it often hydrates differently than SSR HTML vs the browser. */
	$effect(() => {
		if (!host) return;
		host.innerHTML = markup;
	});
</script>

<div
	bind:this={host}
	class="unit-skin benin-host"
	style:width="{size}px"
	style:height="{h}px"
></div>

<style>
	.benin-host :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}
</style>
