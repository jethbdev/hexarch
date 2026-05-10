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
  aria-label="Mine layer enemy"
>
  <svg width={size} height={size} viewBox="-70 -50 140 100" xmlns="http://www.w3.org/2000/svg">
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
    <ellipse cx="0" cy="36" rx="58" ry="7" fill="#1a0808" opacity="0.4" />
    <g filter="url(#enemy-glow)" transform="scale(-1,1)">
      <polygon
        points="-54,-8 42,-8 60,0 42,8 -54,8"
        fill="#1c3248"
        stroke="#0e1f30"
        stroke-width="0.6"
      />
      <polygon
        points="-54,8 42,8 60,16 42,22 -54,22"
        fill="#132436"
        stroke="#0e1f30"
        stroke-width="0.5"
      />
      <polygon points="42,8 60,0 64,8 60,16 42,22" fill="#0d1c2c" />
      <polygon points="-54,-8 -54,8 -54,22 -58,20 -58,5 -58,-10" fill="#0d1c2c" />
      <polygon points="-54,22 42,22 60,28 42,30 -54,30" fill="#0f1e2e" />
      <polygon points="-44,-6 36,-6 48,0 36,6 -44,6" fill="#243d56" />
      <polygon
        points="-36,-6 -10,-6 -10,-18 -36,-18"
        fill="#2c4a66"
        stroke="#1e3850"
        stroke-width="0.4"
      />
      <line
        x1="-16"
        y1="-18"
        x2="-16"
        y2="-38"
        stroke="#4a7a9b"
        stroke-width="1.2"
        opacity="0.9"
      />
      <circle cx="-16" cy="-38" r="1.5" fill="#2af" opacity="0.9" />
      <rect
        x="-54"
        y="8"
        width="96"
        height="14"
        rx="1"
        fill="#0f1c2c"
        stroke="#162636"
        stroke-width="0.4"
      />
      <circle
        cx="-38"
        cy="15"
        r="5"
        fill="#1a2a3c"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.8"
      />
      <line
        x1="-38"
        y1="10"
        x2="-38"
        y2="12"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line
        x1="-38"
        y1="18"
        x2="-38"
        y2="20"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line
        x1="-43"
        y1="15"
        x2="-41"
        y2="15"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line
        x1="-35"
        y1="15"
        x2="-33"
        y2="15"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <circle
        cx="-10"
        cy="15"
        r="5"
        fill="#1a2a3c"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.8"
      />
      <line
        x1="-10"
        y1="10"
        x2="-10"
        y2="12"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line
        x1="-10"
        y1="18"
        x2="-10"
        y2="20"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line
        x1="-15"
        y1="15"
        x2="-13"
        y2="15"
        stroke="#2af"
        stroke-width="0.8"
        opacity="0.7"
      />
      <line x1="-7" y1="15" x2="-5" y2="15" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <circle
        cx="18"
        cy="15"
        r="5"
        fill="#1a2a3c"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.8"
      />
      <line x1="18" y1="10" x2="18" y2="12" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line x1="18" y1="18" x2="18" y2="20" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line x1="13" y1="15" x2="15" y2="15" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line x1="21" y1="15" x2="23" y2="15" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <circle
        cx="46"
        cy="15"
        r="5"
        fill="#1a2a3c"
        stroke="#2af"
        stroke-width="0.7"
        opacity="0.8"
      />
      <line x1="46" y1="10" x2="46" y2="12" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line x1="46" y1="18" x2="46" y2="20" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line x1="41" y1="15" x2="43" y2="15" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line x1="49" y1="15" x2="51" y2="15" stroke="#2af" stroke-width="0.8" opacity="0.7" />
      <line
        x1="-54"
        y1="22"
        x2="60"
        y2="22"
        stroke="#2af"
        stroke-width="0.6"
        opacity="0.35"
      />
      <circle cx="58" cy="7" r="1.4" fill="#2af" opacity="0.9" />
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
