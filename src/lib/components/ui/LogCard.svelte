<script lang="ts">
  interface Props {
    turn: string;
    text: string;
    hlPrimary?: string;
    hlRed?: string;
    hlGold?: string;
  }
  let { turn, text }: Props = $props();
</script>

<div class="log-card">
  <div class="log-turn">{turn}</div>
  <div class="log-text">{@html text}</div>
</div>

<style>
  .log-card {
    display: grid;
    grid-template-columns: 36px 1fr;
    gap: 8px;
    padding: 8px 10px;
    border: 1px solid var(--border-dim);
    border-radius: 3px;
    margin-bottom: 5px;
    background: rgba(0,0,0,0.15);
    align-items: start;
  }
  .log-turn {
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-dim);
    letter-spacing: 0.06em;
    padding-top: 1px;
    white-space: nowrap;
  }
  .log-text {
    font-size: 11px;
    color: rgba(232,244,255,0.85);
    line-height: 1.4;
  }
  :global(.log-text .hl-primary) { color: var(--primary); }
  :global(.log-text .hl-red)     { color: var(--red); }
  :global(.log-text .hl-gold)    { color: var(--gold); }
</style>
