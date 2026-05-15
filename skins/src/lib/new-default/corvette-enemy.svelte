<div class="unit-sprite" aria-label="New default corvette enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="130" height="100" viewBox="-65 -50 130 100"><defs>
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
    </defs><ellipse cx="0" cy="34" rx="52" ry="7" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<polygon
							points="-46,-8 36,-8 54,0 36,8 -46,8"
							fill="#0a1e30"
							stroke="#060f1e"
							stroke-width="0.6"
						/>
						<polygon
							points="-46,8 36,8 54,16 36,22 -46,22"
							fill="#081828"
							stroke="#060f1e"
							stroke-width="0.5"
						/>
						<polygon points="36,8 54,0 58,8 54,16 36,22" fill="#050e1c" />
						<polygon points="-46,-8 -46,8 -46,22 -50,20 -50,6 -50,-10" fill="#050e1c" />
						<polygon points="-46,22 36,22 54,28 36,30 -46,30" fill="#071525" />
						<polygon points="-36,-6 30,-6 42,0 30,6 -36,6" fill="#102c44" />
						<polygon
							points="-28,-6 -8,-6 -8,-20 -28,-20"
							fill="#153450"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<rect
							x="-26"
							y="-16"
							width="16"
							height="3"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.9"
						/>
						<polygon
							points="-4,-6 14,-6 14,-20 -4,-20"
							fill="#183858"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<line
							x1="6"
							y1="-20"
							x2="6"
							y2="-42"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.9"
						/>
						<circle cx="6" cy="-42" r="1.5" fill="#00e5ff" opacity="0.9" />
						<ellipse
							cx="6"
							cy="-30"
							rx="8"
							ry="4"
							fill="none"
							stroke="#00e5ff"
							stroke-width="1.2"
							opacity="0.7"
						/>
						<ellipse
							cx="6"
							cy="-30"
							rx="4"
							ry="2"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.5"
						/>
						<circle cx="6" cy="-30" r="1" fill="#00e5ff" opacity="0.8" />
						<circle
							cx="28"
							cy="0"
							r="6"
							fill="#1a3040"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.7"
						/>
						<circle
							cx="28"
							cy="0"
							r="3"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<line x1="28" y1="-6" x2="28" y2="-14" stroke="#00e5ff" stroke-width="1" opacity="0.6" />
						<line x1="22" y1="0" x2="14" y2="0" stroke="#00e5ff" stroke-width="1" opacity="0.6" />
						<line x1="34" y1="0" x2="42" y2="0" stroke="#00e5ff" stroke-width="1" opacity="0.6" />
						<line x1="24" y1="-4" x2="18" y2="-10" stroke="#00e5ff" stroke-width="0.8" opacity="0.5" />
						<line x1="32" y1="-4" x2="38" y2="-10" stroke="#00e5ff" stroke-width="0.8" opacity="0.5" />
						<line
							x1="-46"
							y1="22"
							x2="54"
							y2="22"
							stroke="#00e5ff"
							stroke-width="0.6"
							opacity="0.35"
						/>
						<circle cx="52" cy="7" r="1.4" fill="#00e5ff" opacity="0.9" />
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
