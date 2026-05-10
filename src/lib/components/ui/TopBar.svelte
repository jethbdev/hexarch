<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';

  const gs = getState();

  const round      = $derived(gs.turn.round);
  const phase      = $derived(gs.turn.phase.replace('_', ' ').toUpperCase());
  const curPlayer  = $derived(gs.turn.currentPlayer);
  const ap         = $derived(gs.turn.ap);
  const maxAp      = 2;

  const blueActive = $derived(curPlayer === 0);
  const redActive  = $derived(curPlayer === 1);
</script>

<div class="topbar">
  <!-- Blue fleet -->
  <div class="fleet-left-block">
    <div class="ap-block">
      <div class="fleet-info">
        <div class="fleet-name blue" class:active={blueActive}>7TH FLEET</div>
        <div class="fleet-sub">Pacific Theater</div>
      </div>
      <div>
        <div class="ap-label">ACTION PTS</div>
        <div class="ap-value blue" class:active={blueActive}>{blueActive ? ap : 0}/{maxAp}</div>
      </div>
      <div class="ap-pips">
        {#each Array(maxAp) as _, i}
          <div class="pip" class:on={blueActive && i < ap}></div>
        {/each}
      </div>
    </div>
  </div>

  <!-- Center turn block -->
  <div class="turn-block">
    <div class="turn-num">RND {String(round).padStart(2, '0')}</div>
    <div class="turn-phase">◈ {phase} ◈</div>
    <div class="turn-timer">00:30</div>
  </div>

  <!-- Red fleet -->
  <div class="fleet-right-block">
    <div class="ap-pips">
      {#each Array(maxAp) as _, i}
        <div class="pip red" class:on={redActive && i < ap}></div>
      {/each}
    </div>
    <div>
      <div class="ap-label" style:text-align="right">ACTION PTS</div>
      <div class="ap-value red" class:active={redActive} style:text-align="right">{redActive ? ap : 0}/{maxAp}</div>
    </div>
    <div style:border-left="1px solid rgba(255,51,85,0.15)" style:padding-left="10px">
      <div class="fleet-name red" class:active={redActive}>IRON FLEET</div>
      <div class="fleet-sub" style:text-align="right">Northern Command</div>
    </div>
  </div>
</div>

<style>
  .topbar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: linear-gradient(180deg, rgba(59,130,246,0.06), transparent);
    border-bottom: 1px solid var(--border-dim);
    flex-shrink: 0;
    box-shadow:
      0 2px 4px rgba(0,0,0,0.3),
      0 0 0 1px rgba(0,0,0,0.4),
      inset 0 1px 0 rgba(255,255,255,0.02);
  }

  .fleet-left-block { display: flex; align-items: center; }
  .fleet-right-block {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 10px;
  }

  .ap-block {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .fleet-info { margin-right: 4px; }

  .fleet-name {
    font-family: var(--font-title);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.1em;
    line-height: 1;
  }
  .fleet-name.blue { color: var(--text-muted); }
  .fleet-name.blue.active {
    color: var(--primary);
    text-shadow: 0 0 10px rgba(59,130,246,0.4);
  }
  .fleet-name.red { color: var(--text-muted); text-align: right; }
  .fleet-name.red.active {
    color: var(--red);
    text-shadow: 0 0 10px rgba(255,51,85,0.4);
  }

  .fleet-sub {
    font-size: 10px;
    color: var(--text-muted);
    margin-top: 2px;
  }

  .ap-label {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--text-muted);
  }
  .ap-value {
    font-family: var(--font-title);
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
  }
  .ap-value.blue { color: var(--text-dim); }
  .ap-value.blue.active { color: var(--primary); text-shadow: var(--glow-primary); }
  .ap-value.red  { color: var(--text-dim); }
  .ap-value.red.active  { color: var(--red); text-shadow: var(--glow-red); }

  .ap-pips { display: flex; gap: 4px; }
  .pip {
    width: 6px; height: 6px;
    border-radius: 1px;
    background: rgba(59,130,246,0.15);
    border: 1px solid rgba(59,130,246,0.1);
    transition: all 0.2s;
  }
  .pip.on {
    background: var(--primary);
    box-shadow: 0 0 6px var(--primary);
    border-color: var(--primary);
  }
  .pip.red {
    background: rgba(255,51,85,0.15);
    border-color: rgba(255,51,85,0.1);
  }
  .pip.red.on {
    background: var(--red);
    box-shadow: 0 0 6px var(--red);
    border-color: var(--red);
  }

  .turn-block { text-align: center; }
  .turn-num {
    font-family: var(--font-title);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.14em;
    line-height: 1;
    color: var(--text);
  }
  .turn-phase {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.2em;
    color: var(--primary);
    text-transform: uppercase;
    margin-top: 2px;
  }
  .turn-timer {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--gold);
    text-shadow: 0 0 10px rgba(255,204,68,0.4);
    margin-top: 3px;
    letter-spacing: 0.1em;
  }
</style>
