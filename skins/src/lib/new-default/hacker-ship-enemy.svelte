<div class="unit-sprite" aria-label="New default hacker ship enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="140" height="105" viewBox="-70 -52 140 105"><defs>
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
    </defs><ellipse cx="0" cy="36" rx="56" ry="7" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<polygon
							points="-50,-8 38,-8 56,0 38,8 -50,8"
							fill="#0a1e30"
							stroke="#060f1e"
							stroke-width="0.6"
						/>
						<polygon
							points="-50,8 38,8 56,16 38,22 -50,22"
							fill="#081828"
							stroke="#060f1e"
							stroke-width="0.5"
						/>
						<polygon points="38,8 56,0 60,8 56,16 38,22" fill="#050e1c" />
						<polygon points="-50,-8 -50,8 -50,22 -54,20 -54,5 -54,-10" fill="#050e1c" />
						<polygon points="-50,22 38,22 56,28 38,30 -50,30" fill="#071525" />
						<polygon points="-40,-6 32,-6 44,0 32,6 -40,6" fill="#102c44" />
						<polygon
							points="-32,-6 -4,-6 -4,-22 -32,-22"
							fill="#153450"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<rect
							x="-30"
							y="-18"
							width="24"
							height="4"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.9"
						/>
						<rect
							x="-30"
							y="-12"
							width="24"
							height="3"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.3"
							opacity="0.6"
						/>
						<polygon
							points="-2,-6 20,-6 20,-22 -2,-22"
							fill="#183858"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<line
							x1="10"
							y1="-22"
							x2="10"
							y2="-44"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.9"
						/>
						<circle cx="10" cy="-44" r="1.5" fill="#00e5ff" opacity="0.9" />
						<ellipse
							cx="10"
							cy="-44"
							rx="14"
							ry="6"
							fill="none"
							stroke="#00e5ff"
							stroke-width="1"
							opacity="0.5"
						/>
						<ellipse
							cx="10"
							cy="-44"
							rx="8"
							ry="3.5"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.4"
						/>
						<rect
							x="26"
							y="-6"
							width="6"
							height="6"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.8"
						/>
						<rect
							x="33"
							y="-6"
							width="6"
							height="6"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.8"
						/>
						<text
							x="10"
							y="-17"
							font-size="5"
							fill="#00e5ff"
							opacity="0.7"
							text-anchor="middle"
							font-family="monospace"
						>
							01010
						</text>
						<text
							x="10"
							y="-10"
							font-size="5"
							fill="#00e5ff"
							opacity="0.5"
							text-anchor="middle"
							font-family="monospace"
						>
							11001
						</text>
						<line
							x1="-50"
							y1="22"
							x2="56"
							y2="22"
							stroke="#00e5ff"
							stroke-width="0.6"
							opacity="0.35"
						/>
						<circle cx="54" cy="7" r="1.4" fill="#00e5ff" opacity="0.9" />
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
