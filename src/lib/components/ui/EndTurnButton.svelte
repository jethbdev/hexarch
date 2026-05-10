<script lang="ts">
  import { dispatch } from '$lib/engine/core/CommandDispatcher';

  let confirmState = $state(false);
  let confirmTimer: ReturnType<typeof setTimeout> | null = null;

  function handleEndTurn() {
    if (!confirmState) {
      confirmState = true;
      confirmTimer = setTimeout(() => {
        confirmState = false;
      }, 2500);
    } else {
      if (confirmTimer) clearTimeout(confirmTimer);
      confirmState = false;
      dispatch({ type: 'END_TURN' });
    }
  }
</script>

<div class="end-btn-wrap">
  <button class="end-btn" class:confirm={confirmState} onclick={handleEndTurn}>
    <span class="end-btn-label">{confirmState ? 'CONFIRM?' : 'END TURN'}</span>
    <span class="end-btn-sub">{confirmState ? '▸ CLICK AGAIN TO CONFIRM' : '▸ CONFIRM ACTION'}</span>
  </button>
</div>

<style>
  .end-btn-wrap {
    padding: 10px 12px 12px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-dim);
    background: linear-gradient(0deg, rgba(59,130,246,0.04), transparent);
  }
  .end-btn {
    width: 100%;
    border: 1px solid rgba(59,130,246,0.35);
    background: linear-gradient(160deg, rgba(59,130,246,0.12), rgba(59,130,246,0.04));
    color: var(--primary);
    border-radius: 3px;
    padding: 12px;
    font-family: var(--font-title);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    position: relative;
    overflow: hidden;
    text-shadow: 0 0 10px rgba(59,130,246,0.4);
    box-shadow:
      0 4px 6px rgba(0,0,0,0.5),
      0 0 0 1px rgba(59,130,246,0.3),
      inset 0 1px 0 rgba(255,255,255,0.05);
  }
  .end-btn::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--primary), transparent);
  }
  .end-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(59,130,246,0.08), transparent);
    pointer-events: none;
  }
  .end-btn:hover {
    border-color: var(--primary);
    box-shadow:
      0 8px 16px rgba(0,0,0,0.6),
      0 0 28px rgba(59,130,246,0.25),
      0 0 0 2px var(--primary),
      inset 0 1px 0 rgba(255,255,255,0.08);
    transform: translateY(-2px);
  }
  .end-btn.confirm {
    border-color: rgba(255,204,68,0.5);
    color: var(--gold);
    text-shadow: 0 0 10px rgba(255,204,68,0.5);
    background: linear-gradient(160deg, rgba(255,204,68,0.1), rgba(255,204,68,0.03));
  }
  .end-btn-label { display: block; }
  .end-btn-sub {
    display: block;
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-dim);
    letter-spacing: 0.14em;
    margin-top: 3px;
    position: relative;
    z-index: 1;
  }
</style>
