<div class="unit-sprite" aria-label="Prism Circuit tank ally">
<svg width="130" height="95" viewBox="-70 -47 140 95">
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
              <linearGradient id="tankPC" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#E8EDF5" />
                <stop offset="100%" stop-color="#C0C8DC" />
              </linearGradient>
            </defs>
            <ellipse cx="0" cy="36" rx="56" ry="7" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Track skirts — wide flat slabs with chevron details -->
              <rect x="-52" y="8" width="104" height="20" rx="2" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.7" />
              <!-- Track chevron vent cuts -->
              <line x1="-44" y1="11" x2="-36" y2="9" stroke="#FF2D8A" stroke-width="0.8" opacity="0.8" />
              <line x1="-44" y1="16" x2="-36" y2="14" stroke="#FF2D8A" stroke-width="0.8" opacity="0.8" />
              <line x1="-44" y1="21" x2="-36" y2="19" stroke="#FF2D8A" stroke-width="0.8" opacity="0.7" />
              <line x1="28" y1="11" x2="36" y2="9" stroke="#FF2D8A" stroke-width="0.8" opacity="0.8" />
              <line x1="28" y1="16" x2="36" y2="14" stroke="#FF2D8A" stroke-width="0.8" opacity="0.8" />
              <line x1="28" y1="21" x2="36" y2="19" stroke="#FF2D8A" stroke-width="0.8" opacity="0.7" />
              <!-- Road wheels — visible between skirts, flat circles not spheres -->
              <circle cx="-40" cy="18" r="8" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.8" />
              <circle cx="-40" cy="18" r="5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="-14" cy="18" r="8" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.8" />
              <circle cx="-14" cy="18" r="5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="12" cy="18" r="8" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.8" />
              <circle cx="12" cy="18" r="5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="38" cy="18" r="8" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.8" />
              <circle cx="38" cy="18" r="5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Hull body — angular glacis plate, very low profile -->
              <polygon points="-50,-2 46,-2 52,4 52,10 -50,10 -54,6" fill="url(#tankPC)" stroke="#C0C8DC" stroke-width="0.7" />
              <!-- Glacis plate angle -->
              <polygon points="46,-2 52,4 60,-6 54,-14" fill="#D0D5E5" stroke="#C0C8DC" stroke-width="0.6" />
              <!-- Pink glacis edge highlight -->
              <line x1="46" y1="-2" x2="60" y2="-6" stroke="#FF2D8A" stroke-width="1.2" opacity="0.9" />
              <!-- Octagonal turret body -->
              <polygon points="-16,-2 18,-2 24,-8 18,-18 -16,-18 -22,-12 -22,-8" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.7" />
              <!-- Turret top face -->
              <polygon points="-16,-18 18,-18 22,-14 18,-10 -16,-10 -20,-14" fill="#D8DEF0" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Frequency disc on turret top -->
              <circle cx="2" cy="-14" r="6" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.5" />
              <circle cx="2" cy="-14" r="4.5" fill="none" stroke="#FF2D8A" stroke-width="0.9" />
              <circle cx="2" cy="-14" r="2.8" fill="none" stroke="#00D4FF" stroke-width="0.7" />
              <circle cx="2" cy="-14" r="1.2" fill="#00D4FF" opacity="0.9" />
              <circle cx="2" cy="-20" r="0.9" fill="#C0C8DC" opacity="0.6" />
              <circle cx="2" cy="-8" r="0.9" fill="#C0C8DC" opacity="0.6" />
              <circle cx="8" cy="-14" r="0.9" fill="#C0C8DC" opacity="0.6" />
              <circle cx="-4" cy="-14" r="0.9" fill="#C0C8DC" opacity="0.6" />
              <!-- Gun barrel — cylindrical shroud, wider with end cap -->
              <rect x="20" y="-11" width="44" height="6" rx="3" fill="#D0D5E5" stroke="#9a9fb0" stroke-width="0.6" />
              <rect x="20" y="-10" width="44" height="4" rx="2" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.4" />
              <!-- Muzzle brake ring -->
              <circle cx="64" cy="-8" r="4" fill="#1A1428" stroke="#C0C8DC" stroke-width="0.8" />
              <circle cx="64" cy="-8" r="2" fill="#00D4FF" opacity="0.7" />
              <!-- Track links visible top edge -->
              <line x1="-52" y1="8" x2="52" y2="8" stroke="#9a9fb0" stroke-width="1.5" opacity="0.5" />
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
