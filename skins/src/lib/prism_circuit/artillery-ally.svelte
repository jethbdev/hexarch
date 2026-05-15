<div class="unit-sprite" aria-label="Prism Circuit artillery ally">
<svg width="140" height="95" viewBox="-75 -47 150 95">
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
<ellipse cx="0" cy="36" rx="62" ry="7" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Track/wheel base -->
              <rect x="-55" y="8" width="110" height="20" rx="2" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.6" />
              <circle cx="-44" cy="18" r="9" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="-44" cy="18" r="5.5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="-12" cy="18" r="9" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="-12" cy="18" r="5.5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="22" cy="18" r="9" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="22" cy="18" r="5.5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="50" cy="18" r="9" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="50" cy="18" r="5.5" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Hull body — stepped deck panels -->
              <polygon points="-52,0 52,0 56,4 56,10 -52,10 -56,6" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.7" />
              <polygon points="-52,0 -52,10 -34,10 -34,-8 -16,-8 -16,0" fill="#D0D5E5" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Aft equipment box — angular housing for the gun mount -->
              <polygon points="14,0 50,0 54,4 50,8 14,8 10,4" fill="#D8DEF0" stroke="#C0C8DC" stroke-width="0.6" />
              <!-- Gun elevation mechanism — triangular mount -->
              <polygon points="14,0 30,0 30,-16 20,-16" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" />
              <!-- Very long smooth-bore barrel — distinctive SPG silhouette -->
              <line x1="28" y1="-10" x2="68" y2="-32" stroke="#1A1428" stroke-width="6" stroke-linecap="round" />
              <line x1="28" y1="-10" x2="68" y2="-32" stroke="#E8EDF5" stroke-width="3.5" stroke-linecap="round" />
              <line x1="28" y1="-10" x2="68" y2="-32" stroke="#C0C8DC" stroke-width="2" stroke-linecap="round" />
              <!-- Muzzle emitter ring -->
              <circle cx="68" cy="-32" r="3.5" fill="#1A1428" stroke="#FF2D8A" stroke-width="1" />
              <circle cx="68" cy="-32" r="1.5" fill="#FF2D8A" opacity="0.9" />
              <!-- Freq disc radar boom — replacing old turret dome -->
              <line x1="-20" y1="-8" x2="-28" y2="-32" stroke="#C0C8DC" stroke-width="1.5" />
              <circle cx="-28" cy="-32" r="10" fill="#1A1428" stroke="#C0C8DC" stroke-width="0.7" />
              <circle cx="-28" cy="-32" r="8" fill="none" stroke="#FF2D8A" stroke-width="1.2" />
              <circle cx="-28" cy="-32" r="5" fill="none" stroke="#00D4FF" stroke-width="1" />
              <circle cx="-28" cy="-32" r="2.5" fill="#00D4FF" opacity="0.9" />
              <circle cx="-28" cy="-42" r="1.2" fill="#C0C8DC" opacity="0.7" />
              <circle cx="-28" cy="-22" r="1.2" fill="#C0C8DC" opacity="0.7" />
              <circle cx="-18" cy="-32" r="1.2" fill="#C0C8DC" opacity="0.7" />
              <circle cx="-38" cy="-32" r="1.2" fill="#C0C8DC" opacity="0.7" />
              <!-- Chevron vents on hull -->
              <line x1="-10" y1="1" x2="0" y2="-1" stroke="#FF2D8A" stroke-width="0.7" opacity="0.7" />
              <line x1="-10" y1="5" x2="0" y2="3" stroke="#FF2D8A" stroke-width="0.7" opacity="0.7" />
              <!-- Deck pink stripe -->
              <line x1="-52" y1="0" x2="52" y2="0" stroke="#FF2D8A" stroke-width="0.6" opacity="0.5" />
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
