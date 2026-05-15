<div class="unit-sprite" aria-label="Slag Covenant battleship ally">
<svg width="160" height="110" viewBox="-80 -55 160 110">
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
          <linearGradient id="bsHull" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2a1a08" />
            <stop offset="100%" stop-color="#180e04" />
          </linearGradient>
        </defs>
        <ellipse cx="0" cy="42" rx="70" ry="8" fill="#0a1840" opacity="0.45" />
        <g filter="url(#ally-glow)">
          <!-- Ram prow hull — stepped plates -->
          <polygon points="-68,-14 55,-14 78,0 55,14 -68,14" fill="url(#bsHull)" stroke="#3a1e08" stroke-width="0.9" />
          <polygon points="-68,14 55,14 78,24 55,34 -68,34" fill="#120a02" fill-opacity="1" stroke="#2a1408" stroke-width="0.7" />
          <polygon points="55,14 78,0 84,10 78,24 55,34" fill="#0e0802" />
          <polygon points="-68,-14 -68,14 -68,34 -74,30 -72,8 -74,-12" fill="#0e0802" />
          <polygon points="-68,34 55,34 78,42 55,44 -68,44" fill="#0a0602" />
          <!-- Ram prow stepped plate — new geometry -->
          <polygon points="40,-14 70,-6 78,0 70,6 40,14 50,0" fill="#2a1808" stroke="#c85a00" stroke-width="0.8" />
          <path d="M50,-8 L70,-4 L72,0 L70,4 L50,8" stroke="#f0a020" stroke-width="0.6" fill="none" opacity="0.7" />
          <!-- Hexagonal iron keep command fortress -->
          <polygon points="-10,-14 10,-14 18,-22 10,-30 -10,-30 -18,-22" fill="#2e1e0a" stroke="#c85a00" stroke-width="1" />
          <polygon points="-8,-16 8,-16 14,-22 8,-28 -8,-28 -14,-22" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.5" />
          <!-- Forge-core node center of keep -->
          <circle cx="0" cy="-22" r="5" fill="#1a0e04" stroke="#f0a020" stroke-width="1.4" />
          <circle cx="0" cy="-22" r="2.5" fill="#f0a020" opacity="0.95" />
          <!-- Keep mast -->
          <line x1="0" y1="-30" x2="0" y2="-50" stroke="#5a3010" stroke-width="1.6" opacity="0.9" />
          <line x1="0" y1="-50" x2="-14" y2="-44" stroke="#c85a00" stroke-width="0.9" opacity="0.7" />
          <line x1="0" y1="-50" x2="14" y2="-44" stroke="#c85a00" stroke-width="0.9" opacity="0.7" />
          <circle cx="0" cy="-50" r="2" fill="#f0a020" opacity="0.9" />
          <!-- Magma fractures on keep -->
          <path d="M-10,-15 L-6,-20 L-10,-26" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.8" />
          <path d="M10,-15 L14,-20 L10,-27" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.8" />
          <!-- Left siege turret — raised molten-bore platform -->
          <polygon points="-58,-6 -38,-6 -34,0 -38,6 -58,6 -62,0" fill="#261406" stroke="#c85a00" stroke-width="0.8" />
          <polygon points="-56,-4 -40,-4 -37,0 -40,4 -56,4 -59,0" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.4" />
          <!-- Left bore chambers -->
          <circle cx="-52" cy="-1" r="3" fill="#0e0802" stroke="#f0a020" stroke-width="0.8" />
          <circle cx="-52" cy="-1" r="1.5" fill="#c85a00" opacity="0.8" />
          <!-- Left gun barrel -->
          <line x1="-50" y1="-2" x2="-14" y2="-2" stroke="#0e0802" stroke-width="5" stroke-linecap="round" />
          <line x1="-50" y1="-2" x2="-14" y2="-2" stroke="#2a1808" stroke-width="2.5" stroke-linecap="round" />
          <line x1="-46" y1="2" x2="-14" y2="2" stroke="#2a1808" stroke-width="2" stroke-linecap="round" />
          <!-- Right siege turret -->
          <polygon points="38,-6 58,-6 62,0 58,6 38,6" fill="#261406" stroke="#c85a00" stroke-width="0.8" />
          <polygon points="40,-4 56,-4 59,0 56,4 40,4" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.4" />
          <circle cx="52" cy="-1" r="3" fill="#0e0802" stroke="#f0a020" stroke-width="0.8" />
          <circle cx="52" cy="-1" r="1.5" fill="#c85a00" opacity="0.8" />
          <!-- Right gun barrels -->
          <line x1="50" y1="-2" x2="82" y2="-2" stroke="#0e0802" stroke-width="5" stroke-linecap="round" />
          <line x1="50" y1="-2" x2="82" y2="-2" stroke="#2a1808" stroke-width="2.5" stroke-linecap="round" />
          <line x1="46" y1="2" x2="80" y2="2" stroke="#2a1808" stroke-width="2" stroke-linecap="round" />
          <!-- Stern exhaust shelf with 3 vents -->
          <rect x="-68" y="26" width="100" height="8" rx="1" fill="#1e1006" stroke="#3a1e08" stroke-width="0.5" />
          <ellipse cx="-52" cy="30" rx="5" ry="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-52" cy="30" r="2" fill="#c85a00" opacity="0.7" />
          <ellipse cx="-28" cy="30" rx="5" ry="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-28" cy="30" r="2" fill="#c85a00" opacity="0.7" />
          <ellipse cx="-4" cy="30" rx="5" ry="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-4" cy="30" r="2" fill="#c85a00" opacity="0.7" />
          <!-- Hull seam magma cracks -->
          <path d="M-30,-12 L-22,0 L-28,8" stroke="#c85a00" stroke-width="0.9" fill="none" opacity="0.7" />
          <path d="M16,-12 L22,0 L18,10" stroke="#c85a00" stroke-width="0.7" fill="none" opacity="0.6" />
          <!-- Waterline forge band -->
          <line x1="-68" y1="34" x2="78" y2="34" stroke="#f0a020" stroke-width="0.6" opacity="0.45" />
          <circle cx="76" cy="10" r="1.8" fill="#c85a00" opacity="0.9" />
          <circle cx="-66" cy="22" r="1.5" fill="#f0a020" opacity="0.7" />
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
