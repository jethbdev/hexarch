<div class="unit-sprite" aria-label="Void Rift hovercraft enemy">
<svg width="150" height="105" viewBox="-75 -52 150 105">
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
<ellipse cx="0" cy="40" rx="64" ry="8" fill="#1a0808" opacity="0.45" />
            <g filter="url(#enemy-glow)" transform="scale(-1,1)">
              <polygon points="-60,4 -50,16 42,16 60,6 66,0 60,-6 42,-16 -50,-16 -60,-4" fill="#120440" stroke="#240860" stroke-width="0.8" />
              <polygon points="42,-16 60,-6 66,0 60,6 42,16 48,8 52,0 48,-8" fill="#1a0640" stroke="#4a10a0" stroke-width="0.6" />
              <ellipse cx="-42" cy="16" rx="14" ry="5" fill="#0e0330" stroke="#8030d0" stroke-width="1.0" />
              <ellipse cx="-42" cy="16" rx="10" ry="3.5" fill="#16044a" stroke="#6020c0" stroke-width="0.5" />
              <ellipse cx="-42" cy="16" rx="5" ry="2" fill="#200860" stroke="#a040e0" stroke-width="0.5" style="animation:rift-pulse 1.5s ease-in-out infinite" />
              <ellipse cx="42" cy="16" rx="14" ry="5" fill="#0e0330" stroke="#8030d0" stroke-width="1.0" />
              <ellipse cx="42" cy="16" rx="10" ry="3.5" fill="#16044a" stroke="#6020c0" stroke-width="0.5" />
              <ellipse cx="42" cy="16" rx="5" ry="2" fill="#200860" stroke="#a040e0" stroke-width="0.5" style="animation:rift-pulse 2.0s ease-in-out infinite" />
              <polygon points="-50,-16 -38,-16 -36,-30 -48,-28" fill="#180650" stroke="#5010b0" stroke-width="0.6" />
              <polygon points="-36,-16 -24,-16 -26,-28 -34,-28" fill="#160640" stroke="#4010a0" stroke-width="0.5" />
              <polygon points="-50,-28 -36,-30 -34,-38 -48,-36" fill="#100430" stroke="#7020c0" stroke-width="0.6" />
              <ellipse cx="-42" cy="-33" rx="6" ry="3" fill="#0e0328" stroke="#c060ff" stroke-width="0.5" style="animation:rift-pulse 2.4s ease-in-out infinite" />
              <polygon points="24,-16 36,-16 38,-30 26,-28" fill="#180650" stroke="#5010b0" stroke-width="0.6" />
              <polygon points="38,-16 50,-16 52,-28 40,-28" fill="#160640" stroke="#4010a0" stroke-width="0.5" />
              <polygon points="36,-28 50,-30 52,-38 38,-36" fill="#100430" stroke="#7020c0" stroke-width="0.6" />
              <ellipse cx="44" cy="-33" rx="6" ry="3" fill="#0e0328" stroke="#c060ff" stroke-width="0.5" style="animation:rift-pulse 1.7s ease-in-out infinite" />
              <polygon points="-16,-16 6,-16 8,-28 -18,-28" fill="#1c0848" stroke="#6020c0" stroke-width="0.7" />
              <ellipse cx="-4" cy="-22" rx="8" ry="5" fill="#200856" stroke="#9030e0" stroke-width="0.7" />
              <ellipse cx="-4" cy="-22" rx="5" ry="3" fill="#180640" stroke="#c060ff" stroke-width="0.5" style="animation:rift-pulse 1.9s ease-in-out infinite" />
              <circle cx="-4" cy="-22" r="1.5" fill="#e080ff" opacity="0.8" />
              <line x1="-40" y1="-12" x2="-10" y2="-6" stroke="#6020b0" stroke-width="0.5" opacity="0.5" filter="url(#vr-hc-glow)" />
              <line x1="10" y1="-6" x2="40" y2="-12" stroke="#5010a0" stroke-width="0.5" opacity="0.5" filter="url(#vr-hc-glow)" />
              <circle cx="64" cy="0" r="1.6" fill="#f0a0ff" opacity="0.9" />
              <circle cx="-62" cy="0" r="1.4" fill="#c060ff" opacity="0.7" />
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
