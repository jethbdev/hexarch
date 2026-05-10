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
  aria-label="Hovercraft enemy"
>
  <svg width={size} height={size} viewBox="-75 -50 150 100" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="38" rx="66" ry="9" fill="#1a0808" opacity="0.4" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <ellipse
        cx="0"
        cy="24"
        rx="60"
        ry="14"
        fill="#243a28"
        stroke="#1e2e1c"
        stroke-width="0.7"
      />
      <ellipse
        cx="0"
        cy="24"
        rx="57"
        ry="12"
        fill="#1e3222"
        stroke="#162a18"
        stroke-width="0.4"
      />
      <ellipse
        cx="-40"
        cy="26"
        rx="14"
        ry="10"
        fill="#1c2c1e"
        stroke="#1e3222"
        stroke-width="0.5"
      />
      <ellipse
        cx="40"
        cy="26"
        rx="14"
        ry="10"
        fill="#1c2c1e"
        stroke="#1e3222"
        stroke-width="0.5"
      />
      <ellipse cx="-40" cy="26" rx="10" ry="7" fill="#0f1e12" />
      <ellipse cx="40" cy="26" rx="10" ry="7" fill="#0f1e12" />
      <ellipse cx="-40" cy="26" rx="5" ry="3.5" fill="#3a8a4a" opacity="0.5" />
      <ellipse cx="40" cy="26" rx="5" ry="3.5" fill="#3a8a4a" opacity="0.5" />
      <polygon
        points="-50,16 50,16 60,20 50,24 -50,24 -60,20"
        fill="#2e4a2e"
        stroke="#1e361e"
        stroke-width="0.5"
      />
      <rect
        x="-30"
        y="6"
        width="60"
        height="12"
        rx="2"
        fill="#32481e"
        stroke="#2a3c1e"
        stroke-width="0.5"
      />
      <rect
        x="-28"
        y="8"
        width="28"
        height="4"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.3"
        opacity="0.7"
      />
      <circle cx="-22" cy="10" r="0.9" fill="#2af" opacity="0.6" />
      <circle cx="-17" cy="10" r="0.9" fill="#2af" opacity="0.6" />
      <circle cx="-12" cy="10" r="0.9" fill="#2af" opacity="0.6" />
      <polygon
        points="-24,-2 -6,-2 -6,-16 -24,-16"
        fill="#3a5228"
        stroke="#2a3c1e"
        stroke-width="0.4"
      />
      <rect
        x="-22"
        y="-12"
        width="14"
        height="3"
        rx="0.5"
        fill="#0d1928"
        stroke="#2af"
        stroke-width="0.3"
        opacity="0.8"
      />
      <polygon
        points="-2,-2 20,-2 20,-16 -2,-16"
        fill="#32481e"
        stroke="#243618"
        stroke-width="0.4"
      />
      <line
        x1="10"
        y1="-16"
        x2="10"
        y2="-38"
        stroke="#4a7a9b"
        stroke-width="1.2"
        opacity="0.9"
      />
      <line x1="10" y1="-38" x2="0" y2="-34" stroke="#2af" stroke-width="0.7" opacity="0.6" />
      <line
        x1="10"
        y1="-38"
        x2="20"
        y2="-34"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.6"
      />
      <circle cx="10" cy="-38" r="1.5" fill="#2af" opacity="0.85" />
      <ellipse
        cx="10"
        cy="-38"
        rx="8"
        ry="4"
        fill="none"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.55"
      />
      <rect
        x="24"
        y="-2"
        width="8"
        height="8"
        rx="0.5"
        fill="#1e3014"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <rect
        x="34"
        y="-2"
        width="8"
        height="8"
        rx="0.5"
        fill="#1e3014"
        stroke="#2af"
        stroke-width="0.4"
        opacity="0.7"
      />
      <ellipse
        cx="-40"
        cy="34"
        rx="12"
        ry="4"
        fill="#1a3040"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.5"
      />
      <ellipse
        cx="40"
        cy="34"
        rx="12"
        ry="4"
        fill="#1a3040"
        stroke="#2af"
        stroke-width="0.5"
        opacity="0.5"
      />
      <circle cx="58" cy="18" r="1.4" fill="#2af" opacity="0.85" />
      <circle cx="-58" cy="22" r="1.2" fill="#2af" opacity="0.6" />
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
