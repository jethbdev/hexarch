<div class="unit-sprite" aria-label="New default destroyer enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="140" height="110" viewBox="-70 -55 140 110"><defs>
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
    </defs><ellipse cx="0" cy="38" rx="54" ry="7" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<polygon
							points="-50,-7 34,-7 50,0 34,7 -50,7"
							fill="#0a1e30"
							stroke="#060f1e"
							stroke-width="0.6"
						/>
						<polygon
							points="-50,7 34,7 50,13 34,19 -50,19"
							fill="#081828"
							stroke="#060f1e"
							stroke-width="0.6"
						/>
						<polygon points="34,7 50,0 53,6 50,13 34,19" fill="#050e1c" />
						<polygon points="-50,-7 -50,7 -50,19 -53,17 -53,5 -53,-9" fill="#050e1c" />
						<polygon points="-50,19 34,19 50,25 34,27 -50,27" fill="#071525" />
						<polygon points="-36,-4 36,-4 46,0 36,4 -36,4" fill="#102c44" />
						<polygon
							points="-32,-4 -14,-4 -14,-16 -32,-16"
							fill="#153450"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<rect
							x="-30"
							y="-12"
							width="14"
							height="3"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.9"
						/>
						<circle cx="-26" cy="-10.5" r="0.9" fill="#00e5ff" opacity="0.7" />
						<circle cx="-22" cy="-10.5" r="0.9" fill="#00e5ff" opacity="0.7" />
						<ellipse
							cx="-23"
							cy="-16"
							rx="5"
							ry="3"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.7"
						/>
						<line x1="-23" y1="-13" x2="-23" y2="-8" stroke="#2a6a88" stroke-width="0.7" />
						<polygon
							points="-12,-4 10,-4 10,-18 -12,-18"
							fill="#183858"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<rect
							x="-11"
							y="-14"
							width="20"
							height="3.5"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.9"
						/>
						<circle cx="-7" cy="-12.3" r="1" fill="#00e5ff" opacity="0.8" />
						<circle cx="-3" cy="-12.3" r="1" fill="#00e5ff" opacity="0.8" />
						<circle cx="1" cy="-12.3" r="1" fill="#00e5ff" opacity="0.8" />
						<circle cx="5" cy="-12.3" r="1" fill="#00e5ff" opacity="0.8" />
						<line
							x1="0"
							y1="-18"
							x2="0"
							y2="-44"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.9"
						/>
						<line
							x1="0"
							y1="-44"
							x2="-10"
							y2="-40"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.7"
						/>
						<line x1="0" y1="-44" x2="10" y2="-40" stroke="#00e5ff" stroke-width="0.7" opacity="0.7" />
						<circle cx="0" cy="-44" r="1.5" fill="#00e5ff" opacity="0.9" />
						<ellipse
							cx="27"
							cy="-1.5"
							rx="7"
							ry="4.5"
							fill="#0d2438"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<polygon
							points="20,-4 34,-4 34,-13 20,-13"
							fill="#153450"
							stroke="#0e2840"
							stroke-width="0.4"
						/>
						<line
							x1="32"
							y1="-7"
							x2="56"
							y2="-7"
							stroke="#020912"
							stroke-width="3"
							stroke-linecap="round"
						/>
						<line
							x1="32"
							y1="-7"
							x2="56"
							y2="-7"
							stroke="#102c44"
							stroke-width="1.4"
							stroke-linecap="round"
						/>
						<line
							x1="32"
							y1="-4"
							x2="54"
							y2="-4"
							stroke="#020912"
							stroke-width="2.5"
							stroke-linecap="round"
						/>
						<line
							x1="32"
							y1="-4"
							x2="54"
							y2="-4"
							stroke="#102c44"
							stroke-width="1.2"
							stroke-linecap="round"
						/>
						<line
							x1="-50"
							y1="19"
							x2="50"
							y2="19"
							stroke="#00e5ff"
							stroke-width="0.6"
							opacity="0.35"
						/>
						<circle cx="48" cy="8" r="1.4" fill="#00e5ff" opacity="0.9" />
						<circle cx="-48" cy="13" r="1.2" fill="#00e5ff" opacity="0.65" />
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
