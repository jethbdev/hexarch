<div class="unit-sprite" aria-label="Void Rift tank ally">
<svg width="130" height="100" viewBox="-65 -50 130 100">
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
              <linearGradient id="vr-tank-hull" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#0e0428" />
                <stop offset="100%" stop-color="#1c0840" />
              </linearGradient>
              <filter id="vr-tk-glow">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <ellipse cx="0" cy="36" rx="56" ry="8" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Chassis rhombus — flat diamond profile -->
              <polygon points="-56,4 -46,22 46,22 56,4 46,-12 -46,-12" fill="url(#vr-tank-hull)" stroke="#2a0858" stroke-width="0.7" />
              <!-- Chassis top shear plane -->
              <polygon points="-46,-12 46,-12 52,0 46,10 -46,10 -52,0" fill="#18063a" stroke="#3a0a80" stroke-width="0.5" />
              <!-- Shard-track plates — port -->
              <polygon points="-56,4 -58,20 -46,22 -44,8" fill="#120430" stroke="#5010a0" stroke-width="0.5" />
              <line x1="-58" y1="8" x2="-44" y2="10" stroke="#7020c0" stroke-width="0.4" opacity="0.6" />
              <line x1="-58" y1="13" x2="-44" y2="14" stroke="#7020c0" stroke-width="0.4" opacity="0.6" />
              <line x1="-58" y1="18" x2="-44" y2="18" stroke="#7020c0" stroke-width="0.4" opacity="0.6" />
              <!-- Shard-track plates — starboard -->
              <polygon points="56,4 58,20 46,22 44,8" fill="#120430" stroke="#5010a0" stroke-width="0.5" />
              <line x1="58" y1="8" x2="44" y2="10" stroke="#7020c0" stroke-width="0.4" opacity="0.6" />
              <line x1="58" y1="13" x2="44" y2="14" stroke="#7020c0" stroke-width="0.4" opacity="0.6" />
              <line x1="58" y1="18" x2="44" y2="18" stroke="#7020c0" stroke-width="0.4" opacity="0.6" />
              <!-- Hexagonal crystal turret dome -->
              <polygon points="-16,-12 -20,-22 -10,-30 4,-30 14,-22 16,-12 4,-8 -10,-8" fill="#1e0848" stroke="#8030d0" stroke-width="0.8" />
              <!-- Turret inner facets -->
              <polygon points="-12,-14 -14,-22 -6,-28 6,-28 12,-22 12,-14 6,-10 -6,-10" fill="#150638" stroke="#6020b0" stroke-width="0.4" opacity="0.7" />
              <!-- Void-beam projector — elongated shard forward -->
              <polygon points="14,-22 16,-18 52,-21 48,-25" fill="#0e0628" stroke="#9030e0" stroke-width="0.7" />
              <polygon points="48,-25 52,-21 56,-23 54,-26" fill="#180640" stroke="#c060ff" stroke-width="0.5" />
              <!-- Projector tip glow -->
              <circle cx="55" cy="-24" r="2" fill="#e080ff" opacity="0.9" filter="url(#vr-tk-glow)" style="animation:rift-pulse 1.6s ease-in-out infinite" />
              <!-- Dorsal stabilizer fins — rear -->
              <polygon points="-28,-12 -22,-12 -20,-38 -30,-28" fill="#160640" stroke="#6020c0" stroke-width="0.7" />
              <polygon points="-40,-12 -34,-12 -32,-32 -42,-24" fill="#120430" stroke="#5010b0" stroke-width="0.6" />
              <!-- Fin glow veins -->
              <line x1="-26" y1="-12" x2="-21" y2="-36" stroke="#a040e0" stroke-width="0.7" opacity="0.7" filter="url(#vr-tk-glow)" />
              <line x1="-38" y1="-12" x2="-33" y2="-30" stroke="#8020c0" stroke-width="0.6" opacity="0.6" filter="url(#vr-tk-glow)" />
              <!-- Hull fracture veins -->
              <line x1="-30" y1="-8" x2="0" y2="-4" stroke="#7020c0" stroke-width="0.5" opacity="0.5" filter="url(#vr-tk-glow)" />
              <line x1="0" y1="-4" x2="32" y2="-10" stroke="#6020b0" stroke-width="0.5" opacity="0.5" filter="url(#vr-tk-glow)" />
              <!-- Turret rift aperture -->
              <ellipse cx="-2" cy="-20" rx="4" ry="4" fill="#0a0320" stroke="#c060ff" stroke-width="0.7" style="animation:rift-pulse 2s ease-in-out infinite" />
              <circle cx="-2" cy="-20" r="1.5" fill="#e080ff" opacity="0.7" />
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
