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
  <svg width={size} height={size} viewBox="-80 -55 160 110" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="40" rx="70" ry="9" fill="#1a0808" opacity="0.45" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <polygon
        points="-65,-12 52,-12 72,0 52,12 -65,12"
        fill="#1a2e46"
        stroke="#0e1f30"
        stroke-width="0.8"
      />
      <polygon
        points="-65,12 52,12 72,22 52,32 -65,32"
        fill="#0f1e30"
        stroke="#0e1f30"
        stroke-width="0.6"
      />
      <polygon points="52,12 72,0 76,10 72,22 52,32" fill="#0a1520" />
      <polygon points="-65,-12 -65,12 -65,32 -70,29 -70,8 -70,-14" fill="#0a1520" />
      <polygon points="-65,32 52,32 72,40 52,42 -65,42" fill="#0d1c2c" />
      <polygon points="-55,-8 55,-8 68,0 55,8 -55,8" fill="#223852" />
      <rect x="-50" y="-8" width="12" height="16" rx="1" fill="#1e3650" stroke="#162c42" />
      <rect x="-10" y="-8" width="16" height="16" rx="1" fill="#263f5c" stroke="#1e3850" />
      <rect x="-8" y="-13" width="10" height="5" rx="0.5" fill="#1e3650" stroke="#162c42" />
      <rect x="-7" y="-16" width="7" height="3" rx="0.5" fill="#0d1928" />
      <line
        x1="-3"
        y1="-16"
        x2="-3"
        y2="-44"
        stroke="#4a7a9b"
        stroke-width="1.5"
        opacity="0.9"
      />
      <line
        x1="-3"
        y1="-44"
        x2="-16"
        y2="-38"
        stroke="#2af"
        stroke-width="0.9"
        opacity="0.7"
      />
      <line
        x1="-3"
        y1="-44"
        x2="10"
        y2="-38"
        stroke="#2af"
        stroke-width="0.9"
        opacity="0.7"
      />
      <circle cx="-3" cy="-44" r="2" fill="#2af" opacity="0.9" />
      <ellipse
        cx="-45"
        cy="0"
        rx="12"
        ry="7"
        fill="#1a3040"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.7"
      />
      <polygon points="-57,-7 -33,-7 -33,-20 -57,-20" fill="#2e4e6c" />
      <line
        x1="-55"
        y1="-3"
        x2="-24"
        y2="-3"
        stroke="#0a1520"
        stroke-width="5"
        stroke-linecap="round"
      />
      <line
        x1="-55"
        y1="-3"
        x2="-24"
        y2="-3"
        stroke="#243d55"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="-55"
        y1="4"
        x2="-25"
        y2="4"
        stroke="#0a1520"
        stroke-width="4.5"
        stroke-linecap="round"
      />
      <line
        x1="-55"
        y1="4"
        x2="-25"
        y2="4"
        stroke="#243d55"
        stroke-width="2"
        stroke-linecap="round"
      />
      <ellipse
        cx="48"
        cy="0"
        rx="12"
        ry="7"
        fill="#1a3040"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.7"
      />
      <polygon points="36,-7 60,-7 60,-20 36,-20" fill="#2e4e6c" />
      <line
        x1="34"
        y1="-3"
        x2="76"
        y2="-3"
        stroke="#0a1520"
        stroke-width="5"
        stroke-linecap="round"
      />
      <line
        x1="34"
        y1="-3"
        x2="76"
        y2="-3"
        stroke="#243d55"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="34"
        y1="4"
        x2="74"
        y2="4"
        stroke="#0a1520"
        stroke-width="4.5"
        stroke-linecap="round"
      />
      <line
        x1="34"
        y1="4"
        x2="74"
        y2="4"
        stroke="#243d55"
        stroke-width="2"
        stroke-linecap="round"
      />
      <rect x="-6" y="-8" width="5" height="8" rx="0.5" fill="#1a2e42" stroke="#162636" />
      <rect x="2" y="-7" width="5" height="7" rx="0.5" fill="#142030" stroke="#162636" />
      <line
        x1="-65"
        y1="32"
        x2="72"
        y2="32"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.35"
      />
      <circle cx="70" cy="10" r="1.8" fill="#2af" opacity="0.9" />
      <circle cx="-64" cy="20" r="1.5" fill="#2af" opacity="0.65" />
      <rect
        x="-48"
        y="-7"
        width="8"
        height="7"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.8"
      />
      <circle cx="-46" cy="-3.5" r="0.9" fill="#2af" opacity="0.7" />
      <circle cx="-43" cy="-3.5" r="0.9" fill="#2af" opacity="0.7" />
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
