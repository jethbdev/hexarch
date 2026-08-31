<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';
  import { advanceTutorial } from '$lib/engine/tutorial/TutorialEngine';

  const state = getState();
  const isActive = $derived(state.tutorial.active);
  const message = $derived(state.tutorial.message);
</script>

{#if isActive}
  <div class="rivals-tutorial-overlay">
    <div class="tutorial-box">
      <div class="tutorial-icon-box">
        <svg viewBox="0 0 100 100" class="w-6 h-6 text-white" fill="none">
          <path
            d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
            fill="#facc15"
          />
        </svg>
      </div>
      <div class="tutorial-msg">{message}</div>
      <button class="tutorial-next" onclick={advanceTutorial}>
        <span>NEXT ›</span>
      </button>
    </div>
  </div>
{/if}

<style>
  .rivals-tutorial-overlay {
    position: fixed;
    bottom: 84px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    pointer-events: none;
  }

  .tutorial-box {
    background: rgba(18, 24, 36, 0.96);
    border: 1px solid #28364a;
    clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
    padding: 12px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 420px;
    max-width: 600px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.8), 0 0 16px rgba(245, 197, 24, 0.25);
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
    background: linear-gradient(90deg, transparent, var(--rivals-gold), transparent);
  }

  .tutorial-icon-box {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .tutorial-msg {
    font-family: var(--f-hud);
    font-size: 15px;
    font-weight: 800;
    font-style: italic;
    letter-spacing: 0.04em;
    color: #ffffff;
    flex: 1;
    line-height: 1.3;
  }

  .tutorial-next {
    font-family: var(--f-hud);
    font-size: 14px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.08em;
    padding: 8px 18px;
    background: linear-gradient(90deg, #facc15, #ca8a04);
    border: none;
    color: #000000;
    cursor: pointer;
    white-space: nowrap;
    transform: skewX(-10deg);
    box-shadow: 0 4px 14px rgba(245, 197, 24, 0.4);
    transition: all 0.14s ease;
  }

  .tutorial-next span {
    display: block;
    transform: skewX(10deg);
  }

  .tutorial-next:hover {
    filter: brightness(1.1);
    transform: skewX(-10deg) translateY(-2px);
    box-shadow: 0 6px 20px rgba(245, 197, 24, 0.6);
  }
</style>

