<script lang="ts">
  interface Props {
    current: number;
    max: number;
  }
  let { current, max }: Props = $props();

  const pct = $derived(Math.max(0, Math.min(100, (current / max) * 100)));
  const color = $derived(
    pct > 50 ? 'var(--primary)' : pct > 25 ? 'var(--gold)' : 'var(--red)'
  );
  const dimColor = $derived(
    pct > 50 ? 'var(--primary-dim)' : pct > 25 ? '#cc9900' : 'var(--red-dim)'
  );
</script>

<div class="hp-bar-track">
  <div
    class="hp-bar-fill"
    style:width="{pct}%"
    style:background="linear-gradient(90deg, {dimColor}, {color})"
    style:box-shadow="0 0 6px {color}"
  ></div>
</div>

<style>
  .hp-bar-track {
    height: 4px;
    background: rgba(59,130,246,0.08);
    border-radius: 2px;
    margin-bottom: 5px;
    overflow: hidden;
    position: relative;
  }
  .hp-bar-fill {
    height: 100%;
    border-radius: 2px;
    position: relative;
    transition: width 0.3s ease;
  }
  .hp-bar-fill::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 4px; height: 100%;
    background: white;
    opacity: 0.6;
    border-radius: 2px;
  }
</style>
