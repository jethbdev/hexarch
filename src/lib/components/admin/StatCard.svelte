<script lang="ts">
  interface Props {
    icon: string;
    value: string;
    label: string;
    delta?: string;
    deltaPositive?: boolean;
    variant?: 'default' | 'red' | 'gold' | 'green' | 'purple';
  }
  let { icon, value, label, delta, deltaPositive = true, variant = 'default' }: Props = $props();

  const borderColors: Record<string, string> = {
    default: 'rgba(56, 189, 248, 0.3)',
    red: 'rgba(239, 68, 68, 0.4)',
    gold: 'rgba(245, 197, 24, 0.4)',
    green: 'rgba(16, 185, 129, 0.4)',
    purple: 'rgba(168, 85, 247, 0.4)',
  };

  const glowColors: Record<string, string> = {
    default: 'rgba(56, 189, 248, 0.6)',
    red: 'rgba(239, 68, 68, 0.6)',
    gold: 'rgba(245, 197, 24, 0.6)',
    green: 'rgba(16, 185, 129, 0.6)',
    purple: 'rgba(168, 85, 247, 0.6)',
  };

  const valueColors: Record<string, string> = {
    default: '#38bdf8',
    red: '#ef4444',
    gold: 'var(--rivals-gold)',
    green: '#10b981',
    purple: '#c084fc',
  };
</script>

<div
  class="rivals-stat-card"
  style:border-color={borderColors[variant]}
>
  <div class="sc-glow" style:background="linear-gradient(90deg, transparent, {glowColors[variant]}, transparent)"></div>
  <div class="sc-icon">{icon}</div>
  <div class="sc-val" style:color={valueColors[variant]}>{value}</div>
  <div class="sc-label">{label}</div>
  {#if delta}
    <div class="sc-delta" class:neg={!deltaPositive}>
      {delta}
    </div>
  {/if}
</div>

<style>
  .rivals-stat-card {
    padding: 14px 18px;
    background: rgba(18, 24, 36, 0.95);
    border: 1px solid #28364a;
    clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    transition: transform 0.15s ease, border-color 0.15s ease;
  }

  .rivals-stat-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
  }

  .sc-glow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    pointer-events: none;
  }

  .sc-icon {
    font-size: 18px;
    margin-bottom: 6px;
    opacity: 0.9;
  }

  .sc-val {
    font-family: var(--f-hud);
    font-size: 26px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.04em;
    line-height: 1;
    transform: skewX(-4deg);
  }

  .sc-label {
    font-family: var(--f-hud);
    font-size: 11px;
    font-weight: 800;
    color: #94a3b8;
    letter-spacing: 0.08em;
    margin-top: 4px;
    text-transform: uppercase;
  }

  .sc-delta {
    font-family: var(--f-hud);
    font-size: 11px;
    font-weight: 800;
    color: #10b981;
    margin-top: 2px;
  }

  .sc-delta.neg {
    color: #ef4444;
  }
</style>

