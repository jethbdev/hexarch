<div class="unit-sprite" aria-label="New default anti air enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="130" height="95" viewBox="-65 -47 130 95"><defs>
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
    </defs><ellipse cx="0" cy="38" rx="62" ry="8" fill="#1a0808" opacity="0.45" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<rect
							x="-46"
							y="2"
							width="92"
							height="20"
							rx="2"
							fill="#153450"
							stroke="#0a1e30"
							stroke-width="0.7"
						/>
						<line
							x1="-46"
							y1="8"
							x2="46"
							y2="8"
							stroke="#050e1c"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<line
							x1="-46"
							y1="14"
							x2="46"
							y2="14"
							stroke="#050e1c"
							stroke-width="0.4"
							opacity="0.4"
						/>
						<rect
							x="-30"
							y="-12"
							width="44"
							height="16"
							rx="2"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.6"
						/>
						<ellipse
							cx="0"
							cy="-20"
							rx="14"
							ry="10"
							fill="#153450"
							stroke="#0d2438"
							stroke-width="0.7"
						/>
						<circle cx="0" cy="-20" r="7" fill="#102c44" />
						<circle cx="0" cy="-20" r="3" fill="#081828" />
						<line
							x1="-4"
							y1="-26"
							x2="-42"
							y2="-40"
							stroke="#071525"
							stroke-width="4.5"
							stroke-linecap="round"
						/>
						<line
							x1="-4"
							y1="-26"
							x2="-42"
							y2="-40"
							stroke="#183858"
							stroke-width="2.5"
							stroke-linecap="round"
						/>
						<line
							x1="-4"
							y1="-23"
							x2="-40"
							y2="-37"
							stroke="#0d2438"
							stroke-width="1.2"
							stroke-linecap="round"
						/>
						<line
							x1="4"
							y1="-26"
							x2="42"
							y2="-40"
							stroke="#071525"
							stroke-width="4.5"
							stroke-linecap="round"
						/>
						<line
							x1="4"
							y1="-26"
							x2="42"
							y2="-40"
							stroke="#183858"
							stroke-width="2.5"
							stroke-linecap="round"
						/>
						<line
							x1="4"
							y1="-23"
							x2="40"
							y2="-37"
							stroke="#0d2438"
							stroke-width="1.2"
							stroke-linecap="round"
						/>
						<line
							x1="-6"
							y1="-12"
							x2="-6"
							y2="-24"
							stroke="#2a6a88"
							stroke-width="1"
							opacity="0.8"
						/>
						<line
							x1="-6"
							y1="-24"
							x2="-14"
							y2="-20"
							stroke="#00e5ff"
							stroke-width="0.7"
							opacity="0.6"
						/>
						<line x1="-6" y1="-24" x2="2" y2="-20" stroke="#00e5ff" stroke-width="0.7" opacity="0.6" />
						<circle cx="-6" cy="-24" r="1.2" fill="#00e5ff" opacity="0.8" />
						<circle cx="-40" cy="12" r="9" fill="#060f1e" stroke="#102c44" stroke-width="0.5" />
						<circle cx="-40" cy="12" r="5.5" fill="#040c1a" />
						<circle cx="-40" cy="12" r="2" fill="#020912" />
						<circle cx="4" cy="12" r="9" fill="#060f1e" stroke="#102c44" stroke-width="0.5" />
						<circle cx="4" cy="12" r="5.5" fill="#040c1a" />
						<circle cx="4" cy="12" r="2" fill="#020912" />
						<circle cx="40" cy="12" r="9" fill="#060f1e" stroke="#102c44" stroke-width="0.5" />
						<circle cx="40" cy="12" r="5.5" fill="#040c1a" />
						<circle cx="40" cy="12" r="2" fill="#020912" />
						<line x1="-46" y1="-8" x2="-46" y2="22" stroke="#0a1e30" stroke-width="2.5" />
						<line x1="46" y1="-8" x2="46" y2="22" stroke="#0a1e30" stroke-width="2.5" />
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
