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
  <svg width={size} height={size} viewBox="-70 -52 140 105" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="36" rx="56" ry="7" fill="#1a0808" opacity="0.4" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <polygon
        points="-50,-8 38,-8 56,0 38,8 -50,8"
        fill="#1c3248"
        stroke="#0e1f30"
        stroke-width="0.6"
      />
      <polygon
        points="-50,8 38,8 56,16 38,22 -50,22"
        fill="#132436"
        stroke="#0e1f30"
        stroke-width="0.5"
      />
      <polygon points="38,8 56,0 60,8 56,16 38,22" fill="#0d1c2c" />
      <polygon points="-50,-8 -50,8 -50,22 -54,20 -54,5 -54,-10" fill="#0d1c2c" />
      <polygon points="-50,22 38,22 56,28 38,30 -50,30" fill="#0f1e2e" />
      <polygon points="-40,-6 32,-6 44,0 32,6 -40,6" fill="#243d56" />
      <polygon
        points="-32,-6 -4,-6 -4,-22 -32,-22"
        fill="#2c4a66"
        stroke="#1e3850"
        stroke-width="0.4"
      />
      <rect
        x="-30"
        y="-18"
        width="24"
        height="4"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.9"
      />
      <rect
        x="-30"
        y="-12"
        width="24"
        height="3"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.3"
        opacity="0.6"
      />
      <polygon
        points="-2,-6 20,-6 20,-22 -2,-22"
        fill="#2e4e6c"
        stroke="#1e3850"
        stroke-width="0.4"
      />
      <line
        x1="10"
        y1="-22"
        x2="10"
        y2="-44"
        stroke="#4a7a9b"
        stroke-width="1.2"
        opacity="0.9"
      />
      <circle cx="10" cy="-44" r="1.5" fill="#2af" opacity="0.9" />
      <ellipse
        cx="10"
        cy="-44"
        rx="14"
        ry="6"
        fill="none"
        stroke="#2af"
        stroke-width="1"
        opacity="0.5"
      />
      <ellipse
        cx="10"
        cy="-44"
        rx="8"
        ry="3.5"
        fill="none"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.4"
      />
      <rect
        x="26"
        y="-6"
        width="6"
        height="6"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.8"
      />
      <rect
        x="33"
        y="-6"
        width="6"
        height="6"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.8"
      />
      <text
        x="10"
        y="-17"
        font-size="5"
        fill="#2af"
        opacity="0.7"
        text-anchor="middle"
        font-family="monospace"
      >
        01010
      </text>
      <text
        x="10"
        y="-10"
        font-size="5"
        fill="#2af"
        opacity="0.5"
        text-anchor="middle"
        font-family="monospace"
      >
        11001
      </text>
      <line
        x1="-50"
        y1="22"
        x2="56"
        y2="22"
        stroke="#2af"
        stroke-width="0.6"
        opacity="0.35"
      />
      <circle cx="54" cy="7" r="1.4" fill="#2af" opacity="0.9" />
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
