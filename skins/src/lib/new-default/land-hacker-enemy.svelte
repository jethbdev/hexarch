<div class="unit-sprite" aria-label="New default land hacker enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="110" height="95" viewBox="-55 -47 110 95"><defs>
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
    </defs><ellipse cx="0" cy="32" rx="52" ry="7" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<rect
							x="-40"
							y="2"
							width="80"
							height="22"
							rx="2"
							fill="#153450"
							stroke="#0a1e30"
							stroke-width="0.7"
						/>
						<line
							x1="-40"
							y1="10"
							x2="40"
							y2="10"
							stroke="#050e1c"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<line
							x1="-40"
							y1="16"
							x2="40"
							y2="16"
							stroke="#050e1c"
							stroke-width="0.4"
							opacity="0.4"
						/>
						<rect
							x="-30"
							y="-14"
							width="46"
							height="18"
							rx="2"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.6"
						/>
						<rect
							x="-28"
							y="-12"
							width="42"
							height="7"
							rx="1"
							fill="#0a1e30"
							stroke="#050e1c"
							stroke-width="0.3"
							opacity="0.8"
						/>
						<text
							x="-8"
							y="-7"
							font-size="5"
							fill="#00e5ff"
							opacity="0.8"
							text-anchor="middle"
							font-family="monospace"
						>
							01101
						</text>
						<text
							x="-8"
							y="-1"
							font-size="5"
							fill="#00e5ff"
							opacity="0.6"
							text-anchor="middle"
							font-family="monospace"
						>
							10010
						</text>
						<rect
							x="18"
							y="-14"
							width="12"
							height="10"
							rx="1"
							fill="#0a1e30"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.7"
						/>
						<line
							x1="24"
							y1="-14"
							x2="24"
							y2="-38"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.8"
						/>
						<line
							x1="24"
							y1="-38"
							x2="14"
							y2="-34"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.6"
						/>
						<line
							x1="24"
							y1="-38"
							x2="34"
							y2="-34"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.6"
						/>
						<circle cx="24" cy="-38" r="1.5" fill="#00e5ff" opacity="0.85" />
						<ellipse
							cx="24"
							cy="-38"
							rx="10"
							ry="5"
							fill="none"
							stroke="#00e5ff"
							stroke-width="1"
							opacity="0.5"
						/>
						<ellipse
							cx="24"
							cy="-38"
							rx="6"
							ry="3"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.35"
						/>
						<circle cx="-34" cy="13" r="9" fill="#060f1e" stroke="#102c44" stroke-width="0.6" />
						<circle cx="-34" cy="13" r="5.5" fill="#040c1a" />
						<circle cx="-34" cy="13" r="2" fill="#020912" />
						<circle cx="14" cy="13" r="9" fill="#060f1e" stroke="#102c44" stroke-width="0.6" />
						<circle cx="14" cy="13" r="5.5" fill="#040c1a" />
						<circle cx="14" cy="13" r="2" fill="#020912" />
						<line x1="-40" y1="-10" x2="-40" y2="24" stroke="#0a1e30" stroke-width="2.5" />
						<line x1="40" y1="-8" x2="40" y2="24" stroke="#0a1e30" stroke-width="2.5" />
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
