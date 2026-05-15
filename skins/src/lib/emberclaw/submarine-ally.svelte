<div class="unit-sprite" aria-label="Emberclaw submarine ally">
<svg width="165" height="95" viewBox="-82 -47 165 95" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="sub-glow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <ellipse cx="0" cy="30" rx="68" ry="7" fill="#0a1840" opacity="0.45" />
          <g filter="url(#ally-glow)">
            <!-- elongated teardrop body — significantly different profile from base ellipse -->
            <path d="M-65,0 Q-65,-18 -40,-20 Q0,-22 40,-18 Q62,-14 68,0 Q62,14 40,18 Q0,22 -40,20 Q-65,18 -65,0 Z" fill="#0d0d0f" stroke="#1a0800" stroke-width="0.9" />
            <!-- forward ram-prow — replaces rounded nose with bladed wedge -->
            <polygon points="68,0 80,-8 88,0 80,8" fill="#1a0e06" stroke="#c45a00" stroke-width="0.9" />
            <polygon points="80,-8 94,-2 90,0 88,0" fill="#3d1a00" />
            <polygon points="80,8 94,2 90,0 88,0" fill="#3d1a00" />
            <!-- scaled hull plates — texture lines replacing smooth base ellipse -->
            <path d="M-60,-8 Q-30,-12 0,-10 Q30,-8 60,-4" fill="none" stroke="#1a0800" stroke-width="1" opacity="0.7" />
            <path d="M-60,8 Q-30,12 0,10 Q30,8 60,4" fill="none" stroke="#1a0800" stroke-width="1" opacity="0.7" />
            <path d="M-40,-16 Q0,-18 40,-12" fill="none" stroke="#2a1200" stroke-width="0.7" opacity="0.5" />
            <!-- magma seam crack along dorsal -->
            <path d="M-50,0 L-20,-2 L10,0 L40,-2 L62,0" fill="none" stroke="#c45a00" stroke-width="1" opacity="0.85" filter="url(#sub-glow)" />
            <!-- dorsal spine tower — arched bone structure replacing rectangular conning tower -->
            <path d="M-15,-18 Q0,-36 15,-18" fill="none" stroke="#3d1a00" stroke-width="2.5" />
            <path d="M-10,-20 Q0,-30 10,-20" fill="#1a0e06" stroke="#c45a00" stroke-width="0.8" />
            <!-- periscope as fang spike -->
            <line x1="0" y1="-28" x2="0" y2="-42" stroke="#3d1a00" stroke-width="1.4" />
            <polygon points="-3,-42 0,-46 3,-42" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- secondary spike -->
            <line x1="-10" y1="-26" x2="-10" y2="-34" stroke="#3d1a00" stroke-width="1" />
            <polygon points="-12,-34 -10,-38 -8,-34" fill="#c45a00" opacity="0.6" />
            <!-- eye socket on tower -->
            <ellipse cx="0" cy="-23" rx="3" ry="2" fill="#0d0500" stroke="#ff8c00" stroke-width="0.6" />
            <circle cx="0" cy="-23" r="1.2" fill="#ff8c00" opacity="0.8" filter="url(#sub-glow)" />
            <!-- torpedo tube cluster — replaced with fang-array prow detail -->
            <polygon points="42,6 58,8 58,16 42,14" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.5" />
            <line x1="56" y1="10" x2="68" y2="10" stroke="#2a1200" stroke-width="2" stroke-linecap="round" />
            <line x1="56" y1="14" x2="66" y2="14" stroke="#2a1200" stroke-width="2" stroke-linecap="round" />
            <!-- rear claw fins -->
            <polygon points="-52,-12 -60,-18 -68,-10 -58,-6" fill="#1a0e06" stroke="#c45a00" stroke-width="0.7" />
            <polygon points="-52,12 -60,18 -68,10 -58,6" fill="#1a0e06" stroke="#c45a00" stroke-width="0.7" />
            <!-- side venting claw details -->
            <polygon points="10,16 20,22 16,28 8,20" fill="#1a0e06" stroke="#c45a00" stroke-width="0.5" />
            <!-- ember glow at bow -->
            <circle cx="84" cy="0" r="2" fill="#ff8c00" opacity="0.9" filter="url(#sub-glow)" />
            <!-- magma drip from belly seam -->
            <path d="M-10,20 Q-5,26 0,22" fill="none" stroke="#c45a00" stroke-width="0.8" opacity="0.5" />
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
