<script lang="ts">
	import BeninSvgHost from './BeninSvgHost.svelte';
	import markup from './assets/recon_enemy.svg?raw';

	interface Props {
		size?: number;
	}
	let { size = 32 }: Props = $props();
	const aspect = 110 / 100;
</script>

<BeninSvgHost {size} {aspect} {markup} />
