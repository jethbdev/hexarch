<script lang="ts">
  import { dispatch } from '$lib/engine/core/CommandDispatcher';
  import type { GamePhase } from '$lib/engine/state/types';
  import { getState } from '$lib/engine/state/gameState.svelte';

  const state = getState();
  const phases: GamePhase[] = ['setup', 'planning', 'battle', 'end'];

  function forcePhase(phase: GamePhase) {
    dispatch({ type: 'FORCE_PHASE', phase });
  }
  function nextPhase() {
    const idx = phases.indexOf(state.turn.phase);
    const next = phases[(idx + 1) % phases.length];
    dispatch({ type: 'FORCE_PHASE', phase: next });
  }
</script>

<div class="debug-section">
  <div class="debug-section-label">PHASE</div>
  <div class="debug-btn-grid">
    {#each phases as phase}
      <button
        class="debug-btn"
        class:active={state.turn.phase === phase}
        onclick={() => forcePhase(phase)}
      >
        {phase.toUpperCase()}
      </button>
    {/each}
    <button class="debug-btn accent" onclick={nextPhase}>NEXT →</button>
  </div>
</div>
