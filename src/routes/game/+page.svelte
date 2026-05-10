<script lang="ts">
  import GameLayout from '$lib/components/layout/GameLayout.svelte';
  import { getState } from '$lib/engine/state/gameState.svelte';
  import { initializeMatch } from '$lib/engine/core/GameEngine';

  const state = getState();

  // Initialize at top-level before child components render
  if (!state.units.length) {
    initializeMatch({ type: 'sea' });
  }
</script>

<svelte:head>
  <title>Hex Naval Tactics — Battle</title>
</svelte:head>

<GameLayout />
