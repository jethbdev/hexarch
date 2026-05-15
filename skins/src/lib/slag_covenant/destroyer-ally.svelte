<div class="unit-sprite" aria-label="Slag Covenant destroyer ally">
<svg width="140" height="110" viewBox="-70 -55 140 110">
<defs>
    <filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
      <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color" />
      <feComposite in="color" in2="blur" operator="in" result="glow" />
      <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
      <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color" />
      <feComposite in="color" in2="blur" operator="in" result="glow" />
      <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
<defs>
          <linearGradient id="dHull" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2e1e0a" />
            <stop offset="100%" stop-color="#1a0e04" />
          </linearGradient>
        </defs>
        <ellipse cx="0" cy="38" rx="54" ry="6" fill="#0a1840" opacity="0.4" />
        <g filter="url(#ally-glow)">
          <!-- Main hull wedge — sharper prow, lower profile -->
          <polygon points="-55,-5 20,-5 55,0 20,5 -55,5" fill="url(#dHull)" stroke="#3a1e08" stroke-width="0.8" />
          <!-- Lower hull slab -->
          <polygon points="-55,5 20,5 55,10 20,16 -55,16" fill="#120a02" stroke="#2a1408" stroke-width="0.6" />
          <!-- Stern serration -->
          <polygon points="-55,-5 -55,5 -55,16 -60,13 -58,5 -60,-3" fill="#0e0802" />
          <polygon points="-55,16 20,16 38,20 20,22 -55,22" fill="#0e0802" />
          <!-- Forward-swept spire replacing bridge — angular not rectangular -->
          <polygon points="-10,-5 14,-5 18,-28 8,-32 -4,-28" fill="#2e1e0a" stroke="#c85a00" stroke-width="0.8" />
          <!-- Spire internal detail -->
          <polygon points="-6,-7 10,-7 13,-22 5,-26 -2,-22" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.4" />
          <!-- Forge-core node on spire -->
          <circle cx="4" cy="-20" r="4" fill="#1a0e04" stroke="#f0a020" stroke-width="1.2" />
          <circle cx="4" cy="-20" r="2" fill="#f0a020" opacity="0.9" />
          <!-- Magma fracture lines on spire -->
          <path d="M-2,-8 L2,-16 L8,-14 L12,-24" stroke="#c85a00" stroke-width="0.9" fill="none" opacity="0.8" />
          <!-- Mast from spire top -->
          <line x1="4" y1="-28" x2="4" y2="-48" stroke="#5a3010" stroke-width="1.2" opacity="0.9" />
          <line x1="4" y1="-48" x2="-8" y2="-43" stroke="#c85a00" stroke-width="0.7" opacity="0.7" />
          <line x1="4" y1="-48" x2="16" y2="-43" stroke="#c85a00" stroke-width="0.7" opacity="0.7" />
          <circle cx="4" cy="-48" r="1.5" fill="#f0a020" opacity="0.9" />
          <!-- Forward gun housing — angular not turret oval -->
          <polygon points="28,-5 48,-3 48,3 28,5 22,0" fill="#2a1808" stroke="#c85a00" stroke-width="0.6" />
          <!-- Gun barrel — angular with slag tip -->
          <line x1="40" y1="-1" x2="68" y2="-1" stroke="#1a0e04" stroke-width="3.5" stroke-linecap="round" />
          <line x1="40" y1="-1" x2="68" y2="-1" stroke="#3a2010" stroke-width="2" stroke-linecap="round" />
          <circle cx="68" cy="-1" r="1.8" fill="#f0a020" opacity="0.7" />
          <!-- Port magma-vent outrigger -->
          <polygon points="-20,-5 -8,-5 -8,-14 -20,-14" fill="#1e1006" stroke="#c85a00" stroke-width="0.7" />
          <path d="M-18,-5 L-14,-9 L-10,-5" stroke="#f0a020" stroke-width="0.7" fill="none" opacity="0.8" />
          <!-- Hull magma seam cracks -->
          <path d="M-40,-3 L-32,0 L-36,4" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.7" />
          <path d="M10,-4 L18,0 L14,3" stroke="#c85a00" stroke-width="0.6" fill="none" opacity="0.6" />
          <!-- Waterline rivet band -->
          <line x1="-55" y1="16" x2="55" y2="16" stroke="#f0a020" stroke-width="0.5" opacity="0.5" />
          <!-- Stern light -->
          <circle cx="-53" cy="10" r="1.2" fill="#f0a020" opacity="0.8" />
          <!-- Bow light -->
          <circle cx="52" cy="4" r="1.4" fill="#c85a00" opacity="0.9" />
        </g>
      </svg>
</div>

<style>
	.unit-sprite {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
