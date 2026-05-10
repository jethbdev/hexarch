<div class="unit-sprite" aria-label="Default combat-drone enemy">
<svg width="150" height="105" viewBox="-75 -52 150 105">
<defs>
      <filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
<ellipse cx="0" cy="40" rx="40" ry="6" fill="#1a0808" opacity="0.3" />
          <g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<ellipse cx="0" cy="28" rx="34" ry="4" fill="#0a1420" opacity="0.5" />
						<polygon
							points="-32,-4 32,-4 40,0 32,4 -32,4"
							fill="#1c3248"
							stroke="#0e1f30"
							stroke-width="0.7"
						/>
						<polygon points="-32,-4 -32,4 -38,2 -38,-2" fill="#0d1c2c" />
						<polygon points="32,-4 40,0 38,4 32,4" fill="#0d1c2c" />
						<ellipse
							cx="8"
							cy="-1"
							rx="10"
							ry="7"
							fill="#0f2236"
							stroke="#2af"
							stroke-width="0.6"
							opacity="0.9"
						/>
						<ellipse
							cx="9"
							cy="-2"
							rx="6"
							ry="4"
							fill="#0a1928"
							stroke="#2af"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<ellipse cx="10" cy="-2.5" rx="3" ry="2" fill="#1a3a5a" opacity="0.6" />
						<polygon
							points="-28,-4 -28,4 -70,18 -70,-18"
							fill="#162a3e"
							stroke="#0e1f30"
							stroke-width="0.6"
						/>
						<line
							x1="-28"
							y1="0"
							x2="-70"
							y2="0"
							stroke="#1e3a54"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<line
							x1="-48"
							y1="-10"
							x2="-48"
							y2="10"
							stroke="#1a3040"
							stroke-width="0.4"
							opacity="0.5"
						/>
						<polygon
							points="28,-4 28,4 70,18 70,-18"
							fill="#162a3e"
							stroke="#0e1f30"
							stroke-width="0.6"
						/>
						<line x1="28" y1="0" x2="70" y2="0" stroke="#1e3a54" stroke-width="0.5" opacity="0.6" />
						<line
							x1="48"
							y1="-10"
							x2="48"
							y2="10"
							stroke="#1a3040"
							stroke-width="0.4"
							opacity="0.5"
						/>
						<ellipse
							cx="-52"
							cy="0"
							rx="8"
							ry="5"
							fill="#1a2e44"
							stroke="#2af"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<ellipse cx="-52" cy="0" rx="5" ry="3" fill="#0d1928" />
						<ellipse cx="-52" cy="0" rx="2.5" ry="1.5" fill="#3a8aab" opacity="0.5" />
						<ellipse
							cx="52"
							cy="0"
							rx="8"
							ry="5"
							fill="#1a2e44"
							stroke="#2af"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<ellipse cx="52" cy="0" rx="5" ry="3" fill="#0d1928" />
						<ellipse cx="52" cy="0" rx="2.5" ry="1.5" fill="#3a8aab" opacity="0.5" />
						<polygon
							points="-32,-4 -38,-2 -48,-16 -36,-12"
							fill="#162a3e"
							stroke="#0e1f30"
							stroke-width="0.5"
						/>
						<polygon
							points="-32,4 -38,2 -48,16 -36,12"
							fill="#162a3e"
							stroke="#0e1f30"
							stroke-width="0.5"
						/>
						<ellipse
							cx="38"
							cy="0"
							rx="4"
							ry="3"
							fill="#0d1928"
							stroke="#2af"
							stroke-width="0.6"
							opacity="0.8"
						/>
						<circle cx="40" cy="0" r="1.5" fill="#2af" opacity="0.7" />
						<rect
							x="-10"
							y="4"
							width="18"
							height="6"
							rx="1.5"
							fill="#1a2a3e"
							stroke="#2af"
							stroke-width="0.4"
							opacity="0.8"
						/>
						<circle cx="-2" cy="7" r="1" fill="#2af" opacity="0.6" />
						<circle cx="4" cy="7" r="1" fill="#2af" opacity="0.6" />
						<circle cx="-68" cy="0" r="2" fill="#ff4444" opacity="0.8" />
						<circle cx="68" cy="0" r="2" fill="#44ff44" opacity="0.7" />
						<circle cx="38" cy="-3" r="1.2" fill="#2af" opacity="0.9" />
						<line x1="0" y1="-4" x2="0" y2="-28" stroke="#4a7a9b" stroke-width="1" opacity="0.8" />
						<line x1="0" y1="-28" x2="-8" y2="-24" stroke="#2af" stroke-width="0.7" opacity="0.6" />
						<line x1="0" y1="-28" x2="8" y2="-24" stroke="#2af" stroke-width="0.7" opacity="0.6" />
						<circle cx="0" cy="-28" r="1.4" fill="#2af" opacity="0.9" />
					</g>
        </svg>
</div>

<style>
	.unit-sprite {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
