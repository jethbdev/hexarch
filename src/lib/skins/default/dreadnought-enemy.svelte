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
  <svg width={size} height={size} viewBox="-90 -60 180 120" xmlns="http://www.w3.org/2000/svg">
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
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <ellipse cx="0" cy="46" rx="82" ry="10" fill="#000" opacity="0.5" />
      <polygon
        points="-76,-14 58,-14 82,0 58,14 -76,14"
        fill="#182c40"
        stroke="#0e1f30"
        stroke-width="0.9"
      />
      <polygon
        points="-76,14 58,14 82,26 58,36 -76,36"
        fill="#0e1c2e"
        stroke="#0e1f30"
        stroke-width="0.7"
      />
      <polygon points="58,14 82,0 88,12 82,26 58,36" fill="#0a1520" />
      <polygon points="-76,-14 -76,14 -76,36 -82,33 -82,10 -82,-16" fill="#0a1520" />
      <polygon points="-76,36 58,36 82,44 58,46 -76,46" fill="#0c1a28" />
      <polygon points="-68,-10 62,-10 74,0 62,10 -68,10" fill="#1e3450" />
      <polygon points="-60,-10 -30,-10 -30,-28 -60,-28" fill="#263f5a" />
      <rect
        x="-58"
        y="-24"
        width="26"
        height="5"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.9"
      />
      <circle cx="-52" cy="-21.5" r="1.1" fill="#2af" opacity="0.7" />
      <circle cx="-46" cy="-21.5" r="1.1" fill="#2af" opacity="0.7" />
      <circle cx="-40" cy="-21.5" r="1.1" fill="#2af" opacity="0.7" />
      <polygon
        points="-16,-10 16,-10 16,-30 -16,-30"
        fill="#2e4e6c"
        stroke="#1e3850"
        stroke-width="0.5"
      />
      <rect
        x="-14"
        y="-26"
        width="28"
        height="5"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.9"
      />
      <circle cx="-8" cy="-23.5" r="1.1" fill="#2af" opacity="0.8" />
      <circle cx="-2" cy="-23.5" r="1.1" fill="#2af" opacity="0.8" />
      <circle cx="4" cy="-23.5" r="1.1" fill="#2af" opacity="0.8" />
      <circle cx="10" cy="-23.5" r="1.1" fill="#2af" opacity="0.8" />
      <line
        x1="0"
        y1="-30"
        x2="0"
        y2="-52"
        stroke="#4a7a9b"
        stroke-width="1.6"
        opacity="0.9"
      />
      <line x1="0" y1="-52" x2="-16" y2="-45" stroke="#2af" stroke-width="1" opacity="0.7" />
      <line x1="0" y1="-52" x2="16" y2="-45" stroke="#2af" stroke-width="1" opacity="0.7" />
      <circle cx="0" cy="-52" r="2.2" fill="#2af" opacity="0.9" />
      <ellipse
        cx="0"
        cy="-52"
        rx="12"
        ry="5"
        fill="none"
        stroke="#2af"
        stroke-width="1"
        opacity="0.55"
      />
      <ellipse
        cx="-55"
        cy="0"
        rx="14"
        ry="8"
        fill="#172a3e"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.7"
      />
      <polygon points="-69,-8 -41,-8 -41,-22 -69,-22" fill="#2e4e6c" />
      <line
        x1="-68"
        y1="-4"
        x2="-28"
        y2="-4"
        stroke="#0a1520"
        stroke-width="6"
        stroke-linecap="round"
      />
      <line
        x1="-68"
        y1="-4"
        x2="-28"
        y2="-4"
        stroke="#243d55"
        stroke-width="3"
        stroke-linecap="round"
      />
      <line
        x1="-68"
        y1="4"
        x2="-30"
        y2="4"
        stroke="#0a1520"
        stroke-width="5"
        stroke-linecap="round"
      />
      <line
        x1="-68"
        y1="4"
        x2="-30"
        y2="4"
        stroke="#243d55"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <ellipse
        cx="55"
        cy="0"
        rx="14"
        ry="8"
        fill="#172a3e"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.7"
      />
      <polygon points="41,-8 69,-8 69,-22 41,-22" fill="#2e4e6c" />
      <line
        x1="40"
        y1="-4"
        x2="86"
        y2="-4"
        stroke="#0a1520"
        stroke-width="6"
        stroke-linecap="round"
      />
      <line
        x1="40"
        y1="-4"
        x2="86"
        y2="-4"
        stroke="#243d55"
        stroke-width="3"
        stroke-linecap="round"
      />
      <line
        x1="40"
        y1="4"
        x2="84"
        y2="4"
        stroke="#0a1520"
        stroke-width="5"
        stroke-linecap="round"
      />
      <line
        x1="40"
        y1="4"
        x2="84"
        y2="4"
        stroke="#243d55"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <rect x="-14" y="-10" width="6" height="10" rx="0.5" fill="#1a2e42" stroke="#162636" />
      <rect x="-6" y="-9" width="6" height="9" rx="0.5" fill="#142030" stroke="#162636" />
      <rect x="4" y="-9" width="6" height="9" rx="0.5" fill="#142030" stroke="#162636" />
      <line x1="-76" y1="36" x2="82" y2="36" stroke="#2af" stroke-width="0.8" opacity="0.4" />
      <circle cx="80" cy="12" r="2" fill="#2af" opacity="0.9" />
      <circle cx="-74" cy="22" r="1.8" fill="#2af" opacity="0.65" />
      <rect
        x="-30"
        y="-10"
        width="8"
        height="8"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.8"
      />
      <rect
        x="-20"
        y="-10"
        width="8"
        height="8"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.8"
      />
      <rect
        x="14"
        y="-10"
        width="8"
        height="8"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.8"
      />
      <rect
        x="24"
        y="-10"
        width="8"
        height="8"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.8"
      />
      <rect
        x="34"
        y="-10"
        width="8"
        height="8"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.8"
      />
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
    filter: drop-shadow(0 0 4px rgba(255, 51, 85, 0.5));
  }
  @keyframes critical-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
</style>
