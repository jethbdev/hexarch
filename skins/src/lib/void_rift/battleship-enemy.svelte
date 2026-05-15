<div class="unit-sprite" aria-label="Void Rift battleship enemy">
<svg width="160" height="120" viewBox="-80 -60 160 120">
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
<ellipse cx="0" cy="44" rx="70" ry="9" fill="#1a0808" opacity="0.55" />
            <g filter="url(#enemy-glow)" transform="scale(-1,1)">
              <polygon points="-70,14 -58,26 52,26 70,14 76,0 70,-14 52,-24 -58,-24 -70,-14" fill="#1c0840" stroke="#280858" stroke-width="0.8" />
              <polygon points="-56,-14 -42,-22 44,-22 58,-14 60,0 58,14 44,20 -42,20 -56,14" fill="#160638" stroke="#380a70" stroke-width="0.6" />
              <polygon points="-36,-14 -22,-20 28,-20 42,-12 44,0 42,12 28,18 -22,18 -36,14" fill="#1e0848" stroke="#4a10a0" stroke-width="0.6" />
              <polygon points="58,-14 76,0 58,14 66,8 70,0 66,-8" fill="#100428" stroke="#5010b0" stroke-width="0.7" />
              <polygon points="-70,-14 -58,-24 -58,24 -70,14 -74,6 -74,-6" fill="#0c0420" stroke="#3a0880" stroke-width="0.6" />
              <polygon points="-8,-20 8,-20 10,-48 0,-52 -10,-48" fill="#200848" stroke="#8030d0" stroke-width="0.8" />
              <ellipse cx="0" cy="-32" rx="5" ry="3" fill="#0c0320" stroke="#c060ff" stroke-width="0.8" style="animation:rift-pulse 1.8s ease-in-out infinite" />
              <ellipse cx="0" cy="-40" rx="3.5" ry="2" fill="#0c0320" stroke="#a040e0" stroke-width="0.6" opacity="0.7" />
              <line x1="0" y1="-20" x2="0" y2="-50" stroke="#d070ff" stroke-width="0.9" opacity="0.7" filter="url(#vr-bs-glow)" />
              <polygon points="-18,-20 -10,-20 -6,-46 -16,-38" fill="#150530" stroke="#7020d0" stroke-width="0.7" />
              <circle cx="-7" cy="-46" r="2.2" fill="#e080ff" opacity="0.95" filter="url(#vr-bs-glow)" style="animation:rift-pulse 1.4s ease-in-out infinite" />
              <polygon points="10,-20 18,-20 22,-44 12,-38" fill="#150530" stroke="#7020d0" stroke-width="0.7" />
              <circle cx="21" cy="-44" r="2.2" fill="#e080ff" opacity="0.95" filter="url(#vr-bs-glow)" style="animation:rift-pulse 1.9s ease-in-out infinite" />
              <polygon points="-28,-18 -20,-18 -22,-40 -32,-32" fill="#120428" stroke="#5010a0" stroke-width="0.6" />
              <circle cx="-23" cy="-40" r="1.6" fill="#c050e0" opacity="0.8" filter="url(#vr-bs-glow)" />
              <polygon points="20,-18 28,-18 32,-38 22,-32" fill="#120428" stroke="#5010a0" stroke-width="0.6" />
              <circle cx="31" cy="-38" r="1.6" fill="#c050e0" opacity="0.8" filter="url(#vr-bs-glow)" />
              <line x1="-40" y1="-18" x2="-10" y2="-6" stroke="#7020c0" stroke-width="0.6" opacity="0.6" filter="url(#vr-bs-glow)" />
              <line x1="10" y1="-6" x2="44" y2="-16" stroke="#6020b0" stroke-width="0.6" opacity="0.55" filter="url(#vr-bs-glow)" />
              <polygon points="-60,-4 -70,-4 -74,0 -70,4 -60,4 -58,0" fill="#100428" stroke="#9030e0" stroke-width="0.6" />
              <circle cx="-66" cy="0" r="1.8" fill="#c060ff" opacity="0.9" style="animation:rift-pulse 2.6s ease-in-out infinite" />
              <circle cx="74" cy="0" r="1.8" fill="#f0a0ff" opacity="0.95" />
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
