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

  const color = '#ff3355';
  const darkColor = '#cc2244';
</script>

<div
  class="unit-skin"
  class:critical
  class:selected
  style:opacity={stealthed ? 0.35 : 1}
  style:filter={disabled ? 'grayscale(0.8)' : 'none'}
>
  <svg width={size} height={size} viewBox="-65 -50 130 100" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="36" rx="52" ry="7" fill="#1a0808" opacity="0.45" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <polygon
        points="-46,-8 34,-8 50,0 34,8 -46,8"
        fill="#243a28"
        stroke="#1a2e1c"
        stroke-width="0.7"
      />
      <polygon
        points="-46,8 34,8 50,16 34,22 -46,22"
        fill="#1a2c1e"
        stroke="#1a2e1c"
        stroke-width="0.5"
      />
      <polygon points="34,8 50,0 54,8 50,16 34,22" fill="#121e14" />
      <polygon points="-46,-8 -46,8 -46,22 -50,20 -50,5 -50,-10" fill="#121e14" />
      <polygon points="-46,22 34,22 50,28 34,30 -46,30" fill="#141e16" />
      <polygon
        points="-36,-6 28,-6 40,0 28,6 -36,6"
        fill="#2e4a2e"
        stroke="#1e361e"
        stroke-width="0.4"
      />
      <polygon
        points="-28,-6 -6,-6 -6,-20 -28,-20"
        fill="#3a5228"
        stroke="#2a3c1e"
        stroke-width="0.4"
      />
      <rect
        x="-26"
        y="-16"
        width="18"
        height="3"
        rx="0.5"
        fill="#162210"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <polygon
        points="-2,-6 16,-6 16,-18 -2,-18"
        fill="#32481e"
        stroke="#243618"
        stroke-width="0.4"
      />
      <ellipse
        cx="6"
        cy="-22"
        rx="8"
        ry="6"
        fill="#32481e"
        stroke="#243618"
        stroke-width="0.5"
      />
      <circle cx="6" cy="-22" r="4" fill="#28401a" />
      <circle cx="6" cy="-22" r="1.5" fill="#162210" />
      <line
        x1="6"
        y1="-18"
        x2="6"
        y2="-36"
        stroke="#4a7a9b"
        stroke-width="1.2"
        opacity="0.8"
      />
      <line x1="6" y1="-36" x2="-4" y2="-32" stroke="#2af" stroke-width="0.7" opacity="0.6" />
      <line x1="6" y1="-36" x2="16" y2="-32" stroke="#2af" stroke-width="0.7" opacity="0.6" />
      <circle cx="6" cy="-36" r="1.4" fill="#2af" opacity="0.85" />
      <line x1="18" y1="-8" x2="18" y2="-18" stroke="#32481e" stroke-width="2.5" />
      <line x1="24" y1="-8" x2="24" y2="-18" stroke="#32481e" stroke-width="2.5" />
      <circle cx="18" cy="-20" r="2.5" fill="#243618" />
      <circle cx="24" cy="-20" r="2.5" fill="#243618" />
      <line x1="30" y1="-8" x2="30" y2="-16" stroke="#32481e" stroke-width="2" />
      <circle cx="30" cy="-18" r="2" fill="#243618" />
      <line x1="-46" y1="22" x2="50" y2="22" stroke="#2af" stroke-width="0.5" opacity="0.3" />
      <circle cx="48" cy="7" r="1.4" fill="#2af" opacity="0.8" />
    </g>

    <!-- Selection ring -->
    {#if selected}
      <circle cx="0" cy="0" r="52" fill="none" stroke={color} stroke-width="2" stroke-dasharray="4 2" opacity="0.8"/>
    {/if}

    <!-- Damage indicator -->
    {#if damaged}
      <line x1="-30" y1="-20" x2="30" y2="20" stroke="#ffcc44" stroke-width="1.5" opacity="0.7"/>
      <line x1="-20" y1="20" x2="30" y2="-15" stroke="#ffcc44" stroke-width="1" opacity="0.5"/>
    {/if}

    <!-- Defend shield -->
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
    filter: drop-shadow(0 0 4px rgba(255, 51, 85, 0.5));
  }
  @keyframes critical-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
</style>
