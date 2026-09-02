<script lang="ts">
	import GameLayout from '$lib/components/layout/GameLayout.svelte';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { initializeMatch } from '$lib/engine/core/GameEngine';

	// Initialize BEFORE child components render (top-level, not onMount)
	// so that child getState() calls capture the fresh reference.
	initializeMatch({ type: 'sea', debug: true });

	const state = getState();
	state.debug.enabled = true;
	state.debug.timerPaused = true;
</script>


<svelte:head>
	<title>HEXARCH // TACTICAL DEV STUDIO</title>
</svelte:head>

<GameLayout />

