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
      <linearGradient id="bs-comic-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="40%" stop-color="#0284c7" />
        <stop offset="100%" stop-color="#0c2340" />
      </linearGradient>
      <linearGradient id="bs-comic-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>
      <linearGradient id="bs-comic-dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f1f38" />
        <stop offset="100%" stop-color="#060c18" />
      </linearGradient>

      <!-- Glow -->
      <filter id="bs-comic-glow" x="-20%" y="-20%" width="140%" height="140%">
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
    <ellipse cx="0" cy="40" rx="72" ry="10" fill="#040810" opacity="0.65" />

    <g filter="url(#bs-comic-glow)">
      <!-- ── LOWER HULL SHADOW (Dark Cell Plane) ── -->
      <polygon
        points="-68,12 54,12 74,24 54,36 -68,36"
        fill="url(#bs-comic-dark)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <!-- Comic Hatch Lines -->
      <line x1="-45" y1="18" x2="-32" y2="32" stroke="#060d17" stroke-width="1.8" />
      <line x1="-25" y1="18" x2="-12" y2="32" stroke="#060d17" stroke-width="1.8" />
      <line x1="-5" y1="18" x2="8" y2="32" stroke="#060d17" stroke-width="1.8" />
      <line x1="15" y1="18" x2="28" y2="32" stroke="#060d17" stroke-width="1.8" />
      <line x1="35" y1="18" x2="48" y2="32" stroke="#060d17" stroke-width="1.8" />

      <!-- ── MAIN UPPER HULL ── -->
      <polygon
        points="-68,-14 54,-14 74,0 54,12 -68,12"
        fill="url(#bs-comic-hull)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />

      <!-- Upper Deck Highlight Armor Plate -->
      <polygon
        points="-58,-9 56,-9 68,0 56,8 -58,8"
        fill="url(#bs-comic-top)"
        stroke="#060d17"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
      <line x1="-54" y1="-7" x2="52" y2="-7" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
      <line x1="53" y1="-7" x2="64" y2="0" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- ── CENTRAL COMMAND BRIDGE TOWER ── -->
      <polygon
        points="-12,-9 14,-9 14,-32 -12,-32"
        fill="url(#bs-comic-top)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <line x1="-10" y1="-30" x2="12" y2="-30" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- Cockpit Visor Strip -->
      <rect x="-8" y="-26" width="18" height="5" rx="1" fill="#38bdf8" stroke="#060d17" stroke-width="1.2" filter="drop-shadow(0 0 4px #38bdf8)" />
      <line x1="-6" y1="-24" x2="6" y2="-24" stroke="#ffffff" stroke-width="1" stroke-linecap="round" />

      <!-- Radar Antenna Mast -->
      <line x1="1" y1="-32" x2="1" y2="-48" stroke="#060d17" stroke-width="3" stroke-linecap="round" />
      <line x1="1" y1="-32" x2="1" y2="-48" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="1" cy="-48" r="3" fill="#38bdf8" stroke="#060d17" stroke-width="1.5" filter="drop-shadow(0 0 4px #38bdf8)" />

      <!-- ── FORWARD TWIN NAVAL CANNONS ── -->
      <polygon
        points="22,-8 48,-8 52,-1 48,6 22,6 18,-1"
        fill="url(#bs-comic-top)"
        stroke="#060d17"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <line x1="24" y1="-6" x2="46" y2="-6" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
      
      <!-- Twin Heavy Long Barrels -->
      <line x1="46" y1="-4" x2="76" y2="-4" stroke="#060d17" stroke-width="3.5" stroke-linecap="round" />
      <line x1="46" y1="-4" x2="74" y2="-4" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" />
      <line x1="46" y1="2" x2="76" y2="2" stroke="#060d17" stroke-width="3.5" stroke-linecap="round" />
      <line x1="46" y1="2" x2="74" y2="2" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" />
      <circle cx="76" cy="-4" r="1.8" fill="#67e8f9" filter="drop-shadow(0 0 3px #38bdf8)" />
      <circle cx="76" cy="2" r="1.8" fill="#67e8f9" filter="drop-shadow(0 0 3px #38bdf8)" />

      <!-- ── AFT REAR TURRET ── -->
      <polygon
        points="-52,-7 -26,-7 -22,-1 -26,5 -52,5 -56,-1"
        fill="url(#bs-comic-top)"
        stroke="#060d17"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <line x1="-50" y1="-5" x2="-28" y2="-5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
      <line x1="-54" y1="-1" x2="-76" y2="-1" stroke="#060d17" stroke-width="3.5" stroke-linecap="round" />
      <line x1="-54" y1="-1" x2="-74" y2="-1" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" />
      <circle cx="-76" cy="-1" r="1.8" fill="#67e8f9" filter="drop-shadow(0 0 3px #38bdf8)" />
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
