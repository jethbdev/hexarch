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
  <svg width={size} height={size} viewBox="-70 -45 140 90" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Comic Gradients -->
      <linearGradient id="sub-comic-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="35%" stop-color="#0284c7" />
        <stop offset="100%" stop-color="#081b33" />
      </linearGradient>
      <linearGradient id="sub-comic-dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0c203b" />
        <stop offset="100%" stop-color="#030812" />
      </linearGradient>
      <linearGradient id="sub-comic-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>

      <!-- Glow -->
      <filter id="sub-comic-glow" x="-20%" y="-20%" width="140%" height="140%">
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
    <ellipse cx="0" cy="30" rx="58" ry="9" fill="#040810" opacity="0.65" />

    <g filter="url(#sub-comic-glow)">
      <!-- ── LOWER HULL (Dark Stealth Plane) ── -->
      <polygon
        points="-56,6 44,6 60,16 44,26 -56,26"
        fill="url(#sub-comic-dark)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <!-- Hatch Lines -->
      <line x1="-38" y1="12" x2="-26" y2="22" stroke="#060d17" stroke-width="1.8" />
      <line x1="-18" y1="12" x2="-6" y2="22" stroke="#060d17" stroke-width="1.8" />
      <line x1="2" y1="12" x2="14" y2="22" stroke="#060d17" stroke-width="1.8" />
      <line x1="22" y1="12" x2="34" y2="22" stroke="#060d17" stroke-width="1.8" />

      <!-- ── UPPER HULL (Sleek Hydrodynamic Fuselage) ── -->
      <polygon
        points="-56,-8 44,-8 60,6 44,14 -56,14"
        fill="url(#sub-comic-hull)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <line x1="-52" y1="-6" x2="42" y2="-6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
      <line x1="43" y1="-6" x2="54" y2="4" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- ── CONNING TOWER / SAIL ── -->
      <polygon
        points="-8,-8 14,-8 14,-24 -8,-24"
        fill="url(#sub-comic-top)"
        stroke="#060d17"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <line x1="-6" y1="-22" x2="12" y2="-22" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

      <!-- Glowing Sonar Optic Visor -->
      <rect x="-4" y="-20" width="14" height="4" rx="1" fill="#38bdf8" stroke="#060d17" stroke-width="1.2" filter="drop-shadow(0 0 4px #38bdf8)" />

      <!-- Periscope & Snorkel Masts -->
      <line x1="2" y1="-24" x2="2" y2="-38" stroke="#060d17" stroke-width="2.8" stroke-linecap="round" />
      <line x1="2" y1="-24" x2="2" y2="-38" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="2" cy="-38" r="2.5" fill="#38bdf8" stroke="#060d17" stroke-width="1.2" filter="drop-shadow(0 0 3px #38bdf8)" />

      <line x1="8" y1="-24" x2="8" y2="-34" stroke="#060d17" stroke-width="2.2" stroke-linecap="round" />

      <!-- ── DIVE PLANES / HYDROFOIL FINS ── -->
      <polygon points="18,0 36,-4 36,4 18,8" fill="url(#sub-comic-top)" stroke="#060d17" stroke-width="2" />
      
      <!-- ── AFT PROPULSION / RUDDER FIN ── -->
      <polygon points="-56,-8 -66,-16 -66,0 -56,6" fill="url(#sub-comic-top)" stroke="#060d17" stroke-width="2" />
      <!-- Torpedo Tube Glow Port -->
      <circle cx="56" cy="6" r="2" fill="#67e8f9" filter="drop-shadow(0 0 4px #38bdf8)" />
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
