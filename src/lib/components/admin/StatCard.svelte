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
    default: 'rgba(59, 130, 246, 0.2)',
    red: 'rgba(255, 51, 85, 0.2)',
    gold: 'rgba(255, 204, 68, 0.2)',
    green: 'rgba(34, 238, 136, 0.2)',
    purple: 'rgba(168, 85, 247, 0.2)',
  };

  const glowColors: Record<string, string> = {
    default: 'rgba(59, 130, 246, 0.45)',
    red: 'rgba(255, 51, 85, 0.45)',
    gold: 'rgba(255, 204, 68, 0.45)',
    green: 'rgba(34, 238, 136, 0.45)',
    purple: 'rgba(168, 85, 247, 0.45)',
  };

  const valueColors: Record<string, string> = {
    default: 'var(--primary)',
    red: 'var(--red)',
    gold: 'var(--gold)',
    green: 'var(--green)',
    purple: 'var(--purple)',
  };
</script>

<div
  class="stat-card"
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
  .stat-card {
    padding: 14px 16px;
    background: linear-gradient(160deg, #0a1e30, #050e1c, #030a14);
    border: 1px solid rgba(59, 130, 246, 0.2);
    border-radius: 4px;
    position: relative;
    overflow: hidden;
  }

  .sc-glow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.45), transparent);
    pointer-events: none;
  }

  .sc-icon {
    font-size: 18px;
    margin-bottom: 8px;
    opacity: 0.8;
  }

  .sc-val {
    font-family: var(--font-title);
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 0.05em;
    line-height: 1;
  }

  .sc-label {
    font-family: var(--font-mono);
    font-size: 8px;
    color: var(--text-dim);
    letter-spacing: 0.15em;
    margin-top: 4px;
    text-transform: uppercase;
  }

  .sc-delta {
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--green);
    margin-top: 2px;
  }

  .sc-delta.neg {
    color: var(--red);
  }
</style>
