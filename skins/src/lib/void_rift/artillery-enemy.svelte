<div class="unit-sprite" aria-label="Void Rift artillery enemy">
<svg width="145" height="105" viewBox="-72 -52 145 105">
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
<ellipse cx="0" cy="38" rx="62" ry="8" fill="#1a0808" opacity="0.45" />
            <g filter="url(#enemy-glow)" transform="scale(-1,1)">
              <polygon points="-60,2 -50,18 52,18 62,2 52,-14 -50,-14" fill="#160540" stroke="#280860" stroke-width="0.8" />
              <polygon points="-50,-14 52,-14 58,0 52,12 -50,12 -56,0" fill="#1a0640" stroke="#3a0a80" stroke-width="0.6" />
              <polygon points="-44,18 -36,18 -34,28 -46,28" fill="#0e0430" stroke="#6020c0" stroke-width="0.5" />
              <ellipse cx="-40" cy="28" rx="5" ry="2.5" fill="#1a0840" stroke="#9030e0" stroke-width="0.5" style="animation:rift-pulse 1.7s ease-in-out infinite" />
              <polygon points="-16,18 -8,18 -6,28 -18,28" fill="#0e0430" stroke="#6020c0" stroke-width="0.5" />
              <ellipse cx="-12" cy="28" rx="5" ry="2.5" fill="#1a0840" stroke="#9030e0" stroke-width="0.5" style="animation:rift-pulse 2.1s ease-in-out infinite" />
              <polygon points="12,18 20,18 22,28 10,28" fill="#0e0430" stroke="#6020c0" stroke-width="0.5" />
              <ellipse cx="16" cy="28" rx="5" ry="2.5" fill="#1a0840" stroke="#9030e0" stroke-width="0.5" style="animation:rift-pulse 1.3s ease-in-out infinite" />
              <polygon points="36,18 44,18 46,28 34,28" fill="#0e0430" stroke="#6020c0" stroke-width="0.5" />
              <ellipse cx="40" cy="28" rx="5" ry="2.5" fill="#1a0840" stroke="#9030e0" stroke-width="0.5" style="animation:rift-pulse 2.5s ease-in-out infinite" />
              <polygon points="-6,-14 6,-14 18,-46 8,-42" fill="#1e0848" stroke="#8030d0" stroke-width="0.9" />
              <polygon points="-2,-14 2,-14 10,-44 5,-40" fill="#280a60" stroke="#a040e0" stroke-width="0.5" />
              <path d="M 0,-14 Q 10,-22 6,-32 Q 2,-42 12,-46" fill="none" stroke="#c060ff" stroke-width="0.8" opacity="0.7" filter="url(#vr-art-glow)" />
              <line x1="10" y1="-44" x2="2" y2="-52" stroke="#e080ff" stroke-width="1.2" filter="url(#vr-art-glow)" />
              <line x1="10" y1="-44" x2="18" y2="-52" stroke="#d060ff" stroke-width="1.2" filter="url(#vr-art-glow)" />
              <line x1="10" y1="-44" x2="10" y2="-52" stroke="#b040e0" stroke-width="1" filter="url(#vr-art-glow)" />
              <circle cx="2" cy="-52" r="1.8" fill="#ffffff" opacity="0.9" filter="url(#vr-art-glow)" style="animation:rift-pulse 0.9s ease-in-out infinite" />
              <circle cx="18" cy="-52" r="1.8" fill="#ffffff" opacity="0.9" filter="url(#vr-art-glow)" style="animation:rift-pulse 1.2s ease-in-out infinite" />
              <circle cx="10" cy="-52" r="1.5" fill="#e080ff" opacity="0.8" filter="url(#vr-art-glow)" />
              <polygon points="-16,-24 -20,-18 -16,-12 -8,-12 -4,-18 -8,-24" fill="none" stroke="#9030e0" stroke-width="1.0" opacity="0.8" filter="url(#vr-art-glow)" />
              <polygon points="-14,-22 -17,-18 -14,-14 -10,-14 -7,-18 -10,-22" fill="#100330" stroke="#c060ff" stroke-width="0.5" opacity="0.6" />
              <line x1="-40" y1="-10" x2="-10" y2="-4" stroke="#6020b0" stroke-width="0.5" opacity="0.5" filter="url(#vr-art-glow)" />
              <line x1="20" y1="-10" x2="48" y2="-4" stroke="#5010a0" stroke-width="0.5" opacity="0.5" filter="url(#vr-art-glow)" />
              <circle cx="60" cy="0" r="1.6" fill="#f0a0ff" opacity="0.9" />
              <circle cx="-58" cy="0" r="1.4" fill="#c060ff" opacity="0.7" />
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
