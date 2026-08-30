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
</script>

<div
  class="unit-skin"
  class:critical
  class:selected
  style:opacity={stealthed ? 0.35 : 1}
  style:filter={disabled ? 'grayscale(0.8)' : 'none'}
>
  <svg width={size} height={size} viewBox="-65 -45 130 90" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Comic Gradients -->
      <linearGradient id="dst-comic-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="40%" stop-color="#0284c7" />
        <stop offset="100%" stop-color="#0c2340" />
      </linearGradient>
      <linearGradient id="dst-comic-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>
      <linearGradient id="dst-comic-dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f1f38" />
        <stop offset="100%" stop-color="#060c18" />
      </linearGradient>

      <!-- Glow -->
      <filter id="dst-comic-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
        <feFlood flood-color="#38bdf8" flood-opacity="0.6" result="color" />
        <feComposite in="color" in2="blur" operator="in" result="glow" />
        <feMerge>
          <feMergeNode in="glow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- Comic Ground Cast Shadow -->
    <ellipse cx="0" cy="30" rx="55" ry="8" fill="#040810" opacity="0.65" />

    <g filter="url(#dst-comic-glow)">
      <!-- ── LOWER HULL SHADOW (Dark Cell Plane) ── -->
      <polygon
        points="-52,8 40,8 58,18 40,28 -52,28"
        fill="url(#dst-comic-dark)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <!-- Comic Hatch Lines -->
      <line x1="-36" y1="13" x2="-26" y2="24" stroke="#060d17" stroke-width="1.8" />
      <line x1="-18" y1="13" x2="-8" y2="24" stroke="#060d17" stroke-width="1.8" />
      <line x1="0" y1="13" x2="10" y2="24" stroke="#060d17" stroke-width="1.8" />
      <line x1="18" y1="13" x2="28" y2="24" stroke="#060d17" stroke-width="1.8" />

      <!-- ── MAIN HULL ── -->
      <polygon
        points="-52,-10 40,-10 58,0 40,8 -52,8"
        fill="url(#dst-comic-hull)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />

      <!-- Upper Deck Armor -->
      <polygon
        points="-44,-6 42,-6 50,0 42,6 -44,6"
        fill="url(#dst-comic-top)"
        stroke="#060d17"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
      <line x1="-42" y1="-4" x2="40" y2="-4" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />

      <!-- ── BRIDGE TOWER ── -->
      <polygon
        points="-10,-6 10,-6 10,-24 -10,-24"
        fill="url(#dst-comic-top)"
        stroke="#060d17"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <line x1="-8" y1="-22" x2="8" y2="-22" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
      <!-- Cockpit Visor -->
      <rect x="-6" y="-18" width="12" height="4" rx="1" fill="#38bdf8" stroke="#060d17" stroke-width="1" filter="drop-shadow(0 0 3px #38bdf8)" />

      <!-- High-Tech Sonar / Radar Mast -->
      <line x1="0" y1="-24" x2="0" y2="-38" stroke="#060d17" stroke-width="2.5" stroke-linecap="round" />
      <line x1="0" y1="-24" x2="0" y2="-38" stroke="#7dd3fc" stroke-width="1.2" stroke-linecap="round" />
      <circle cx="0" cy="-38" r="2.5" fill="#38bdf8" stroke="#060d17" stroke-width="1.2" filter="drop-shadow(0 0 3px #38bdf8)" />

      <!-- ── FORWARD RAPID-FIRE GUN TURRET ── -->
      <polygon
        points="16,-5 36,-5 40,0 36,5 16,5 12,0"
        fill="url(#dst-comic-top)"
        stroke="#060d17"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
      <line x1="36" y1="0" x2="56" y2="0" stroke="#060d17" stroke-width="3" stroke-linecap="round" />
      <line x1="36" y1="0" x2="54" y2="0" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="56" cy="0" r="1.5" fill="#67e8f9" filter="drop-shadow(0 0 3px #38bdf8)" />
    </g>
  </svg>
</div>

<style>
  .unit-skin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
  }
  .unit-skin:hover {
    transform: scale(1.08) translateY(-2px);
  }
  .selected {
    filter: drop-shadow(0 0 12px #38bdf8);
  }
  .critical {
    animation: comicCritPulse 1s infinite alternate;
  }
  @keyframes comicCritPulse {
    0% { filter: drop-shadow(0 0 4px #ef4444); }
    100% { filter: drop-shadow(0 0 16px #ef4444); }
  }
</style>
