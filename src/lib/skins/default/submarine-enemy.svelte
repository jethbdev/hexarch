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
  <svg width={size} height={size} viewBox="-80 -45 160 90" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="28" rx="62" ry="7" fill="#1a0808" opacity="0.4" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <ellipse
        cx="0"
        cy="5"
        rx="60"
        ry="16"
        fill="#132030"
        stroke="#0e1828"
        stroke-width="0.8"
      />
      <ellipse cx="0" cy="5" rx="58" ry="14" fill="#0f1c2c" />
      <ellipse
        cx="45"
        cy="5"
        rx="15"
        ry="14"
        fill="#0d1828"
        stroke="#0e1828"
        stroke-width="0.5"
      />
      <ellipse
        cx="-45"
        cy="5"
        rx="15"
        ry="14"
        fill="#0a1420"
        stroke="#0e1828"
        stroke-width="0.5"
      />
      <line
        x1="-58"
        y1="5"
        x2="58"
        y2="5"
        stroke="#1a3040"
        stroke-width="0.5"
        opacity="0.6"
      />
      <rect
        x="-12"
        y="-16"
        width="22"
        height="12"
        rx="2"
        fill="#1a2e44"
        stroke="#162c3e"
        stroke-width="0.6"
      />
      <rect
        x="-10"
        y="-18"
        width="18"
        height="6"
        rx="1"
        fill="#162840"
        stroke="#0e1f30"
        stroke-width="0.5"
      />
      <line
        x1="0"
        y1="-18"
        x2="0"
        y2="-38"
        stroke="#4a7a9b"
        stroke-width="1.2"
        opacity="0.9"
      />
      <line
        x1="0"
        y1="-38"
        x2="-10"
        y2="-33"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.6"
      />
      <line x1="0" y1="-38" x2="8" y2="-33" stroke="#2af" stroke-width="0.8" opacity="0.6" />
      <circle cx="0" cy="-38" r="1.5" fill="#2af" opacity="0.8" />
      <line
        x1="-8"
        y1="-18"
        x2="-8"
        y2="-28"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.5"
      />
      <circle cx="-8" cy="-28" r="1.2" fill="#2af" opacity="0.6" />
      <rect
        x="-48"
        y="0"
        width="10"
        height="5"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <rect
        x="-38"
        y="0"
        width="10"
        height="5"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <rect
        x="28"
        y="0"
        width="10"
        height="5"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <polygon points="-58,12 -50,8 -50,16 -58,18" fill="#0d1828" />
      <polygon points="50,8 58,5 58,14 50,16" fill="#0d1828" />
      <line x1="-20" y1="14" x2="-40" y2="22" stroke="#243d55" stroke-width="1.2" />
      <circle cx="-40" cy="22" r="2" fill="#1a3040" stroke="#2af" stroke-width="0.5" />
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
