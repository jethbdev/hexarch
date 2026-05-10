<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';
  const state = getState();
</script>

<div class="debug-section">
  <div class="debug-section-label">STATE</div>
  <div class="state-rows">
    <div class="state-row"><span class="k">ROUND</span><span class="v">{state.turn.round}</span></div>
    <div class="state-row"><span class="k">PHASE</span><span class="v">{state.turn.phase}</span></div>
    <div class="state-row"><span class="k">PLAYER</span><span class="v">P{state.turn.currentPlayer + 1}</span></div>
    <div class="state-row"><span class="k">AP</span><span class="v">{state.turn.ap}</span></div>
    <div class="state-row"><span class="k">UNITS</span><span class="v">{state.units.length}</span></div>
    <div class="state-row"><span class="k">MAP</span><span class="v">{state.map.type.toUpperCase()}</span></div>
    {#if state.ui.selectedUnit}
      <div class="state-row"><span class="k">SEL UNIT</span><span class="v">{state.ui.selectedUnit.slice(0,8)}</span></div>
    {/if}
    {#if state.ui.selectedHex}
      <div class="state-row">
        <span class="k">SEL HEX</span>
        <span class="v">{state.ui.selectedHex.q},{state.ui.selectedHex.r}</span>
      </div>
    {/if}
  </div>
</div>
