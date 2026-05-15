<div class="unit-sprite" aria-label="New default marine squad enemy">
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
    </defs><ellipse cx="0" cy="38" rx="66" ry="9" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<polygon
							points="-46,-8 34,-8 50,0 34,8 -46,8"
							fill="#102c44"
							stroke="#071525"
							stroke-width="0.7"
						/>
						<polygon
							points="-46,8 34,8 50,16 34,22 -46,22"
							fill="#071525"
							stroke="#071525"
							stroke-width="0.5"
						/>
						<polygon points="34,8 50,0 54,8 50,16 34,22" fill="#020912" />
						<polygon points="-46,-8 -46,8 -46,22 -50,20 -50,5 -50,-10" fill="#020912" />
						<polygon points="-46,22 34,22 50,28 34,30 -46,30" fill="#040c1a" />
						<polygon
							points="-36,-6 28,-6 40,0 28,6 -36,6"
							fill="#183858"
							stroke="#0d2438"
							stroke-width="0.4"
						/>
						<polygon
							points="-28,-6 -6,-6 -6,-20 -28,-20"
							fill="#1e4060"
							stroke="#153450"
							stroke-width="0.4"
						/>
						<rect
							x="-26"
							y="-16"
							width="18"
							height="3"
							rx="0.5"
							fill="#050e1c"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<polygon
							points="-2,-6 16,-6 16,-18 -2,-18"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.4"
						/>
						<ellipse
							cx="6"
							cy="-22"
							rx="8"
							ry="6"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.5"
						/>
						<circle cx="6" cy="-22" r="4" fill="#153450" />
						<circle cx="6" cy="-22" r="1.5" fill="#050e1c" />
						<line
							x1="6"
							y1="-18"
							x2="6"
							y2="-36"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.8"
						/>
						<line x1="6" y1="-36" x2="-4" y2="-32" stroke="#00e5ff" stroke-width="0.7" opacity="0.6" />
						<line x1="6" y1="-36" x2="16" y2="-32" stroke="#00e5ff" stroke-width="0.7" opacity="0.6" />
						<circle cx="6" cy="-36" r="1.4" fill="#00e5ff" opacity="0.85" />
						<line x1="18" y1="-8" x2="18" y2="-18" stroke="#183858" stroke-width="2.5" />
						<line x1="24" y1="-8" x2="24" y2="-18" stroke="#183858" stroke-width="2.5" />
						<circle cx="18" cy="-20" r="2.5" fill="#102c44" />
						<circle cx="24" cy="-20" r="2.5" fill="#102c44" />
						<line x1="30" y1="-8" x2="30" y2="-16" stroke="#183858" stroke-width="2" />
						<circle cx="30" cy="-18" r="2" fill="#102c44" />
						<line x1="-46" y1="22" x2="50" y2="22" stroke="#00e5ff" stroke-width="0.5" opacity="0.3" />
						<circle cx="48" cy="7" r="1.4" fill="#00e5ff" opacity="0.8" />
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
