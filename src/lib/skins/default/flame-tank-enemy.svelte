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
  aria-label="Flame tank enemy"
>
  <svg width={size} height={size} viewBox="-75 -52 150 105" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="38" rx="62" ry="8" fill="#1a0808" opacity="0.45" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <rect
        x="-56"
        y="2"
        width="112"
        height="26"
        rx="2"
        fill="#2a3c1e"
        stroke="#1e2e14"
        stroke-width="0.8"
      />
      <line
        x1="-56"
        y1="8"
        x2="56"
        y2="8"
        stroke="#162210"
        stroke-width="0.5"
        opacity="0.6"
      />
      <line
        x1="-56"
        y1="14"
        x2="56"
        y2="14"
        stroke="#162210"
        stroke-width="0.5"
        opacity="0.6"
      />
      <line
        x1="-56"
        y1="20"
        x2="56"
        y2="20"
        stroke="#162210"
        stroke-width="0.5"
        opacity="0.6"
      />
      <rect
        x="-42"
        y="-12"
        width="58"
        height="18"
        rx="2"
        fill="#32481e"
        stroke="#243618"
        stroke-width="0.6"
      />
      <ellipse
        cx="-6"
        cy="-18"
        rx="18"
        ry="13"
        fill="#28401a"
        stroke="#1e3014"
        stroke-width="0.7"
      />
      <circle cx="-6" cy="-18" r="11" fill="#223818" stroke="#1a2c12" stroke-width="0.5" />
      <circle cx="-6" cy="-18" r="4" fill="#162210" />
      <rect
        x="18"
        y="-10"
        width="10"
        height="18"
        rx="2"
        fill="#3a2a0e"
        stroke="#5a3a0a"
        stroke-width="0.7"
      />
      <rect
        x="20"
        y="-8"
        width="6"
        height="3"
        rx="0.5"
        fill="#2a1e08"
        stroke="#4a3008"
        stroke-width="0.4"
      />
      <rect
        x="20"
        y="-3"
        width="6"
        height="3"
        rx="0.5"
        fill="#2a1e08"
        stroke="#4a3008"
        stroke-width="0.4"
      />
      <rect
        x="20"
        y="2"
        width="6"
        height="3"
        rx="0.5"
        fill="#2a1e08"
        stroke="#4a3008"
        stroke-width="0.4"
      />
      <line
        x1="10"
        y1="-20"
        x2="70"
        y2="-24"
        stroke="#1a2810"
        stroke-width="9"
        stroke-linecap="round"
      />
      <line
        x1="10"
        y1="-20"
        x2="70"
        y2="-24"
        stroke="#3a5020"
        stroke-width="5.5"
        stroke-linecap="round"
      />
      <line
        x1="10"
        y1="-20"
        x2="69"
        y2="-24"
        stroke="#2a3c14"
        stroke-width="3"
        stroke-linecap="round"
      />
      <rect
        x="62"
        y="-29"
        width="12"
        height="10"
        rx="2"
        fill="#4a3010"
        stroke="#6a4a0e"
        stroke-width="0.8"
      />
      <circle cx="68" cy="-24" r="3" fill="#5a3a0a" stroke="#8a5a10" stroke-width="0.7" />
      <ellipse cx="80" cy="-26" rx="8" ry="5" fill="#8a3a00" opacity="0.7" />
      <ellipse cx="86" cy="-25" rx="6" ry="4" fill="#b05000" opacity="0.6" />
      <ellipse cx="91" cy="-23" rx="5" ry="3.5" fill="#d06800" opacity="0.55" />
      <ellipse cx="96" cy="-21" rx="4" ry="3" fill="#e08000" opacity="0.45" />
      <ellipse cx="82" cy="-30" rx="4" ry="3" fill="#c05000" opacity="0.5" />
      <ellipse cx="88" cy="-32" rx="3" ry="2.5" fill="#e07000" opacity="0.4" />
      <circle cx="-50" cy="15" r="10" fill="#1a2610" stroke="#243618" stroke-width="0.6" />
      <circle cx="-50" cy="15" r="6" fill="#121c0c" />
      <circle cx="-50" cy="15" r="2" fill="#0c1408" />
      <circle cx="-14" cy="15" r="10" fill="#1a2610" stroke="#243618" stroke-width="0.6" />
      <circle cx="-14" cy="15" r="6" fill="#121c0c" />
      <circle cx="-14" cy="15" r="2" fill="#0c1408" />
      <circle cx="22" cy="15" r="10" fill="#1a2610" stroke="#243618" stroke-width="0.6" />
      <circle cx="22" cy="15" r="6" fill="#121c0c" />
      <circle cx="22" cy="15" r="2" fill="#0c1408" />
      <circle cx="50" cy="15" r="10" fill="#1a2610" stroke="#243618" stroke-width="0.6" />
      <circle cx="50" cy="15" r="6" fill="#121c0c" />
      <circle cx="50" cy="15" r="2" fill="#0c1408" />
      <line x1="-56" y1="-8" x2="-56" y2="28" stroke="#1e2c14" stroke-width="3.5" />
      <line x1="56" y1="-4" x2="56" y2="28" stroke="#1e2c14" stroke-width="3.5" />
      <rect
        x="-40"
        y="-10"
        width="12"
        height="6"
        rx="0.5"
        fill="#1e2c14"
        stroke="#e08000"
        stroke-width="0.4"
        opacity="0.7"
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
