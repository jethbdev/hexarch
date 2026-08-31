<script lang="ts">
  interface Props {
    name: string;
    description?: string;
    cooldown: number;
    maxCooldown: number;
  }
  let { name, description = '', cooldown, maxCooldown }: Props = $props();
  const isReady = $derived(cooldown === 0);
</script>

<div class="ability-card">
  <div class="ability-ico">
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
      <circle cx="8" cy="8" r="5" stroke="rgba(59,130,246,0.8)" stroke-width="1.2"/>
      <circle cx="8" cy="8" r="2" fill="rgba(59,130,246,0.6)"/>
      <line x1="8" y1="1" x2="8" y2="3" stroke="rgba(59,130,246,0.5)" stroke-width="1.2"/>
      <line x1="8" y1="13" x2="8" y2="15" stroke="rgba(59,130,246,0.5)" stroke-width="1.2"/>
      <line x1="1" y1="8" x2="3" y2="8" stroke="rgba(59,130,246,0.5)" stroke-width="1.2"/>
      <line x1="13" y1="8" x2="15" y2="8" stroke="rgba(59,130,246,0.5)" stroke-width="1.2"/>
    </svg>
  </div>
  <div class="ability-info">
    <div class="ability-name">{name}</div>
    {#if description}
      <div class="ability-desc">{description}</div>
    {/if}
  </div>
  <div class="cd-badge" class:ready={isReady}>
    {#if isReady}READY{:else}CD {cooldown}{/if}
  </div>
</div>

<style>
  .ability-card {
    background: #121824;
    border: 1px solid #28364a;
    padding: 8px 12px;
    margin-bottom: 6px;
    display: grid;
    grid-template-columns: 28px 1fr auto;
    gap: 10px;
    align-items: center;
    clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
  }
  .ability-ico {
    width: 28px;
    height: 28px;
    background: #090d14;
    border: 1px solid #28364a;
    display: grid;
    place-items: center;
    clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
  }
  .ability-name {
    font-family: var(--f-hud);
    font-size: 13px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.04em;
    color: #ffffff;
    transform: skewX(-4deg);
  }
  .ability-desc {
    font-family: var(--f-mono);
    font-size: 9px;
    color: #94a3b8;
    margin-top: 1px;
  }
  .cd-badge {
    font-family: var(--f-hud);
    font-size: 10px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.04em;
    padding: 2px 8px;
    border: 1px solid rgba(245, 197, 24, 0.4);
    background: rgba(245, 197, 24, 0.1);
    color: var(--rivals-gold);
    white-space: nowrap;
    transform: skewX(-6deg);
  }
  .cd-badge.ready {
    border-color: rgba(16, 185, 129, 0.4);
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
  }
</style>
