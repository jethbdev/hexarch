<script lang="ts">
  import { dispatch } from '$lib/engine/core/CommandDispatcher';
  import { getState } from '$lib/engine/state/gameState.svelte';
  import { MATCH_UNIT_TYPES } from '$lib/engine/state/constants';
  import type { UnitType } from '$lib/engine/state/types';

  const gameState = getState();

  let selectedType: UnitType = $state('destroyer');
  let playerId: number = $state(0);

  function spawnUnit() {
    const hex = gameState.ui.selectedHex;
    if (!hex) return;
    dispatch({ type: 'DEPLOY_UNIT', unitType: selectedType, hex, playerId });
  }

  const availableTypes = $derived(MATCH_UNIT_TYPES[gameState.map.type] ?? []);
</script>

<div class="debug-section">
  <div class="debug-section-label">SPAWN UNIT</div>
  <div class="spawn-controls">
    <select class="spawn-select" bind:value={selectedType}>
      {#each availableTypes as ut}
        <option value={ut}>{ut.toUpperCase().replace('_', ' ')}</option>
      {/each}
    </select>
    <div class="debug-btn-grid">
      <button class="debug-btn" class:active={playerId === 0} onclick={() => { playerId = 0; }}>P1</button>
      <button class="debug-btn" class:active={playerId === 1} onclick={() => { playerId = 1; }}>P2</button>
      <button class="debug-btn accent" onclick={spawnUnit} disabled={!gameState.ui.selectedHex}>SPAWN</button>
    </div>
  </div>
</div>

<style>
  .spawn-controls {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .spawn-select {
    font-family: var(--font-mono);
    font-size: 9px;
    padding: 3px 6px;
    background: rgba(59,130,246,0.04);
    border: 1px solid rgba(59,130,246,0.15);
    color: var(--text-muted);
    border-radius: 2px;
  }
  .spawn-select option {
    background: #020912;
    color: var(--text-muted);
  }
</style>
