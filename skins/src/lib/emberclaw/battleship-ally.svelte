<div class="unit-sprite" aria-label="Emberclaw battleship ally">
<svg width="170" height="120" viewBox="-85 -58 170 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bs-hull" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0a0a0c" />
              <stop offset="50%" stop-color="#1e0e06" />
              <stop offset="100%" stop-color="#0a0806" />
            </linearGradient>
            <filter id="bs-glow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <ellipse cx="0" cy="44" rx="76" ry="9" fill="#0a1840" opacity="0.5" />
          <g filter="url(#ally-glow)">
            <!-- massive low-slung scaled hull — wider amidships than base -->
            <polygon points="-72,-14 55,-14 76,0 55,14 -72,14" fill="url(#bs-hull)" stroke="#1a0800" stroke-width="0.9" />
            <polygon points="-72,14 55,14 76,26 55,36 -72,36" fill="#100806" stroke="#1a0800" stroke-width="0.6" />
            <!-- armored prow spike — different from base's rounded bow -->
            <polygon points="76,0 88,-10 96,0 88,10" fill="#1a0e06" stroke="#c45a00" stroke-width="1" />
            <polygon points="88,-10 104,-4 100,0 96,0" fill="#3d1a00" stroke="#c45a00" stroke-width="0.7" />
            <polygon points="88,10 104,4 100,0 96,0" fill="#3d1a00" stroke="#c45a00" stroke-width="0.7" />
            <!-- spine ridges — 5 large dorsal plates -->
            <polygon points="-55,-14 -49,-24 -43,-14" fill="#3d1a00" stroke="#c45a00" stroke-width="0.8" />
            <polygon points="-30,-14 -24,-26 -18,-14" fill="#3d1a00" stroke="#c45a00" stroke-width="0.8" />
            <polygon points="-5,-14 1,-28 7,-14" fill="#3d1a00" stroke="#c45a00" stroke-width="0.8" />
            <polygon points="20,-14 26,-24 32,-14" fill="#3d1a00" stroke="#c45a00" stroke-width="0.8" />
            <!-- magma seam hull cracks -->
            <path d="M-68,-6 L-30,-2 L0,0 L30,-2 L55,-6" fill="none" stroke="#c45a00" stroke-width="1.1" opacity="0.8" filter="url(#bs-glow)" />
            <path d="M-68,6 L-30,8 L0,6 L30,8 L55,6" fill="none" stroke="#c45a00" stroke-width="0.8" opacity="0.55" filter="url(#bs-glow)" />
            <path d="M-60,22 L-20,24 L20,22 L50,24" fill="none" stroke="#c45a00" stroke-width="0.6" opacity="0.4" />
            <!-- central dragon-citadel superstructure — replaces blocky bridge -->
            <polygon points="-20,-14 20,-14 24,-30 0,-38 -24,-30" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.9" />
            <!-- eye-socket pair on citadel -->
            <ellipse cx="-10" cy="-24" rx="4" ry="3" fill="#0d0500" stroke="#ff8c00" stroke-width="0.8" />
            <ellipse cx="-10" cy="-24" rx="2" ry="1.5" fill="#ff8c00" opacity="0.9" filter="url(#bs-glow)" />
            <ellipse cx="10" cy="-24" rx="4" ry="3" fill="#0d0500" stroke="#ff8c00" stroke-width="0.8" />
            <ellipse cx="10" cy="-24" rx="2" ry="1.5" fill="#ff8c00" opacity="0.9" filter="url(#bs-glow)" />
            <!-- crown spine -->
            <polygon points="-6,-38 0,-48 6,-38" fill="#3d1a00" stroke="#ff8c00" stroke-width="0.7" />
            <!-- mast -->
            <line x1="0" y1="-38" x2="0" y2="-52" stroke="#3d1a00" stroke-width="1.5" />
            <line x1="0" y1="-52" x2="-14" y2="-46" stroke="#c45a00" stroke-width="0.9" opacity="0.7" />
            <line x1="0" y1="-52" x2="14" y2="-46" stroke="#c45a00" stroke-width="0.9" opacity="0.7" />
            <!-- port main battery — replaced with fang-cluster turrets -->
            <polygon points="-62,-14 -38,-14 -38,-28 -62,-28" fill="#160c04" stroke="#3d1a00" stroke-width="0.7" />
            <polygon points="-62,-14 -70,-8 -72,0 -70,8 -62,14" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <line x1="-68" y1="-6" x2="-100" y2="-6" stroke="#0d0805" stroke-width="5.5" stroke-linecap="round" />
            <line x1="-68" y1="-6" x2="-100" y2="-6" stroke="#2a1200" stroke-width="3" stroke-linecap="round" />
            <line x1="-68" y1="5" x2="-98" y2="5" stroke="#0d0805" stroke-width="5" stroke-linecap="round" />
            <line x1="-68" y1="5" x2="-98" y2="5" stroke="#2a1200" stroke-width="2.5" stroke-linecap="round" />
            <!-- starboard main battery -->
            <polygon points="38,-14 62,-14 62,-28 38,-28" fill="#160c04" stroke="#3d1a00" stroke-width="0.7" />
            <polygon points="62,-14 70,-8 72,0 70,8 62,14" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <line x1="68" y1="-6" x2="100" y2="-6" stroke="#0d0805" stroke-width="5.5" stroke-linecap="round" />
            <line x1="68" y1="-6" x2="100" y2="-6" stroke="#2a1200" stroke-width="3" stroke-linecap="round" />
            <line x1="68" y1="5" x2="98" y2="5" stroke="#0d0805" stroke-width="5" stroke-linecap="round" />
            <line x1="68" y1="5" x2="98" y2="5" stroke="#2a1200" stroke-width="2.5" stroke-linecap="round" />
            <!-- stern claw fins -->
            <polygon points="-72,14 -80,8 -88,20 -78,18" fill="#1a0e06" stroke="#c45a00" stroke-width="0.7" />
            <polygon points="-72,36 -80,30 -88,44 -78,42" fill="#1a0e06" stroke="#c45a00" stroke-width="0.7" />
            <!-- ember lights -->
            <circle cx="92" cy="0" r="2.2" fill="#ff8c00" opacity="0.9" filter="url(#bs-glow)" />
            <circle cx="-70" cy="24" r="1.8" fill="#c45a00" opacity="0.7" />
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
