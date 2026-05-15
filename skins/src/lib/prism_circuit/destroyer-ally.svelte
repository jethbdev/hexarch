<div class="unit-sprite" aria-label="Prism Circuit destroyer ally">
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
<filter id="pinkGlowF" x="-30%" y="-30%" width="160%" height="160%">
  <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="b" />
  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
</filter>
</defs>
<defs>
              <linearGradient id="hullPC" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#E8EDF5" />
                <stop offset="100%" stop-color="#C0C8DC" />
              </linearGradient>
            </defs>
            <!-- Shadow -->
            <ellipse cx="0" cy="38" rx="52" ry="6" fill="#0a1840" opacity="0.5" />
            <!-- ALLY group -->
            <g filter="url(#ally-glow)">
              <!-- Main swept hull — narrow blade shape, forward-pointed -->
              <polygon points="-52,-5 -52,5 38,10 58,0 38,-10" fill="url(#hullPC)" stroke="#C0C8DC" stroke-width="0.7" />
              <!-- Lower hull slab — steps down aft -->
              <polygon points="-52,5 38,10 58,0 38,15 -52,15" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" />
              <!-- Forward prow blade — canted wedge -->
              <polygon points="38,-10 58,0 62,-4 50,-14" fill="#1A1428" stroke="#FF2D8A" stroke-width="0.8" />
              <!-- Stern plate -->
              <polygon points="-52,-5 -52,15 -58,12 -58,-3" fill="#9a9fb0" />
              <!-- Spine ridge block — central superstructure -->
              <polygon points="-18,-5 20,-5 20,-22 -18,-22" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Frequency disc on spine -->
              <circle cx="2" cy="-13" r="7" fill="#1A1428" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="2" cy="-13" r="5.5" fill="none" stroke="#FF2D8A" stroke-width="0.9" />
              <circle cx="2" cy="-13" r="3.5" fill="none" stroke="#00D4FF" stroke-width="0.7" />
              <circle cx="2" cy="-13" r="1.5" fill="#00D4FF" opacity="0.9" />
              <circle cx="2" cy="-20" r="1" fill="#C0C8DC" opacity="0.7" />
              <circle cx="2" cy="-6" r="1" fill="#C0C8DC" opacity="0.7" />
              <circle cx="9" cy="-13" r="1" fill="#C0C8DC" opacity="0.7" />
              <circle cx="-5" cy="-13" r="1" fill="#C0C8DC" opacity="0.7" />
              <!-- Aft raised deck with chevron vents -->
              <polygon points="-18,-5 -10,-5 -10,-14 -18,-14" fill="#D0D5E5" stroke="#C0C8DC" stroke-width="0.4" />
              <!-- Chevron vent cuts on hull -->
              <line x1="-40" y1="-2" x2="-30" y2="-4" stroke="#FF2D8A" stroke-width="0.7" opacity="0.8" />
              <line x1="-40" y1="2" x2="-30" y2="0" stroke="#FF2D8A" stroke-width="0.7" opacity="0.8" />
              <line x1="-28" y1="-2" x2="-18" y2="-4" stroke="#FF2D8A" stroke-width="0.7" opacity="0.6" />
              <!-- Forward angled gun housing — wedge shape replacing old rect bridge -->
              <polygon points="24,-5 36,-5 44,0 36,4 24,4" fill="#D0D5E5" stroke="#9a9fb0" stroke-width="0.5" />
              <!-- Gun barrel — angled forward -->
              <line x1="40" y1="-2" x2="64" y2="-8" stroke="#1A1428" stroke-width="3.5" stroke-linecap="round" />
              <line x1="40" y1="-2" x2="64" y2="-8" stroke="#C0C8DC" stroke-width="2" stroke-linecap="round" />
              <!-- Mast — forward-swept fork -->
              <line x1="8" y1="-22" x2="8" y2="-44" stroke="#9a9fb0" stroke-width="1.2" />
              <line x1="8" y1="-44" x2="-2" y2="-40" stroke="#00D4FF" stroke-width="0.8" opacity="0.8" />
              <line x1="8" y1="-44" x2="18" y2="-40" stroke="#00D4FF" stroke-width="0.8" opacity="0.8" />
              <circle cx="8" cy="-44" r="1.5" fill="#00D4FF" opacity="0.9" />
              <!-- Waterline stripe -->
              <line x1="-52" y1="15" x2="58" y2="15" stroke="#FF2D8A" stroke-width="0.8" opacity="0.6" />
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

	.unit-sprite :global([stroke="#00D4FF"]) {
		animation: prism-stroke-cyan-subtle 2.8s ease-in-out infinite;
	}

	.unit-sprite :global([stroke="#FF2D8A"]) {
		animation: prism-stroke-pink-subtle 2.8s ease-in-out infinite;
	}

	.unit-sprite :global([fill="#00D4FF"]) {
		animation: prism-fill-cyan-subtle 2.8s ease-in-out infinite;
	}

	.unit-sprite :global([fill="#FF2D8A"]) {
		animation: prism-fill-pink-subtle 2.8s ease-in-out infinite;
	}

	@keyframes prism-stroke-cyan-subtle {
		0%, 100% { stroke: #00D4FF; }
		50% { stroke: #2EA9DE; }
	}

	@keyframes prism-stroke-pink-subtle {
		0%, 100% { stroke: #FF2D8A; }
		50% { stroke: #D651A4; }
	}

	@keyframes prism-fill-cyan-subtle {
		0%, 100% { fill: #00D4FF; }
		50% { fill: #2EA9DE; }
	}

	@keyframes prism-fill-pink-subtle {
		0%, 100% { fill: #FF2D8A; }
		50% { fill: #D651A4; }
	}
</style>
