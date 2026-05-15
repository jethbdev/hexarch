<div class="unit-sprite" aria-label="Emberclaw destroyer ally">
<svg width="150" height="115" viewBox="-75 -57 150 115" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="d-hull" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0d0d0f" />
              <stop offset="60%" stop-color="#1a0e08" />
              <stop offset="100%" stop-color="#0a0605" />
            </linearGradient>
            <filter id="d-crack">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <!-- shadow -->
          <ellipse cx="0" cy="40" rx="58" ry="7" fill="#0a1840" opacity="0.5" />
          <!-- ally group -->
          <g filter="url(#ally-glow)">
            <!-- main hull — wedge-like, lower-slung than base, pronounced forward rake -->
            <polygon points="-60,-5 20,-5 44,0 20,5 -60,5" fill="url(#d-hull)" stroke="#1a0800" stroke-width="0.7" />
            <!-- upper hull deck plate -->
            <polygon points="-58,5 20,5 44,10 20,16 -58,16" fill="#120a06" stroke="#1a0800" stroke-width="0.5" />
            <!-- bow claw-prow — replaces rectangular bow with hooked forward spike -->
            <polygon points="44,0 58,-6 66,0 58,6" fill="#1a0e06" stroke="#c45a00" stroke-width="0.8" />
            <polygon points="58,-6 72,-2 68,0 66,0" fill="#3d1a00" />
            <polygon points="58,6 72,2 68,0 66,0" fill="#3d1a00" />
            <!-- stern plate -->
            <polygon points="-60,-5 -60,5 -60,16 -66,13 -66,3 -66,-7" fill="#0d0805" />
            <!-- keel ridge / vertebral spine running the length -->
            <line x1="-58" y1="-5" x2="44" y2="-5" stroke="#3d1a00" stroke-width="1.8" stroke-dasharray="4,3" />
            <!-- magma seam crack lines on hull -->
            <path d="M-30,-2 L-10,0 L10,-2 L30,1 L44,0" fill="none" stroke="#c45a00" stroke-width="0.9" opacity="0.85" filter="url(#d-crack)" />
            <path d="M-20,8 L0,10 L20,8 L36,10" fill="none" stroke="#c45a00" stroke-width="0.7" opacity="0.6" filter="url(#d-crack)" />
            <!-- dorsal spine ridges — signature motif -->
            <polygon points="-40,-5 -36,-12 -32,-5" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="-20,-5 -16,-14 -12,-5" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="0,-5 4,-11 8,-5" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- dragon-skull command bridge — replaces rectangular bridge block -->
            <ellipse cx="-10" cy="-14" rx="14" ry="9" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.8" />
            <polygon points="-22,-14 -10,-22 2,-14" fill="#1a0806" stroke="#c45a00" stroke-width="0.6" />
            <!-- eye socket glow on bridge -->
            <ellipse cx="-14" cy="-16" rx="3.5" ry="2.5" fill="#0d0500" stroke="#ff8c00" stroke-width="0.7" />
            <ellipse cx="-14" cy="-16" rx="1.8" ry="1.2" fill="#ff8c00" opacity="0.8" filter="url(#d-crack)" />
            <!-- mast as bone spire -->
            <line x1="-10" y1="-22" x2="-10" y2="-46" stroke="#3d1a00" stroke-width="1.4" />
            <polygon points="-14,-46 -10,-52 -6,-46" fill="#3d1a00" stroke="#c45a00" stroke-width="0.5" />
            <!-- antenna arms -->
            <line x1="-10" y1="-46" x2="-22" y2="-41" stroke="#c45a00" stroke-width="0.8" opacity="0.7" />
            <line x1="-10" y1="-46" x2="2" y2="-41" stroke="#c45a00" stroke-width="0.8" opacity="0.7" />
            <!-- forward gun as fang-barrel -->
            <polygon points="18,-5 34,-5 40,-2 34,0 18,0" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.5" />
            <line x1="34" y1="-3" x2="62" y2="-3" stroke="#0d0805" stroke-width="3.5" stroke-linecap="round" />
            <line x1="34" y1="-3" x2="62" y2="-3" stroke="#2a1200" stroke-width="1.8" stroke-linecap="round" />
            <!-- claw-fins at stern -->
            <polygon points="-60,5 -66,3 -72,12 -64,10" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="-60,16 -66,13 -72,22 -64,20" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <!-- side claw hooks -->
            <polygon points="10,5 18,16 14,20 8,12" fill="#1a0806" stroke="#c45a00" stroke-width="0.5" />
            <!-- ember lights -->
            <circle cx="62" cy="0" r="1.8" fill="#ff8c00" opacity="0.9" filter="url(#d-crack)" />
            <circle cx="-58" cy="10" r="1.4" fill="#c45a00" opacity="0.7" />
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
