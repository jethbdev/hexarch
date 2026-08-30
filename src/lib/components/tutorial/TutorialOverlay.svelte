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
    bottom: 84px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    pointer-events: none;
  }
  .tutorial-box {
    background: var(--panel);
    border: 1px solid var(--cyan);
    clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
    padding: 12px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 360px;
    box-shadow: 0 0 24px rgba(62, 230, 255, 0.35);
    pointer-events: auto;
    position: relative;
  }
  .tutorial-box::before {
    content: '';
    position: absolute;
    top: 0;
    left: 10px;
    right: 10px;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
  }
  .tutorial-icon {
    font-size: 20px;
    flex-shrink: 0;
    filter: drop-shadow(0 0 8px var(--cyan));
  }
  .tutorial-msg {
    font-family: var(--f-head);
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.5px;
    color: var(--ink);
    flex: 1;
  }
  .tutorial-next {
    font-family: var(--f-mono);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    padding: 6px 14px;
    background: rgba(62, 230, 255, 0.15);
    border: 1px solid var(--cyan);
    color: var(--cyan);
    cursor: pointer;
    white-space: nowrap;
    clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
    transition: all 0.14s;
  }
  .tutorial-next:hover {
    background: rgba(62, 230, 255, 0.28);
    box-shadow: 0 0 12px rgba(62, 230, 255, 0.5);
  }
</style>

