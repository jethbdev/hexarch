<script lang="ts">
  interface Props {
    title?: string;
    sub?: string;
    accent?: 'default' | 'red' | 'purple';
    children?: import('svelte').Snippet;
    headerExtra?: import('svelte').Snippet;
  }
  let { title, sub, accent = 'default', children, headerExtra }: Props = $props();

  const borderColors: Record<string, string> = {
    default: 'rgba(59, 130, 246, 0.2)',
    red: 'rgba(255, 51, 85, 0.2)',
    purple: 'rgba(168, 85, 247, 0.2)',
  };

  const glowColors: Record<string, string> = {
    default: 'rgba(59, 130, 246, 0.45)',
    red: 'rgba(255, 51, 85, 0.45)',
    purple: 'rgba(168, 85, 247, 0.45)',
  };
</script>

<div
  class="pnl"
  style:border-color={borderColors[accent]}
>
  <div class="pnl-glow" style:background="linear-gradient(90deg, transparent, {glowColors[accent]}, transparent)"></div>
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
    background: linear-gradient(160deg, #0a1e30 0%, #050e1c 60%, #030a14 100%);
    border: 1px solid rgba(59, 130, 246, 0.2);
    border-radius: 4px;
    box-shadow:
      0 0 0 1px rgba(59, 130, 246, 0.1),
      0 0 0 3px rgba(0, 0, 0, 0.5),
      0 8px 32px rgba(0, 0, 0, 0.7),
      0 20px 60px rgba(0, 0, 0, 0.5),
      inset 0 1px 0 rgba(59, 130, 246, 0.08),
      inset 0 -1px 0 rgba(0, 0, 0, 0.3);
    position: relative;
    overflow: hidden;
    margin-bottom: 12px;
  }

  .pnl-glow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.45), transparent);
    pointer-events: none;
    z-index: 1;
  }

  .pnl-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 14px;
    border-bottom: 1px solid var(--border-dim);
  }

  .pnl-title {
    font-family: var(--font-title);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--text);
  }

  .pnl-sub {
    font-family: var(--font-mono);
    font-size: 8px;
    color: var(--text-dim);
    margin-top: 1px;
  }

  .pnl-extra {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pnl-body {
    padding: 14px;
  }
</style>
