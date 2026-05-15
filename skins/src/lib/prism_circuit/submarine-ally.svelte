<div class="unit-sprite" aria-label="Prism Circuit submarine ally">
<svg width="160" height="90" viewBox="-80 -45 160 90">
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
<ellipse cx="0" cy="28" rx="62" ry="6" fill="#0a1840" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Main pressure hull — elongated lens shape -->
              <ellipse cx="0" cy="4" rx="62" ry="13" fill="#D8DEF0" stroke="#C0C8DC" stroke-width="0.8" />
              <!-- Upper hull dome -->
              <ellipse cx="0" cy="0" rx="58" ry="10" fill="#E8EDF5" stroke="#C0C8DC" stroke-width="0.5" />
              <!-- Lower hull -->
              <ellipse cx="0" cy="8" rx="58" ry="8" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" />
              <!-- Hull seam / pink stripe lines -->
              <line x1="-58" y1="4" x2="58" y2="4" stroke="#FF2D8A" stroke-width="0.8" opacity="0.7" />
              <!-- Aft rounded caps -->
              <ellipse cx="52" cy="4" rx="10" ry="10" fill="#D0D5E5" stroke="#C0C8DC" stroke-width="0.5" />
              <ellipse cx="-52" cy="4" rx="10" ry="10" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" />
              <!-- Angled slab fin tower — forward-swept rhomboid, not rectangular -->
              <polygon points="-6,-10 10,-10 16,-30 4,-30" fill="#D8DEF0" stroke="#C0C8DC" stroke-width="0.8" />
              <!-- Tower leading edge pink highlight -->
              <line x1="10" y1="-10" x2="16" y2="-30" stroke="#FF2D8A" stroke-width="1.2" opacity="0.9" />
              <!-- Frequency disc on tower face -->
              <circle cx="5" cy="-20" r="7" fill="#1A1428" stroke="#9a9fb0" stroke-width="0.5" />
              <circle cx="5" cy="-20" r="5.5" fill="none" stroke="#FF2D8A" stroke-width="0.9" />
              <circle cx="5" cy="-20" r="3.5" fill="none" stroke="#00D4FF" stroke-width="0.7" />
              <circle cx="5" cy="-20" r="1.5" fill="#00D4FF" opacity="0.9" />
              <circle cx="5" cy="-27" r="1" fill="#C0C8DC" opacity="0.6" />
              <circle cx="5" cy="-13" r="1" fill="#C0C8DC" opacity="0.6" />
              <circle cx="12" cy="-20" r="1" fill="#C0C8DC" opacity="0.6" />
              <circle cx="-2" cy="-20" r="1" fill="#C0C8DC" opacity="0.6" />
              <!-- Hydroplanes — forward swept fins, replace old rect hatches -->
              <polygon points="-30,-2 -20,-2 -14,-8 -26,-8" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" />
              <polygon points="20,-2 30,-2 36,-8 24,-8" fill="#C0C8DC" stroke="#9a9fb0" stroke-width="0.5" />
              <!-- Towed array sonar cable -->
              <path d="M-58,8 Q-70,12 -75,6" fill="none" stroke="#00D4FF" stroke-width="1" opacity="0.7" />
              <circle cx="-75" cy="6" r="1.5" fill="#00D4FF" opacity="0.7" />
              <!-- Pink hull stripe marks -->
              <line x1="-42" y1="-6" x2="-32" y2="-7" stroke="#FF2D8A" stroke-width="0.6" opacity="0.6" />
              <line x1="26" y1="-6" x2="36" y2="-7" stroke="#FF2D8A" stroke-width="0.6" opacity="0.6" />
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
