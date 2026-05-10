<script lang="ts">
  import GameLayout from '$lib/components/layout/GameLayout.svelte';
  import DebugSidebar from '$lib/components/debug/DebugSidebar.svelte';
  import { getState } from '$lib/engine/state/gameState.svelte';
  import { initializeMatch } from '$lib/engine/core/GameEngine';

  // Initialize BEFORE child components render (top-level, not onMount)
  // so that child getState() calls capture the fresh reference.
  initializeMatch({ type: 'sea', debug: true });

  const state = getState();
  state.debug.enabled = true;
</script>

<svelte:head>
  <title>Hex Naval Tactics — Debug</title>
</svelte:head>

<div class="debug-layout">
  <div class="debug-game">
    <GameLayout />
  </div>
  <div class="debug-rail">
    <DebugSidebar />
  </div>
</div>

<style>
  .debug-layout {
    display: flex;
    height: 100vh;
    overflow: hidden;
  }
  .debug-game { flex: 1; min-width: 0; }
  .debug-rail {
    width: 220px;
    flex-shrink: 0;
    overflow-y: auto;
    background: #020912;
    border-left: 1px solid rgba(59,130,246,0.12);
  }
</style>
