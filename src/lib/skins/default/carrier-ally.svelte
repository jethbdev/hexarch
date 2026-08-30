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
  <svg width={size} height={size} viewBox="-80 -55 160 110" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Comic Gradients -->
      <linearGradient id="cr-comic-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="40%" stop-color="#0284c7" />
        <stop offset="100%" stop-color="#0c2340" />
      </linearGradient>
      <linearGradient id="cr-comic-deck" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f1f38" />
        <stop offset="100%" stop-color="#060c18" />
      </linearGradient>
      <linearGradient id="cr-comic-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>

      <!-- Glow -->
      <filter id="cr-comic-glow" x="-20%" y="-20%" width="140%" height="140%">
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
    <ellipse cx="0" cy="40" rx="76" ry="11" fill="#040810" opacity="0.65" />

    <g filter="url(#cr-comic-glow)">
      <!-- ── LOWER HULL SHADOW (Dark Cell Plane) ── -->
      <polygon
        points="-72,12 56,12 76,24 56,38 -72,38"
        fill="url(#cr-comic-deck)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <!-- Comic Hatch Lines -->
      <line x1="-50" y1="20" x2="-36" y2="34" stroke="#060d17" stroke-width="1.8" />
      <line x1="-30" y1="20" x2="-16" y2="34" stroke="#060d17" stroke-width="1.8" />
      <line x1="-10" y1="20" x2="4" y2="34" stroke="#060d17" stroke-width="1.8" />
      <line x1="10" y1="20" x2="24" y2="34" stroke="#060d17" stroke-width="1.8" />
      <line x1="30" y1="20" x2="44" y2="34" stroke="#060d17" stroke-width="1.8" />

      <!-- ── MAIN HULL ── -->
      <polygon
        points="-72,-16 56,-16 76,0 56,12 -72,12"
        fill="url(#cr-comic-hull)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />

      <!-- ── ANGLED FLIGHT DECK (FLAT TOP RUNWAY) ── -->
      <polygon
        points="-68,-12 58,-12 70,0 58,8 -68,8"
        fill="url(#cr-comic-deck)"
        stroke="#060d17"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <!-- White Specular Flight Deck Lines -->
      <line x1="-60" y1="-2" x2="52" y2="-2" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 4" stroke-linecap="round" />
      <line x1="-62" y1="-10" x2="54" y2="-10" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />

      <!-- ── STARBOARD COMMAND ISLAND TOWER (TOP RIGHT) ── -->
      <polygon
        points="0,-12 36,-12 36,-34 0,-34"
        fill="url(#cr-comic-top)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <line x1="2" y1="-32" x2="34" y2="-32" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- Cockpit Visor -->
      <rect x="6" y="-28" width="24" height="6" rx="1.5" fill="#38bdf8" stroke="#060d17" stroke-width="1.2" filter="drop-shadow(0 0 4px #38bdf8)" />
      <line x1="8" y1="-25" x2="28" y2="-25" stroke="#ffffff" stroke-width="1" stroke-linecap="round" />

      <!-- Radar Dome & Antenna Array -->
      <line x1="28" y1="-34" x2="28" y2="-48" stroke="#060d17" stroke-width="3" stroke-linecap="round" />
      <line x1="28" y1="-34" x2="28" y2="-48" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="28" cy="-48" r="3.5" fill="#38bdf8" stroke="#060d17" stroke-width="1.5" filter="drop-shadow(0 0 4px #38bdf8)" />
      <ellipse cx="12" cy="-36" rx="6" ry="3" fill="#38bdf8" stroke="#060d17" stroke-width="1.5" />

      <!-- ── DRONE ESCORT JET READY ON RUNWAY ── -->
      <polygon
        points="-38,-2 -26,-2 -22,-6 -34,-6"
        fill="#38bdf8"
        stroke="#060d17"
        stroke-width="1.5"
        filter="drop-shadow(0 0 3px #38bdf8)"
      />
      <polygon
        points="-14,-2 -2,-2 2,-6 -10,-6"
        fill="#38bdf8"
        stroke="#060d17"
        stroke-width="1.5"
        filter="drop-shadow(0 0 3px #38bdf8)"
      />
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
