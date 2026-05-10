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
    background: rgba(0,0,0,0.2);
    border: 1px solid rgba(59,130,246,0.1);
    border-radius: 3px;
    padding: 8px 10px;
    margin-bottom: 6px;
    display: grid;
    grid-template-columns: 28px 1fr auto;
    gap: 8px;
    align-items: center;
  }
  .ability-ico {
    width: 28px; height: 28px;
    border-radius: 3px;
    background: rgba(59,130,246,0.07);
    border: 1px solid rgba(59,130,246,0.18);
    display: grid;
    place-items: center;
  }
  .ability-name {
    font-family: var(--font-title);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--text);
  }
  .ability-desc {
    font-size: 10px;
    color: var(--text-muted);
    margin-top: 1px;
  }
  .cd-badge {
    font-family: var(--font-mono);
    font-size: 10px;
    padding: 3px 6px;
    border-radius: 2px;
    border: 1px solid rgba(255,204,68,0.3);
    background: rgba(255,204,68,0.06);
    color: var(--gold);
    white-space: nowrap;
  }
  .cd-badge.ready {
    border-color: rgba(34,238,136,0.3);
    background: rgba(34,238,136,0.06);
    color: var(--green);
  }
</style>
