<div class="unit-sprite" aria-label="Emberclaw tank ally">
<svg width="140" height="100" viewBox="-70 -50 140 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="tk-glow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <ellipse cx="0" cy="36" rx="58" ry="8" fill="#0a1840" opacity="0.4" />
          <g filter="url(#ally-glow)">
            <!-- scaled track block — lower, wider than base, with armored side skirts -->
            <rect x="-56" y="4" width="112" height="24" rx="1" fill="#0d0d0f" stroke="#1a0800" stroke-width="0.8" />
            <!-- track scale texture -->
            <line x1="-56" y1="9" x2="56" y2="9" stroke="#1a0800" stroke-width="0.6" opacity="0.7" />
            <line x1="-56" y1="14" x2="56" y2="14" stroke="#1a0800" stroke-width="0.6" opacity="0.7" />
            <line x1="-56" y1="19" x2="56" y2="19" stroke="#1a0800" stroke-width="0.5" opacity="0.5" />
            <!-- magma seam through tracks -->
            <path d="M-50,12 L-20,11 L20,13 L50,11" fill="none" stroke="#c45a00" stroke-width="0.8" opacity="0.7" filter="url(#tk-glow)" />
            <!-- armored body — angular wedge replacing rect hull, low-profile -->
            <polygon points="-50,-12 -30,-18 36,-18 50,-12 50,4 -50,4" fill="#1a0e06" stroke="#1a0800" stroke-width="0.7" />
            <!-- hull spine ridges on body top -->
            <polygon points="-30,-18 -24,-26 -18,-18" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="-8,-18 -2,-26 4,-18" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="14,-18 20,-24 26,-18" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- hull crack seam -->
            <path d="M-44,-4 L-10,-2 L20,-4 L44,-2" fill="none" stroke="#c45a00" stroke-width="0.9" opacity="0.8" filter="url(#tk-glow)" />
            <!-- dragon-skull turret — round organic carapace with curved jaw line -->
            <path d="M-22,-18 Q-22,-38 0,-42 Q22,-38 22,-18 Z" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.8" />
            <path d="M-18,-20 Q0,-34 18,-20" fill="#130a04" stroke="#2a1000" stroke-width="0.5" />
            <!-- turret eye socket -->
            <ellipse cx="-8" cy="-28" rx="4" ry="3" fill="#0d0500" stroke="#ff8c00" stroke-width="0.8" />
            <ellipse cx="-8" cy="-28" rx="2" ry="1.5" fill="#ff8c00" opacity="0.9" filter="url(#tk-glow)" />
            <!-- dragon-jaw gun barrel — hooked at tip unlike straight base barrel -->
            <line x1="14" y1="-28" x2="66" y2="-26" stroke="#0d0805" stroke-width="9" stroke-linecap="round" />
            <line x1="14" y1="-28" x2="66" y2="-26" stroke="#2a1200" stroke-width="5.5" stroke-linecap="round" />
            <line x1="14" y1="-28" x2="65" y2="-26" stroke="#3d1a00" stroke-width="3" stroke-linecap="round" />
            <!-- barrel hook-tip (fang motif) -->
            <polygon points="64,-26 70,-22 68,-18 62,-22" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- track wheels — 4 angular sprocket shapes replacing round wheels -->
            <rect x="-52" y="6" width="14" height="20" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="-52" y="6" width="14" height="20" rx="2" fill="none" stroke="#c45a00" stroke-width="0.4" opacity="0.4" />
            <rect x="-22" y="6" width="14" height="20" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="8" y="6" width="14" height="20" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <rect x="38" y="6" width="14" height="20" rx="2" fill="#0d0805" stroke="#1a0800" stroke-width="0.5" />
            <!-- side claw fins on track skirt -->
            <polygon points="-56,4 -64,0 -70,10 -62,12" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="-56,28 -64,22 -70,32 -62,32" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="56,4 64,0 70,10 62,12" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <!-- ember light -->
            <circle cx="64" cy="-24" r="1.8" fill="#ff8c00" opacity="0.9" filter="url(#tk-glow)" />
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
