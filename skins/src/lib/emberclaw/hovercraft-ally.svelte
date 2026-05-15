<div class="unit-sprite" aria-label="Emberclaw hovercraft ally">
<svg width="160" height="110" viewBox="-80 -54 160 110" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="hv-glow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <ellipse cx="0" cy="42" rx="70" ry="9" fill="#0a1840" opacity="0.45" />
          <g filter="url(#ally-glow)">
            <!-- skirt — organic wide bellied profile with scaled underside -->
            <path d="M-66,20 Q-72,30 -66,38 Q0,46 66,38 Q72,30 66,20 Z" fill="#0d0d0f" stroke="#1a0800" stroke-width="0.8" />
            <!-- skirt scale texture -->
            <path d="M-60,28 Q0,34 60,28" fill="none" stroke="#1a0800" stroke-width="0.8" opacity="0.6" />
            <path d="M-55,34 Q0,40 55,34" fill="none" stroke="#1a0800" stroke-width="0.6" opacity="0.5" />
            <!-- main flat body deck -->
            <polygon points="-56,18 56,18 68,26 56,34 -56,34 -68,26" fill="#1a0e06" stroke="#1a0800" stroke-width="0.7" />
            <!-- magma seam on deck -->
            <path d="M-52,22 L-20,24 L20,22 L52,24" fill="none" stroke="#c45a00" stroke-width="1" opacity="0.8" filter="url(#hv-glow)" />
            <path d="M-48,30 L-16,32 L16,30 L48,32" fill="none" stroke="#c45a00" stroke-width="0.7" opacity="0.55" />
            <!-- rear lift fans — replaced with pair of dragon-wing membrane fans -->
            <!-- port fan housing -->
            <path d="M-52,18 Q-62,8 -56,-2 Q-50,-8 -44,0 Q-42,8 -46,18 Z" fill="#160c04" stroke="#3d1a00" stroke-width="0.8" />
            <path d="M-52,18 Q-58,10 -52,0 Q-46,8 -46,18" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <ellipse cx="-52" cy="10" rx="4" ry="8" fill="#0d0805" stroke="#c45a00" stroke-width="0.5" opacity="0.7" />
            <!-- starboard fan housing -->
            <path d="M52,18 Q62,8 56,-2 Q50,-8 44,0 Q42,8 46,18 Z" fill="#160c04" stroke="#3d1a00" stroke-width="0.8" />
            <path d="M52,18 Q58,10 52,0 Q46,8 46,18" fill="#1a0e06" stroke="#c45a00" stroke-width="0.6" />
            <ellipse cx="52" cy="10" rx="4" ry="8" fill="#0d0805" stroke="#c45a00" stroke-width="0.5" opacity="0.7" />
            <!-- bow superstructure — hooked forward prow with claw-fin extensions -->
            <polygon points="-24,-2 24,-2 34,6 24,14 -24,14 -34,6" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.7" />
            <!-- forward prow spike array -->
            <polygon points="34,6 46,-2 54,6 46,14" fill="#1a0e06" stroke="#c45a00" stroke-width="0.8" />
            <polygon points="46,-2 60,2 56,6 54,6" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="46,14 60,10 56,6 54,6" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- spine ridges on superstructure -->
            <polygon points="-18,-2 -12,-12 -6,-2" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <polygon points="2,-2 8,-12 14,-2" fill="#3d1a00" stroke="#c45a00" stroke-width="0.6" />
            <!-- command dome — dragon skull citadel on deck -->
            <ellipse cx="-6" cy="4" rx="16" ry="10" fill="#1a0e06" stroke="#3d1a00" stroke-width="0.7" />
            <polygon points="-16,4 -6,-8 6,4" fill="#160c04" stroke="#c45a00" stroke-width="0.5" />
            <!-- eye socket on dome -->
            <ellipse cx="-10" cy="2" rx="3.5" ry="2.5" fill="#0d0500" stroke="#ff8c00" stroke-width="0.7" />
            <ellipse cx="-10" cy="2" rx="1.8" ry="1.2" fill="#ff8c00" opacity="0.9" filter="url(#hv-glow)" />
            <!-- mast bone spire -->
            <line x1="-4" y1="-8" x2="-4" y2="-36" stroke="#3d1a00" stroke-width="1.4" />
            <polygon points="-7,-36 -4,-42 -1,-36" fill="#3d1a00" stroke="#c45a00" stroke-width="0.5" />
            <line x1="-4" y1="-36" x2="-14" y2="-32" stroke="#c45a00" stroke-width="0.8" opacity="0.7" />
            <line x1="-4" y1="-36" x2="6" y2="-32" stroke="#c45a00" stroke-width="0.8" opacity="0.7" />
            <!-- stern claw fins -->
            <polygon points="-56,34 -64,28 -72,40 -62,40" fill="#1a0e06" stroke="#c45a00" stroke-width="0.7" />
            <polygon points="56,34 64,28 72,40 62,40" fill="#1a0e06" stroke="#c45a00" stroke-width="0.7" />
            <!-- ember lights -->
            <circle cx="50" cy="6" r="1.8" fill="#ff8c00" opacity="0.9" filter="url(#hv-glow)" />
            <circle cx="-62" cy="28" r="1.4" fill="#c45a00" opacity="0.7" />
            <circle cx="62" cy="28" r="1.4" fill="#c45a00" opacity="0.7" />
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
