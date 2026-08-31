<script lang="ts">
  interface Props {
    title?: string;
    sub?: string;
    accent?: 'default' | 'red' | 'purple' | 'gold' | 'cyan';
    children?: import('svelte').Snippet;
    headerExtra?: import('svelte').Snippet;
  }
  let { title, sub, accent = 'default', children, headerExtra }: Props = $props();

  const borderColors: Record<string, string> = {
    default: '#28364a',
    cyan: '#38bdf8',
    red: '#ef4444',
    purple: '#c084fc',
    gold: '#facc15'
  };

  const glowColors: Record<string, string> = {
    default: '#38bdf8',
    cyan: '#38bdf8',
    red: '#ef4444',
    purple: '#c084fc',
    gold: '#facc15'
  };
</script>

<div
  class="pnl"
  style:border-color={borderColors[accent] ?? '#28364a'}
>
  <div class="pnl-glow" style:background="linear-gradient(90deg, transparent, {glowColors[accent] ?? '#38bdf8'}, transparent)"></div>
  {#if title || headerExtra}
    <div class="pnl-hdr">
      <div>
        {#if title}
          <div class="pnl-title">{title}</div>
        {/if}
        {#if sub}
          <div class="pnl-sub">{sub}</div>
        {/if}
      </div>
      {#if headerExtra}
        <div class="pnl-extra">
          {@render headerExtra()}
        </div>
      {/if}
    </div>
  {/if}
  <div class="pnl-body">
    {@render children?.()}
  </div>
</div>

<style>
  .pnl {
    background: #121824;
    border: 1px solid #28364a;
    box-shadow:
      0 12px 28px -14px rgba(0, 0, 0, 0.7),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
    position: relative;
    overflow: hidden;
    margin-bottom: 14px;
    clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
  }

  .pnl-glow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    pointer-events: none;
    z-index: 1;
  }

  .pnl-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid #28364a;
    background: rgba(14, 18, 26, 0.6);
  }

  .pnl-title {
    font-family: var(--f-hud);
    font-size: 16px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #ffffff;
    transform: skewX(-4deg);
  }

  .pnl-sub {
    font-family: var(--f-hud);
    font-size: 10px;
    font-weight: 800;
    color: #38bdf8;
    letter-spacing: 0.05em;
    margin-top: 1px;
  }

  .pnl-extra {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pnl-body {
    padding: 16px;
  }
</style>
