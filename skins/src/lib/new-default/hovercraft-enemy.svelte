<div class="unit-sprite" aria-label="New default hovercraft enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="150" height="100" viewBox="-75 -50 150 100"><defs>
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
    </defs><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<ellipse
							cx="0"
							cy="24"
							rx="60"
							ry="14"
							fill="#102c44"
							stroke="#0a1e30"
							stroke-width="0.7"
						/>
						<ellipse
							cx="0"
							cy="24"
							rx="57"
							ry="12"
							fill="#0a1e30"
							stroke="#060f1e"
							stroke-width="0.4"
						/>
						<ellipse
							cx="-40"
							cy="26"
							rx="14"
							ry="10"
							fill="#081828"
							stroke="#0a1e30"
							stroke-width="0.5"
						/>
						<ellipse
							cx="40"
							cy="26"
							rx="14"
							ry="10"
							fill="#081828"
							stroke="#0a1e30"
							stroke-width="0.5"
						/>
						<ellipse cx="-40" cy="26" rx="10" ry="7" fill="#040c1a" />
						<ellipse cx="40" cy="26" rx="10" ry="7" fill="#040c1a" />
						<ellipse cx="-40" cy="26" rx="5" ry="3.5" fill="#00a8c8" opacity="0.5" />
						<ellipse cx="40" cy="26" rx="5" ry="3.5" fill="#00a8c8" opacity="0.5" />
						<polygon
							points="-50,16 50,16 60,20 50,24 -50,24 -60,20"
							fill="#183858"
							stroke="#0d2438"
							stroke-width="0.5"
						/>
						<rect
							x="-30"
							y="6"
							width="60"
							height="12"
							rx="2"
							fill="#183858"
							stroke="#153450"
							stroke-width="0.5"
						/>
						<rect
							x="-28"
							y="8"
							width="28"
							height="4"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.3"
							opacity="0.7"
						/>
						<circle cx="-22" cy="10" r="0.9" fill="#00e5ff" opacity="0.6" />
						<circle cx="-17" cy="10" r="0.9" fill="#00e5ff" opacity="0.6" />
						<circle cx="-12" cy="10" r="0.9" fill="#00e5ff" opacity="0.6" />
						<polygon
							points="-24,-2 -6,-2 -6,-16 -24,-16"
							fill="#1e4060"
							stroke="#153450"
							stroke-width="0.4"
						/>
						<rect
							x="-22"
							y="-12"
							width="14"
							height="3"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.3"
							opacity="0.8"
						/>
						<polygon
							points="-2,-2 20,-2 20,-16 -2,-16"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.4"
						/>
						<line
							x1="10"
							y1="-16"
							x2="10"
							y2="-38"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.9"
						/>
						<line x1="10" y1="-38" x2="0" y2="-34" stroke="#00e5ff" stroke-width="0.7" opacity="0.6" />
						<line
							x1="10"
							y1="-38"
							x2="20"
							y2="-34"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.6"
						/>
						<circle cx="10" cy="-38" r="1.5" fill="#00e5ff" opacity="0.85" />
						<ellipse
							cx="10"
							cy="-38"
							rx="8"
							ry="4"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.55"
						/>
						<rect
							x="24"
							y="-2"
							width="8"
							height="8"
							rx="0.5"
							fill="#0a1e30"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<rect
							x="34"
							y="-2"
							width="8"
							height="8"
							rx="0.5"
							fill="#0a1e30"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<ellipse
							cx="-40"
							cy="34"
							rx="12"
							ry="4"
							fill="#081828"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.5"
						/>
						<ellipse
							cx="40"
							cy="34"
							rx="12"
							ry="4"
							fill="#081828"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.5"
						/>
						<circle cx="58" cy="18" r="1.4" fill="#00e5ff" opacity="0.85" />
						<circle cx="-58" cy="22" r="1.2" fill="#00e5ff" opacity="0.6" />
					</g></svg>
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
