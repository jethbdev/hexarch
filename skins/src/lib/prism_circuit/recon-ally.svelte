<div class="unit-sprite" aria-label="Prism Circuit recon ally">
<svg width="120" height="90" viewBox="-60 -45 120 90">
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
<ellipse cx="0" cy="30" rx="48" ry="6" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Slim low chassis -->
              <polygon points="-44,2 42,2 48,6 42,10 -44,10 -48,6" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.7" />
              <!-- Prow wedge -->
              <polygon points="42,2 48,6 54,1 48,-6" fill="#D0D5E5" stroke="#FF2D8A" stroke-width="0.8" />
              <line x1="42" y1="2" x2="54" y2="1" stroke="#FF2D8A" stroke-width="1.2" opacity="0.9" />
              <!-- Stern flat plate -->
              <polygon points="-44,2 -44,10 -50,8 -50,4" fill="#9a9fb0" />
              <!-- Open-frame chassis rails visible -->
              <line x1="-38" y1="2" x2="-38" y2="10" stroke="#9a9fb0" stroke-width="1.5" />
              <line x1="-16" y1="2" x2="-16" y2="10" stroke="#9a9fb0" stroke-width="1.5" />
              <line x1="8" y1="2" x2="8" y2="10" stroke="#9a9fb0" stroke-width="1.5" />
              <line x1="30" y1="2" x2="30" y2="10" stroke="#9a9fb0" stroke-width="1.5" />
              <!-- Slim scout wheels — smaller diameter -->
              <circle cx="-38" cy="16" r="7" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="-38" cy="16" r="4" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="8" cy="16" r="7" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="8" cy="16" r="4" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <circle cx="38" cy="16" r="7" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.7" />
              <circle cx="38" cy="16" r="4" fill="#0a0c14" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Command pod — small octagonal cabin -->
              <polygon points="-8,2 16,2 20,-4 16,-12 -8,-12 -12,-6" fill="#D8DEF0" stroke="#C0C8DC" stroke-width="0.6" />
              <!-- Freq disc integrated into swept fin mast -->
              <line x1="8" y1="-12" x2="14" y2="-36" stroke="#C0C8DC" stroke-width="1.5" />
              <!-- Swept fin backing -->
              <polygon points="8,-12 20,-12 14,-36 6,-36" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" opacity="0.7" />
              <!-- Freq disc on mast -->
              <circle cx="10" cy="-28" r="7.5" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.5" />
              <circle cx="10" cy="-28" r="6" fill="none" stroke="#FF2D8A" stroke-width="1" />
              <circle cx="10" cy="-28" r="3.8" fill="none" stroke="#00D4FF" stroke-width="0.9" />
              <circle cx="10" cy="-28" r="1.8" fill="#00D4FF" opacity="0.9" />
              <circle cx="10" cy="-35" r="1" fill="#C0C8DC" opacity="0.6" />
              <circle cx="10" cy="-21" r="1" fill="#C0C8DC" opacity="0.6" />
              <circle cx="17" cy="-28" r="1" fill="#C0C8DC" opacity="0.6" />
              <circle cx="3" cy="-28" r="1" fill="#C0C8DC" opacity="0.6" />
              <!-- Chevron vent on cabin -->
              <line x1="-6" y1="-2" x2="4" y2="-4" stroke="#FF2D8A" stroke-width="0.7" opacity="0.8" />
              <line x1="-6" y1="0" x2="4" y2="-2" stroke="#FF2D8A" stroke-width="0.7" opacity="0.6" />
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
