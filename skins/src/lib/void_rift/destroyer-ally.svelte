<div class="unit-sprite" aria-label="Void Rift destroyer ally">
<svg width="140" height="110" viewBox="-70 -55 140 110">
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
              <linearGradient id="vr-hull-a" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1a0838" />
                <stop offset="100%" stop-color="#0a0420" />
              </linearGradient>
              <filter id="vr-crack-d">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <!-- shadow -->
            <ellipse cx="0" cy="38" rx="54" ry="7" fill="#0a1840" opacity="0.55" />
            <g filter="url(#ally-glow)">
              <!-- Lower hull shard — swept diamond profile -->
              <polygon points="-52,12 -40,20 20,20 48,8 62,0 48,-8 20,-18 -40,-20 -52,-12" fill="url(#vr-hull-a)" stroke="#2a0858" stroke-width="0.7" />
              <!-- Top hull shear plane — starboard rise -->
              <polygon points="-52,-12 20,-18 34,-6 34,6 20,12 -52,12" fill="#1e0840" stroke="#350a6a" stroke-width="0.5" />
              <!-- Angled port armor ledge -->
              <polygon points="-52,-12 -40,-20 -28,-16 -28,-8 -40,-6 -52,-6" fill="#250950" stroke="#4010a0" stroke-width="0.5" opacity="0.8" />
              <!-- Bow acute V-point -->
              <polygon points="48,-8 62,0 48,8 52,0" fill="#140630" stroke="#5010b0" stroke-width="0.6" />
              <!-- Aft fin-spire (tall, asymmetric, starboard side) -->
              <polygon points="20,-18 30,-18 26,-44 18,-34" fill="#1c0840" stroke="#7030d0" stroke-width="0.7" />
              <!-- Spire inner glow vein -->
              <line x1="24" y1="-18" x2="23" y2="-42" stroke="#c060ff" stroke-width="0.8" opacity="0.8" filter="url(#vr-crack-d)" style="animation:crack-flicker 2s ease-in-out infinite" />
              <!-- Hull fracture veins -->
              <line x1="-20" y1="-16" x2="10" y2="-8" stroke="#9030e0" stroke-width="0.7" opacity="0.7" filter="url(#vr-crack-d)" />
              <line x1="-10" y1="-14" x2="-10" y2="-4" stroke="#8020d0" stroke-width="0.5" opacity="0.6" filter="url(#vr-crack-d)" />
              <line x1="10" y1="-8" x2="20" y2="4" stroke="#7010c0" stroke-width="0.5" opacity="0.55" filter="url(#vr-crack-d)" />
              <!-- Port shard-cannon -->
              <polygon points="-8,-18 -2,-18 8,-38 -4,-30" fill="#0e0628" stroke="#6020c0" stroke-width="0.6" />
              <!-- Shard-cannon tip glow -->
              <circle cx="7" cy="-38" r="1.8" fill="#d060ff" opacity="0.9" filter="url(#vr-crack-d)" style="animation:rift-pulse 1.5s ease-in-out infinite" />
              <!-- Secondary smaller shard-cannon -->
              <polygon points="4,-18 10,-18 16,-32 6,-28" fill="#0e0628" stroke="#5010b0" stroke-width="0.5" />
              <circle cx="15" cy="-32" r="1.3" fill="#b040e0" opacity="0.75" filter="url(#vr-crack-d)" />
              <!-- Navigation crystal — stern -->
              <polygon points="-42,-6 -50,-6 -52,2 -50,8 -42,8 -40,2" fill="#150630" stroke="#8030d0" stroke-width="0.6" />
              <circle cx="-46" cy="1" r="1.5" fill="#c050ff" opacity="0.85" style="animation:rift-pulse 2.2s ease-in-out infinite" />
              <!-- Waterline accent -->
              <line x1="-52" y1="12" x2="48" y2="8" stroke="#6020b0" stroke-width="0.5" opacity="0.4" />
              <!-- Bow nav light -->
              <circle cx="60" cy="0" r="1.4" fill="#e090ff" opacity="0.9" />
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
