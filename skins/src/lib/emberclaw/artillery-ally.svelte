<div class="unit-sprite" aria-label="Emberclaw artillery ally">
<svg width="155" height="100" viewBox="-77 -50 155 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="art-glow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <ellipse cx="0" cy="36" rx="64" ry="8" fill="#0a1840" opacity="0.4" />
          <g filter="url(#ally-glow)">
            <!-- track chassis — longer than tank, stepped rear platform -->
            <rect x="-60" y="6" width="120" height="22" rx="1" fill="#0d0d0f" stroke="#1a0800" stroke-width="0.8" />
            <line x1="-60" y1="11" x2="60" y2="11" stroke="#1a0800" stroke-width="0.6" opacity="0.7" />
            <line x1="-60" y1="16" x2="60" y2="16" stroke="#1a0800" stroke-width="0.6" opacity="0.7" />
            <line x1="-60" y1="21" x2="60" y2="21" stroke="#1a0800" stroke-width="0.5" opacity="0.5" />
            <!-- magma seam track crack -->
            <path d="M-54,14 L-20,13 L20,15 L54,13" fill="none" stroke="#c45a00" stroke-width="0.8" opacity="0.65" filter="url(#art-glow)" />
            <!-- body — stepped: forward low cab, rear elevated breach platform -->
            <polygon points="-58,-10 -20,-16 30,-16 56,-10 56,6 -58,6" fill="#1a0e06" stroke="#1a0800" stroke-width="0.7" />
            <!-- elevated rear breach platform — completely different from base -->
            <polygon points="20,-16 56,-16 56,6 20,6" fill="#160c04" stroke="#2a1000" stroke-width="0.6" />
            <polygon points="20,-16 38,-28 56,-16" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.7" />
            <!-- spine ridges on cab -->
            <polygon points="-40,-16 -34,-24 -28,-16" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="-16,-16 -10,-24 -4,-16" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- hull cracks -->
            <path d="M-50,-2 L-20,0 L10,-2 L40,0" fill="none" stroke="#c45a00" stroke-width="0.9" opacity="0.75" filter="url(#art-glow)" />
            <!-- dragon-jaw cab housing -->
            <path d="M-50,-10 Q-40,-22 -22,-22 Q-14,-22 -10,-16" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.7" />
            <!-- eye socket on cab -->
            <ellipse cx="-32" cy="-18" rx="3.5" ry="2.5" fill="#0d0500" stroke="#ff8c00" stroke-width="0.7" />
            <ellipse cx="-32" cy="-18" rx="1.8" ry="1.2" fill="#ff8c00" opacity="0.9" filter="url(#art-glow)" />
            <!-- massive siege barrel — elevated at 25 degrees, bone-armored with claw tip -->
            <line x1="28" y1="-24" x2="76" y2="-44" stroke="#080604" stroke-width="13" stroke-linecap="round" />
            <line x1="28" y1="-24" x2="76" y2="-44" stroke="#2a1000" stroke-width="8" stroke-linecap="round" />
            <line x1="28" y1="-24" x2="75" y2="-43" stroke="#3d1a00" stroke-width="5" stroke-linecap="round" />
            <line x1="30" y1="-20" x2="72" y2="-40" stroke="#4a1800" stroke-width="2" stroke-linecap="round" />
            <!-- barrel fang tip -->
            <polygon points="74,-44 80,-38 76,-34 70,-40" fill="#3d1a00" stroke="#c45a00" stroke-width="0.7" />
            <!-- rear spine -->
            <polygon points="35,-28 44,-36 53,-28" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- track wheels -->
            <rect x="-58" y="8" width="12" height="18" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="-30" y="8" width="12" height="18" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="-2" y="8" width="12" height="18" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="26" y="8" width="12" height="18" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="48" y="8" width="12" height="18" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <!-- claw fins -->
            <polygon points="-60,6 -68,2 -76,14 -66,14" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="56,6 64,2 72,14 62,14" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <!-- ember light at muzzle -->
            <circle cx="74" cy="-42" r="2" fill="#ff8c00" opacity="0.9" filter="url(#art-glow)" />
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
