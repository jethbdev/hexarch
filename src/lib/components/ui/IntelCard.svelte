<script lang="ts">
  interface Props {
    name: string;
    pos: string;
    sub?: string;
  }
  let { name, pos, sub = '' }: Props = $props();
  const posKnown = $derived(pos !== '??');
</script>

<div class="intel-card">
  <div class="intel-ico">
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
      <path d="M4 12 L8 3 L12 12 M5.5 9 L10.5 9"
        stroke="rgba(255,51,85,0.9)" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
  </div>
  <div>
    <div class="intel-name">{name}</div>
    {#if sub}
      <div class="intel-sub">{sub}</div>
    {/if}
  </div>
  <div class="intel-pos" style:color={posKnown ? 'var(--red)' : 'var(--text-dim)'}>{pos}</div>
</div>

<style>
  .intel-card {
    background: rgba(255,51,85,0.03);
    border: 1px solid rgba(255,51,85,0.12);
    border-radius: 3px;
    padding: 9px 10px;
    margin-bottom: 6px;
    display: grid;
    grid-template-columns: 28px 1fr auto;
    gap: 8px;
    align-items: center;
    position: relative;
  }
  .intel-card::before {
    content: '';
    position: absolute;
    right: 0; top: 3px; bottom: 3px;
    width: 2px;
    background: var(--red);
    border-radius: 2px 0 0 2px;
    box-shadow: 0 0 6px var(--red);
  }
  .intel-ico {
    width: 28px; height: 28px;
    border-radius: 3px;
    background: rgba(255,51,85,0.08);
    border: 1px solid rgba(255,51,85,0.2);
    display: grid;
    place-items: center;
  }
  .intel-name {
    font-family: var(--font-title);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: var(--text);
  }
  .intel-sub {
    font-size: 10px;
    color: var(--text-muted);
    margin-top: 1px;
  }
  .intel-pos {
    font-family: var(--font-mono);
    font-size: 11px;
    text-shadow: 0 0 8px rgba(255,51,85,0.4);
  }
</style>
