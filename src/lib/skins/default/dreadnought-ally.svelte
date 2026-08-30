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
  <svg width={size} height={size} viewBox="-90 -60 180 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Comic Gradients -->
      <linearGradient id="dn-comic-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="35%" stop-color="#0284c7" />
        <stop offset="100%" stop-color="#0c2340" />
      </linearGradient>
      <linearGradient id="dn-comic-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>
      <linearGradient id="dn-comic-dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f1f38" />
        <stop offset="100%" stop-color="#060c18" />
      </linearGradient>

      <!-- Glow -->
      <filter id="dn-comic-glow" x="-20%" y="-20%" width="140%" height="140%">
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
    <ellipse cx="0" cy="46" rx="84" ry="12" fill="#040810" opacity="0.65" />

    <g filter="url(#dn-comic-glow)">
      <!-- ── LOWER HULL SHADOW (Dark Cell Plane) ── -->
      <polygon
        points="-78,14 60,14 84,28 60,42 -78,42"
        fill="url(#dn-comic-dark)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <!-- Comic Hatch Lines on Lower Shadow Hull -->
      <line x1="-50" y1="22" x2="-35" y2="38" stroke="#060d17" stroke-width="1.8" />
      <line x1="-30" y1="22" x2="-15" y2="38" stroke="#060d17" stroke-width="1.8" />
      <line x1="-10" y1="22" x2="5" y2="38" stroke="#060d17" stroke-width="1.8" />
      <line x1="10" y1="22" x2="25" y2="38" stroke="#060d17" stroke-width="1.8" />
      <line x1="30" y1="22" x2="45" y2="38" stroke="#060d17" stroke-width="1.8" />

      <!-- ── MAIN HULL (Vibrant Midtone with Heavy Inking) ── -->
      <polygon
        points="-78,-16 60,-16 84,0 60,14 -78,14"
        fill="url(#dn-comic-hull)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />

      <!-- ── UPPER DECK ARMOR (Bright Highlight Plate) ── -->
      <polygon
        points="-70,-11 64,-11 76,0 64,10 -70,10"
        fill="url(#dn-comic-top)"
        stroke="#060d17"
        stroke-width="2"
        stroke-linejoin="round"
      />

      <!-- Specular Comic White Highlights on Hull Ridges -->
      <line x1="-66" y1="-9" x2="58" y2="-9" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
      <line x1="60" y1="-9" x2="72" y2="0" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- ── REAR SUPERSTRUCTURE BARRACKS ── -->
      <polygon
        points="-62,-10 -30,-10 -30,-30 -62,-30"
        fill="url(#dn-comic-top)"
        stroke="#060d17"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <!-- Specular Highlight on Rear House -->
      <line x1="-60" y1="-28" x2="-32" y2="-28" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />

      <!-- Glowing Cyan Reactor Vents -->
      <rect x="-58" y="-25" width="24" height="6" rx="1.5" fill="#021426" stroke="#060d17" stroke-width="1.5" />
      <circle cx="-52" cy="-22" r="1.8" fill="#38bdf8" filter="drop-shadow(0 0 3px #38bdf8)" />
      <circle cx="-46" cy="-22" r="1.8" fill="#38bdf8" filter="drop-shadow(0 0 3px #38bdf8)" />
      <circle cx="-40" cy="-22" r="1.8" fill="#38bdf8" filter="drop-shadow(0 0 3px #38bdf8)" />

      <!-- ── MAIN COMMAND BRIDGE (CENTER TOWER) ── -->
      <polygon
        points="-18,-10 18,-10 18,-34 -18,-34"
        fill="url(#dn-comic-top)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <line x1="-16" y1="-32" x2="16" y2="-32" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- Tier 2 Bridge Level -->
      <rect x="-14" y="-30" width="28" height="12" rx="1.5" fill="url(#dn-comic-hull)" stroke="#060d17" stroke-width="1.8" />
      <!-- Cyan Comic Panoramic Cockpit Visor -->
      <rect x="-11" y="-28" width="22" height="5" rx="1" fill="#38bdf8" stroke="#060d17" stroke-width="1.2" filter="drop-shadow(0 0 4px #38bdf8)" />
      <line x1="-9" y1="-26" x2="7" y2="-26" stroke="#ffffff" stroke-width="1" stroke-linecap="round" />

      <!-- Heavy Radar & Comms Mast -->
      <line x1="0" y1="-34" x2="0" y2="-52" stroke="#060d17" stroke-width="3" stroke-linecap="round" />
      <line x1="0" y1="-34" x2="0" y2="-52" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="0" cy="-52" r="3.5" fill="#38bdf8" stroke="#060d17" stroke-width="1.8" filter="drop-shadow(0 0 4px #38bdf8)" />
      <line x1="-8" y1="-44" x2="8" y2="-44" stroke="#060d17" stroke-width="2" stroke-linecap="round" />

      <!-- ── FORWARD DUAL HEAVY SIEGE TURRETS ── -->
      <!-- Forward Turret 1 (Base & Barrels) -->
      <polygon
        points="24,-10 52,-10 56,-2 52,6 24,6 20,-2"
        fill="url(#dn-comic-top)"
        stroke="#060d17"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <line x1="26" y1="-8" x2="50" y2="-8" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
      
      <!-- Dual Apocalypse Cannons -->
      <line x1="48" y1="-5" x2="82" y2="-5" stroke="#060d17" stroke-width="3.5" stroke-linecap="round" />
      <line x1="48" y1="-5" x2="80" y2="-5" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" />
      
      <line x1="48" y1="1" x2="82" y2="1" stroke="#060d17" stroke-width="3.5" stroke-linecap="round" />
      <line x1="48" y1="1" x2="80" y2="1" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" />

      <!-- Muzzle Glow Caps -->
      <circle cx="82" cy="-5" r="2" fill="#67e8f9" filter="drop-shadow(0 0 4px #38bdf8)" />
      <circle cx="82" cy="1" r="2" fill="#67e8f9" filter="drop-shadow(0 0 4px #38bdf8)" />

      <!-- ── AFT REAR TURRET ── -->
      <polygon
        points="-66,6 -44,6 -40,12 -44,18 -66,18 -70,12"
        fill="url(#dn-comic-hull)"
        stroke="#060d17"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <line x1="-42" y1="12" x2="-18" y2="12" stroke="#060d17" stroke-width="3" stroke-linecap="round" />
      <line x1="-42" y1="12" x2="-20" y2="12" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" />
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
