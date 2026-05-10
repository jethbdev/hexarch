<script lang="ts">
  interface Props {
    faction?: 'blue' | 'red';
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
    faction = 'blue',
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

  const color = $derived(faction === 'blue' ? '#3b82f6' : '#ff3355');
  const darkColor = $derived(faction === 'blue' ? '#1d4ed8' : '#cc2244');
</script>

<div
  class="unit-skin"
  class:critical
  class:selected
  style:opacity={stealthed ? 0.35 : 1}
  style:filter={disabled ? 'grayscale(0.8)' : 'none'}
  style:--select-shadow={faction === 'blue' ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255, 51, 85, 0.5)'}
  aria-label="Banner"
>
  <svg width={size} height={size} viewBox="-70 -55 140 110" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="38" rx="54" ry="7" fill="#0a1840" opacity="0.4" />
    <g filter={faction === 'blue' ? 'url(#ally-glow)' : 'url(#enemy-glow)'}>
      <polygon
        points="-50,-7 34,-7 50,0 34,7 -50,7"
        fill="#1c3248"
        stroke="#0e1f30"
        stroke-width="0.6"
      />
      <polygon
        points="-50,7 34,7 50,13 34,19 -50,19"
        fill="#132436"
        stroke="#0e1f30"
        stroke-width="0.6"
      />
      <polygon points="34,7 50,0 53,6 50,13 34,19" fill="#0d1c2c" />
      <polygon points="-50,-7 -50,7 -50,19 -53,17 -53,5 -53,-9" fill="#0d1c2c" />
      <polygon points="-50,19 34,19 50,25 34,27 -50,27" fill="#0f1e2e" />
      <polygon points="-36,-4 36,-4 46,0 36,4 -36,4" fill="#243d56" />
      <polygon
        points="-32,-4 -14,-4 -14,-16 -32,-16"
        fill="#2c4a66"
        stroke="#1e3850"
        stroke-width="0.4"
      />
      <rect
        x="-30"
        y="-12"
        width="14"
        height="3"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.9"
      />
      <circle cx="-26" cy="-10.5" r="0.9" fill="#2af" opacity="0.7" />
      <circle cx="-22" cy="-10.5" r="0.9" fill="#2af" opacity="0.7" />
      <ellipse
        cx="-23"
        cy="-16"
        rx="5"
        ry="3"
        fill="none"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line x1="-23" y1="-13" x2="-23" y2="-8" stroke="#4a7a9b" stroke-width="0.7" />
      <polygon
        points="-12,-4 10,-4 10,-18 -12,-18"
        fill="#2e4e6c"
        stroke="#1e3850"
        stroke-width="0.4"
      />
      <rect
        x="-11"
        y="-14"
        width="20"
        height="3.5"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.9"
      />
      <circle cx="-7" cy="-12.3" r="1" fill="#2af" opacity="0.8" />
      <circle cx="-3" cy="-12.3" r="1" fill="#2af" opacity="0.8" />
      <circle cx="1" cy="-12.3" r="1" fill="#2af" opacity="0.8" />
      <circle cx="5" cy="-12.3" r="1" fill="#2af" opacity="0.8" />
      <line
        x1="0"
        y1="-18"
        x2="0"
        y2="-44"
        stroke="#4a7a9b"
        stroke-width="1.2"
        opacity="0.9"
      />
      <line
        x1="0"
        y1="-44"
        x2="-10"
        y2="-40"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.7"
      />
      <line x1="0" y1="-44" x2="10" y2="-40" stroke="#2af" stroke-width="0.7" opacity="0.7" />
      <circle cx="0" cy="-44" r="1.5" fill="#2af" opacity="0.9" />
      <ellipse
        cx="27"
        cy="-1.5"
        rx="7"
        ry="4.5"
        fill="#1e3450"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <polygon
        points="20,-4 34,-4 34,-13 20,-13"
        fill="#2e4a64"
        stroke="#1e3850"
        stroke-width="0.4"
      />
      <line
        x1="32"
        y1="-7"
        x2="56"
        y2="-7"
        stroke="#0a1520"
        stroke-width="3"
        stroke-linecap="round"
      />
      <line
        x1="32"
        y1="-7"
        x2="56"
        y2="-7"
        stroke="#243d55"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <line
        x1="32"
        y1="-4"
        x2="54"
        y2="-4"
        stroke="#0a1520"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="32"
        y1="-4"
        x2="54"
        y2="-4"
        stroke="#243d55"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <line
        x1="-50"
        y1="19"
        x2="50"
        y2="19"
        stroke="#2af"
        stroke-width="0.6"
        opacity="0.35"
      />
      <circle cx="48" cy="8" r="1.4" fill="#2af" opacity="0.9" />
      <circle cx="-48" cy="13" r="1.2" fill="#2af" opacity="0.65" />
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
    filter: drop-shadow(0 0 4px var(--select-shadow));
  }
  @keyframes critical-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
</style>
