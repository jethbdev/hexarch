<script lang="ts">
  interface Props {
    value: number;
    max?: number;
    color?: 'primary' | 'red' | 'gold' | 'green' | 'auto';
    height?: number;
    animated?: boolean;
    label?: string;
  }
  let { value, max = 100, color = 'primary', height = 4, animated = false, label = '' }: Props = $props();

  const pct = $derived(Math.max(0, Math.min(100, (value / max) * 100)));

  const resolvedColor = $derived(
    color === 'auto'
      ? pct > 50 ? 'var(--primary)' : pct > 25 ? 'var(--gold)' : 'var(--red)'
      : color === 'red'   ? 'var(--red)'
      : color === 'gold'  ? 'var(--gold)'
      : color === 'green' ? 'var(--green)'
      : 'var(--primary)'
  );
</script>

<div class="progress-wrap" style:height="{height}px">
  {#if label}
    <span class="progress-label">{label}</span>
  {/if}
  <div class="progress-track" style:height="{height}px">
    <div
      class="progress-fill"
      class:animated
      style:width="{pct}%"
      style:background={resolvedColor}
    ></div>
  </div>
</div>

<style>
  .progress-wrap { display: flex; flex-direction: column; gap: 3px; width: 100%; }
  .progress-label {
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-dim);
    letter-spacing: 0.1em;
  }
  .progress-track {
    width: 100%;
    background: rgba(255,255,255,0.05);
    border-radius: 2px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    border-radius: 2px;
    transition: width 0.3s ease;
  }
  .progress-fill.animated {
    background-image: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%);
    background-size: 200% 100%;
    animation: shimmer 1.4s ease infinite;
  }
  @keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
</style>
