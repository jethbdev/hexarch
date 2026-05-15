<div class="unit-sprite" aria-label="Prism Circuit battleship ally">
<svg width="160" height="110" viewBox="-80 -55 160 110">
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
              <linearGradient id="hullPC2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#E8EDF5" />
                <stop offset="100%" stop-color="#B8C0D5" />
              </linearGradient>
            </defs>
            <ellipse cx="0" cy="40" rx="68" ry="8" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Main hull — broad flat-top with chamfered prow -->
              <polygon points="-68,-8 52,-8 72,0 52,8 -68,8" fill="url(#hullPC2)" stroke="#C0C8DC" stroke-width="0.8" />
              <!-- Lower hull belt -->
              <polygon points="-68,8 52,8 72,18 52,28 -68,28" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.6" />
              <!-- Prow blade extension -->
              <polygon points="52,-8 72,0 78,-5 64,-16" fill="#1A1428" stroke="#FF2D8A" stroke-width="1" />
              <!-- Stern -->
              <polygon points="-68,-8 -68,28 -74,25 -74,-6" fill="#9a9fb0" />
              <!-- Upper deck flat surface — white top -->
              <rect x="-62" y="-16" width="118" height="10" rx="1" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Pink stripe line on deck edge -->
              <line x1="-62" y1="-16" x2="56" y2="-16" stroke="#FF2D8A" stroke-width="1.2" opacity="0.9" />
              <!-- Command citadel — hexagonal block amidships -->
              <polygon points="-8,-8 12,-8 18,-16 12,-24 -8,-24 -14,-16" fill="#D8DEF0" stroke="#C0C8DC" stroke-width="0.7" />
              <!-- Frequency disc on citadel -->
              <circle cx="2" cy="-16" r="6.5" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.5" />
              <circle cx="2" cy="-16" r="5" fill="none" stroke="#FF2D8A" stroke-width="1" />
              <circle cx="2" cy="-16" r="3" fill="none" stroke="#00D4FF" stroke-width="0.8" />
              <circle cx="2" cy="-16" r="1.2" fill="#00D4FF" opacity="0.95" />
              <circle cx="2" cy="-22" r="1" fill="#C0C8DC" opacity="0.7" />
              <circle cx="2" cy="-10" r="1" fill="#C0C8DC" opacity="0.7" />
              <circle cx="8" cy="-16" r="1" fill="#C0C8DC" opacity="0.7" />
              <circle cx="-4" cy="-16" r="1" fill="#C0C8DC" opacity="0.7" />
              <!-- Fore turret — wedge twin-barrel housing -->
              <polygon points="30,-8 50,-8 56,-2 50,4 30,4" fill="#D0D5E5" stroke="#9a9fb0" stroke-width="0.6" />
              <line x1="48" y1="-4" x2="72" y2="-9" stroke="#1A1428" stroke-width="3.5" stroke-linecap="round" />
              <line x1="48" y1="-4" x2="72" y2="-9" stroke="#C0C8DC" stroke-width="2" stroke-linecap="round" />
              <line x1="48" y1="2" x2="72" y2="-3" stroke="#1A1428" stroke-width="3.5" stroke-linecap="round" />
              <line x1="48" y1="2" x2="72" y2="-3" stroke="#C0C8DC" stroke-width="2" stroke-linecap="round" />
              <!-- Aft turret -->
              <polygon points="-48,-8 -28,-8 -28,4 -48,4 -54,-2" fill="#D0D5E5" stroke="#9a9fb0" stroke-width="0.6" />
              <line x1="-50" y1="-3" x2="-72" y2="-7" stroke="#1A1428" stroke-width="3.5" stroke-linecap="round" />
              <line x1="-50" y1="-3" x2="-72" y2="-7" stroke="#C0C8DC" stroke-width="2" stroke-linecap="round" />
              <line x1="-50" y1="2" x2="-72" y2="-2" stroke="#1A1428" stroke-width="3" stroke-linecap="round" />
              <line x1="-50" y1="2" x2="-72" y2="-2" stroke="#C0C8DC" stroke-width="1.8" stroke-linecap="round" />
              <!-- Signal spire — forward-raked, replaces mast -->
              <line x1="15" y1="-24" x2="28" y2="-48" stroke="#C0C8DC" stroke-width="1.5" />
              <ellipse cx="28" cy="-42" rx="9" ry="4" fill="none" stroke="#00D4FF" stroke-width="0.9" opacity="0.8" />
              <ellipse cx="28" cy="-42" rx="5" ry="2.5" fill="none" stroke="#FF2D8A" stroke-width="0.7" opacity="0.7" />
              <circle cx="28" cy="-42" r="1.5" fill="#00D4FF" opacity="0.9" />
              <!-- Hull chevron vents -->
              <line x1="-55" y1="-4" x2="-44" y2="-6" stroke="#FF2D8A" stroke-width="0.8" opacity="0.7" />
              <line x1="-55" y1="2" x2="-44" y2="0" stroke="#FF2D8A" stroke-width="0.8" opacity="0.7" />
              <!-- Waterline stripe -->
              <line x1="-68" y1="28" x2="72" y2="28" stroke="#FF2D8A" stroke-width="0.8" opacity="0.5" />
              <circle cx="70" cy="9" r="1.8" fill="#00D4FF" opacity="0.9" />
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
