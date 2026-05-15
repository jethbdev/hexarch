<div class="unit-sprite" aria-label="New default carrier enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="170" height="110" viewBox="-85 -55 170 110"><defs>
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
    </defs><ellipse cx="0" cy="42" rx="76" ry="9" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<polygon
							points="-72,-6 62,-6 78,0 62,6 -72,6"
							fill="#0a1e30"
							stroke="#060f1e"
							stroke-width="0.6"
						/>
						<polygon
							points="-72,6 62,6 78,16 62,22 -72,22"
							fill="#081828"
							stroke="#060f1e"
							stroke-width="0.5"
						/>
						<polygon points="62,6 78,0 82,8 78,16 62,22" fill="#050e1c" />
						<polygon points="-72,-6 -72,6 -72,22 -76,20 -76,4 -76,-8" fill="#050e1c" />
						<polygon points="-72,22 62,22 78,30 62,32 -72,32" fill="#071525" />
						<rect
							x="-68"
							y="-6"
							width="130"
							height="12"
							rx="0"
							fill="#1e3a54"
							stroke="#162c42"
							stroke-width="0.4"
						/>
						<line
							x1="-68"
							y1="-4"
							x2="62"
							y2="-4"
							stroke="#2a4860"
							stroke-width="0.4"
							opacity="0.6"
						/>
						<line
							x1="-68"
							y1="5"
							x2="62"
							y2="5"
							stroke="#2a4860"
							stroke-width="0.4"
							opacity="0.6"
						/>
						<line
							x1="-40"
							y1="-6"
							x2="-40"
							y2="6"
							stroke="#2a4860"
							stroke-width="0.4"
							opacity="0.5"
						/>
						<line
							x1="-10"
							y1="-6"
							x2="-10"
							y2="6"
							stroke="#2a4860"
							stroke-width="0.4"
							opacity="0.5"
						/>
						<line
							x1="20"
							y1="-6"
							x2="20"
							y2="6"
							stroke="#2a4860"
							stroke-width="0.4"
							opacity="0.5"
						/>
						<path
							d="M-52,-6 L-52,-12 L-22,-12 L-22,-6"
							fill="#1e3a54"
							stroke="#162c42"
							stroke-width="0.5"
						/>
						<path
							d="M-16,-6 L-16,-14 L20,-14 L20,-6"
							fill="#263f5a"
							stroke="#0e2840"
							stroke-width="0.5"
						/>
						<rect x="-14" y="-20" width="7" height="8" rx="0.5" fill="#1a2e42" stroke="#162636" />
						<rect x="-4" y="-18" width="7" height="6" rx="0.5" fill="#142030" stroke="#162636" />
						<line
							x1="2"
							y1="-14"
							x2="2"
							y2="-40"
							stroke="#2a6a88"
							stroke-width="1.3"
							opacity="0.9"
						/>
						<line
							x1="2"
							y1="-40"
							x2="-10"
							y2="-35"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.7"
						/>
						<line x1="2" y1="-40" x2="14" y2="-35" stroke="#00e5ff" stroke-width="0.8" opacity="0.7" />
						<circle cx="2" cy="-40" r="1.8" fill="#00e5ff" opacity="0.9" />
						<ellipse
							cx="2"
							cy="-40"
							rx="10"
							ry="5"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.9"
							opacity="0.6"
						/>
						<polygon
							points="35,-10 55,-10 55,-18 35,-18"
							fill="#263f5a"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<rect
							x="37"
							y="-16"
							width="16"
							height="3"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.8"
						/>
						<path
							d="M-60,-4 L-68,-3 L-64,-1 L-60,0"
							fill="#102c44"
							stroke="#162c42"
							stroke-width="0.3"
							opacity="0.8"
						/>
						<path
							d="M-60,0 L-68,0 L-64,2 L-60,4"
							fill="#102c44"
							stroke="#162c42"
							stroke-width="0.3"
							opacity="0.8"
						/>
						<line
							x1="-72"
							y1="22"
							x2="78"
							y2="22"
							stroke="#00e5ff"
							stroke-width="0.6"
							opacity="0.35"
						/>
						<circle cx="76" cy="7" r="1.8" fill="#00e5ff" opacity="0.9" />
						<circle cx="-70" cy="13" r="1.5" fill="#00e5ff" opacity="0.65" />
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
