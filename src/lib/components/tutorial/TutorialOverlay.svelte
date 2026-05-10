<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';
  import { advanceTutorial } from '$lib/engine/tutorial/TutorialEngine';

  const state = getState();
  const isActive = $derived(state.tutorial.active);
  const message = $derived(state.tutorial.message);
</script>

{#if isActive}
  <div class="tutorial-overlay">
    <div class="tutorial-box">
      <div class="tutorial-icon">📡</div>
      <div class="tutorial-msg">{message}</div>
      <button class="tutorial-next" onclick={advanceTutorial}>NEXT →</button>
    </div>
  </div>
{/if}

<style>
  .tutorial-overlay {
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 100;
    pointer-events: none;
  }
  .tutorial-box {
    background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(5,14,28,0.95));
    border: 1px solid var(--primary);
    border-radius: 4px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 340px;
    box-shadow: var(--glow-primary);
    pointer-events: auto;
  }
  .tutorial-icon {
    font-size: 24px;
    flex-shrink: 0;
  }
  .tutorial-msg {
    font-family: var(--font-ui);
    font-size: 13px;
    color: var(--text);
    flex: 1;
  }
  .tutorial-next {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    padding: 6px 12px;
    background: rgba(59,130,246,0.15);
    border: 1px solid var(--primary);
    border-radius: 2px;
    color: var(--primary);
    cursor: pointer;
    white-space: nowrap;
  }
  .tutorial-next:hover {
    background: rgba(59,130,246,0.25);
    box-shadow: 0 0 8px rgba(59,130,246,0.3);
  }
</style>
