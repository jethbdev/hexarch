<script lang="ts">
  import { dispatch } from '$lib/engine/core/CommandDispatcher';
  import { getState } from '$lib/engine/state/gameState.svelte';

  const state = getState();
</script>

<div class="debug-section">
  <div class="debug-section-label">ACTIVE PLAYER</div>
  <div class="debug-btn-grid">
    {#each [0, 1] as pid}
      <button
        class="debug-btn"
        class:active={state.turn.currentPlayer === pid}
        onclick={() => dispatch({ type: 'SWITCH_PLAYER', playerId: pid })}
      >
        P{pid + 1} {pid === 0 ? '(BLUE)' : '(RED)'}
      </button>
    {/each}
  </div>
</div>
