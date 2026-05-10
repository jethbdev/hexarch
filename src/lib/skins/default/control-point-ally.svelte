<script lang="ts">
  interface Props {
    selected?: boolean;
    damaged?: boolean;
    critical?: boolean;
    moving?: boolean;
    attacking?: boolean;
    stealthed?: boolean;
    disabled?: boolean;
    defending?: boolean;
    direction?: 'n' | 'ne' | 'se' | 's' | 'sw' | 'nw';
    size?: number;
  }

  let {
    selected = false,
    damaged = false,
    critical = false,
    moving = false,
    attacking = false,
    stealthed = false,
    disabled = false,
    defending = false,
    direction = 'n',
    size = 32,
  }: Props = $props();

  const color = '#3b82f6';
  const darkColor = '#1d4ed8';
</script>

<div
  class="unit-skin"
  class:critical
  class:selected
  style:opacity={stealthed ? 0.35 : 1}
  style:filter={disabled ? 'grayscale(0.8)' : 'none'}
  aria-label="Control point ally"
>
  <svg width={size} height={size} viewBox="-55 -60 110 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <ellipse cx="0" cy="34" rx="38" ry="7" fill="#000" opacity="0.35"/>
    <g filter="url(#ally-glow)">
      <rect x="-28" y="24" width="56" height="10" rx="3" fill="#2a2a1a" stroke="#4a4a2a" stroke-width="0.8"/>
      <line x1="-28" y1="29" x2="28" y2="29" stroke="#3a3a22" stroke-width="0.5" opacity="0.7"/>
      <rect x="-24" y="24" width="10" height="10" rx="2" fill="#252518" stroke="#3a3a28" stroke-width="0.3" opacity="0.7"/>
      <rect x="-12" y="24" width="10" height="10" rx="2" fill="#252518" stroke="#3a3a28" stroke-width="0.3" opacity="0.7"/>
      <rect x="2" y="24" width="10" height="10" rx="2" fill="#252518" stroke="#3a3a28" stroke-width="0.3" opacity="0.7"/>
      <rect x="14" y="24" width="10" height="10" rx="2" fill="#252518" stroke="#3a3a28" stroke-width="0.3" opacity="0.7"/>
      <line x1="-18" y1="24" x2="-10" y2="-2" stroke="#3a5a3a" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="18" y1="24" x2="10" y2="-2" stroke="#3a5a3a" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="-14" y1="24" x2="-8" y2="-2" stroke="#2a4a2a" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
      <line x1="14" y1="24" x2="8" y2="-2" stroke="#2a4a2a" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
      <line x1="-16" y1="16" x2="16" y2="8" stroke="#2a4a2a" stroke-width="0.8" opacity="0.6"/>
      <line x1="16" y1="16" x2="-16" y2="8" stroke="#2a4a2a" stroke-width="0.8" opacity="0.6"/>
      <rect x="-16" y="-8" width="32" height="6" rx="1" fill="#1e3020" stroke="#2a5a2a" stroke-width="0.8"/>
      <rect x="-18" y="-9" width="36" height="3" rx="1" fill="#162818" stroke="#1e4020" stroke-width="0.5"/>
      <rect x="-13" y="-26" width="26" height="18" rx="1" fill="#1a2a1a" stroke="#2a5a2a" stroke-width="0.8"/>
      <rect x="-10" y="-24" width="20" height="14" rx="0" fill="#162216" stroke="#1e3a1e" stroke-width="0.3" opacity="0.6"/>
      <polygon points="-14,-26 14,-26 10,-32 -10,-32" fill="#162018" stroke="#2a4a28" stroke-width="0.7"/>
      <rect x="-9" y="-22" width="7" height="5" rx="1" fill="#0d1a0d" stroke="#2af" stroke-width="0.5" opacity="0.85"/>
      <rect x="2" y="-22" width="7" height="5" rx="1" fill="#0d1a0d" stroke="#2af" stroke-width="0.5" opacity="0.85"/>
      <line x1="-9" y1="-22" x2="-5" y2="-17" stroke="#2af" stroke-width="0.3" opacity="0.3"/>
      <line x1="2" y1="-22" x2="6" y2="-17" stroke="#2af" stroke-width="0.3" opacity="0.3"/>
      <line x1="0" y1="-32" x2="0" y2="-48" stroke="#4a7a9b" stroke-width="2" opacity="0.9"/>
      <polygon points="0,-48 0,-34 22,-41" fill="#2af" opacity="0.9"/>
      <circle cx="0" cy="-54" r="3" fill="#2af" opacity="0.8"/>
      <ellipse cx="0" cy="-54" rx="12" ry="3.5" fill="none" stroke="#2af" stroke-width="0.7" opacity="0.4"/>
      <ellipse cx="0" cy="-54" rx="20" ry="5.5" fill="none" stroke="#2af" stroke-width="0.4" opacity="0.25"/>
      <line x1="-36" y1="34" x2="36" y2="34" stroke="#2af" stroke-width="0.5" opacity="0.3"/>
    </g>

    {#if selected}
      <circle cx="0" cy="0" r="52" fill="none" stroke={color} stroke-width="2" stroke-dasharray="4 2" opacity="0.8"/>
    {/if}

    {#if damaged}
      <line x1="-30" y1="-20" x2="30" y2="20" stroke="#ffcc44" stroke-width="1.5" opacity="0.7"/>
      <line x1="-20" y1="20" x2="30" y2="-15" stroke="#ffcc44" stroke-width="1" opacity="0.5"/>
    {/if}

    {#if defending}
      <ellipse cx="0" cy="0" rx="55" ry="30" fill="none" stroke="#22ee88" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.6"/>
    {/if}
  </svg>
</div>

<style>
  .unit-skin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
  }
  .unit-skin :global(svg) {
    display: block;
    max-width: 100%;
    height: auto;
  }
  .critical {
    animation: critical-pulse 1s ease-in-out infinite;
  }
  .selected {
    filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.5));
  }
  @keyframes critical-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
</style>
