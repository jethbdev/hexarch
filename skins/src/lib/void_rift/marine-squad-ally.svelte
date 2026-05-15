<div class="unit-sprite" aria-label="Void Rift marine squad ally">
<svg width="130" height="105" viewBox="-65 -52 130 105">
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
              <linearGradient id="vr-ms-hull" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#0e0830" />
                <stop offset="100%" stop-color="#1c0848" />
              </linearGradient>
              <filter id="vr-ms-glow">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <ellipse cx="0" cy="38" rx="52" ry="7" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Main arrowhead hull -->
              <polygon points="-48,8 -36,18 32,18 50,6 58,0 50,-6 32,-18 -36,-18 -48,-8" fill="url(#vr-ms-hull)" stroke="#2a0860" stroke-width="0.7" />
              <!-- Top swept hull face -->
              <polygon points="-48,-8 32,-18 48,-6 50,6 32,12 -48,8 -52,0" fill="#180640" stroke="#380a80" stroke-width="0.5" />
              <!-- Prow dimensional blade -->
              <polygon points="48,-6 58,0 48,6 56,2 60,0 56,-2" fill="#200850" stroke="#8030d0" stroke-width="0.8" />
              <line x1="52" y1="-4" x2="60" y2="0" stroke="#d060ff" stroke-width="0.7" opacity="0.8" filter="url(#vr-ms-glow)" />
              <line x1="52" y1="4" x2="60" y2="0" stroke="#d060ff" stroke-width="0.7" opacity="0.8" filter="url(#vr-ms-glow)" />
              <!-- Soldier-pods — port side (3x angled coffin-shards) -->
              <polygon points="-36,-18 -26,-18 -22,-28 -32,-28" fill="#160640" stroke="#5010a0" stroke-width="0.6" />
              <polygon points="-12,-18 -2,-18 2,-28 -8,-28" fill="#160640" stroke="#5010a0" stroke-width="0.6" />
              <polygon points="12,-18 22,-18 26,-28 16,-28" fill="#160640" stroke="#5010a0" stroke-width="0.6" />
              <!-- Pod glows -->
              <line x1="-29" y1="-18" x2="-27" y2="-28" stroke="#9030e0" stroke-width="0.5" opacity="0.6" filter="url(#vr-ms-glow)" />
              <line x1="-5" y1="-18" x2="-3" y2="-28" stroke="#9030e0" stroke-width="0.5" opacity="0.6" filter="url(#vr-ms-glow)" />
              <line x1="19" y1="-18" x2="21" y2="-28" stroke="#9030e0" stroke-width="0.5" opacity="0.6" filter="url(#vr-ms-glow)" />
              <!-- Crystal resonance spire — central -->
              <polygon points="-4,-18 4,-18 6,-46 0,-50 -6,-46" fill="#200850" stroke="#9030e0" stroke-width="0.8" />
              <line x1="0" y1="-18" x2="0" y2="-49" stroke="#e080ff" stroke-width="0.9" opacity="0.75" filter="url(#vr-ms-glow)" />
              <!-- Spire aperture rings -->
              <ellipse cx="0" cy="-32" rx="5" ry="2" fill="none" stroke="#c060ff" stroke-width="0.6" opacity="0.7" style="animation:rift-pulse 1.6s ease-in-out infinite" />
              <ellipse cx="0" cy="-40" rx="3" ry="1.5" fill="none" stroke="#a040e0" stroke-width="0.5" opacity="0.6" />
              <circle cx="0" cy="-49" r="2" fill="#f0a0ff" opacity="0.9" filter="url(#vr-ms-glow)" style="animation:rift-pulse 1s ease-in-out infinite" />
              <!-- Port flank rift emitters (3x) -->
              <circle cx="-30" cy="8" r="1.5" fill="#b040e0" opacity="0.8" filter="url(#vr-ms-glow)" style="animation:rift-pulse 1.8s ease-in-out infinite" />
              <circle cx="-12" cy="10" r="1.5" fill="#b040e0" opacity="0.7" filter="url(#vr-ms-glow)" style="animation:rift-pulse 2.2s ease-in-out infinite" />
              <circle cx="8" cy="8" r="1.5" fill="#b040e0" opacity="0.7" filter="url(#vr-ms-glow)" style="animation:rift-pulse 1.4s ease-in-out infinite" />
              <!-- Hull veins -->
              <line x1="-30" y1="-14" x2="0" y2="-8" stroke="#6020b0" stroke-width="0.5" opacity="0.5" filter="url(#vr-ms-glow)" />
              <line x1="0" y1="-8" x2="34" y2="-14" stroke="#5010a0" stroke-width="0.5" opacity="0.5" filter="url(#vr-ms-glow)" />
              <!-- Nav glow -->
              <circle cx="56" cy="0" r="1.4" fill="#f0a0ff" opacity="0.9" />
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
