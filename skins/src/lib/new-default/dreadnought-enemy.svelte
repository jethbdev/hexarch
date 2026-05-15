<div class="unit-sprite" aria-label="New default dreadnought enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="-90 -60 180 120"><defs>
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
    </defs><ellipse cx="0" cy="34" rx="55" ry="8" fill="#1a0808" opacity="0.45" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						<ellipse cx="0" cy="46" rx="82" ry="10" fill="#000" opacity="0.5" />
						<polygon
							points="-76,-14 58,-14 82,0 58,14 -76,14"
							fill="#182c40"
							stroke="#060f1e"
							stroke-width="0.9"
						/>
						<polygon
							points="-76,14 58,14 82,26 58,36 -76,36"
							fill="#0e1c2e"
							stroke="#060f1e"
							stroke-width="0.7"
						/>
						<polygon points="58,14 82,0 88,12 82,26 58,36" fill="#020912" />
						<polygon points="-76,-14 -76,14 -76,36 -82,33 -82,10 -82,-16" fill="#020912" />
						<polygon points="-76,36 58,36 82,44 58,46 -76,46" fill="#0c1a28" />
						<polygon points="-68,-10 62,-10 74,0 62,10 -68,10" fill="#0d2438" />
						<polygon points="-60,-10 -30,-10 -30,-28 -60,-28" fill="#263f5a" />
						<rect
							x="-58"
							y="-24"
							width="26"
							height="5"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.9"
						/>
						<circle cx="-52" cy="-21.5" r="1.1" fill="#00e5ff" opacity="0.7" />
						<circle cx="-46" cy="-21.5" r="1.1" fill="#00e5ff" opacity="0.7" />
						<circle cx="-40" cy="-21.5" r="1.1" fill="#00e5ff" opacity="0.7" />
						<polygon
							points="-16,-10 16,-10 16,-30 -16,-30"
							fill="#183858"
							stroke="#0e2840"
							stroke-width="0.5"
						/>
						<rect
							x="-14"
							y="-26"
							width="28"
							height="5"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.9"
						/>
						<circle cx="-8" cy="-23.5" r="1.1" fill="#00e5ff" opacity="0.8" />
						<circle cx="-2" cy="-23.5" r="1.1" fill="#00e5ff" opacity="0.8" />
						<circle cx="4" cy="-23.5" r="1.1" fill="#00e5ff" opacity="0.8" />
						<circle cx="10" cy="-23.5" r="1.1" fill="#00e5ff" opacity="0.8" />
						<line
							x1="0"
							y1="-30"
							x2="0"
							y2="-52"
							stroke="#2a6a88"
							stroke-width="1.6"
							opacity="0.9"
						/>
						<line x1="0" y1="-52" x2="-16" y2="-45" stroke="#00e5ff" stroke-width="1" opacity="0.7" />
						<line x1="0" y1="-52" x2="16" y2="-45" stroke="#00e5ff" stroke-width="1" opacity="0.7" />
						<circle cx="0" cy="-52" r="2.2" fill="#00e5ff" opacity="0.9" />
						<ellipse
							cx="0"
							cy="-52"
							rx="12"
							ry="5"
							fill="none"
							stroke="#00e5ff"
							stroke-width="1"
							opacity="0.55"
						/>
						<ellipse
							cx="-55"
							cy="0"
							rx="14"
							ry="8"
							fill="#172a3e"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.7"
						/>
						<polygon points="-69,-8 -41,-8 -41,-22 -69,-22" fill="#183858" />
						<line
							x1="-68"
							y1="-4"
							x2="-28"
							y2="-4"
							stroke="#020912"
							stroke-width="6"
							stroke-linecap="round"
						/>
						<line
							x1="-68"
							y1="-4"
							x2="-28"
							y2="-4"
							stroke="#102c44"
							stroke-width="3"
							stroke-linecap="round"
						/>
						<line
							x1="-68"
							y1="4"
							x2="-30"
							y2="4"
							stroke="#020912"
							stroke-width="5"
							stroke-linecap="round"
						/>
						<line
							x1="-68"
							y1="4"
							x2="-30"
							y2="4"
							stroke="#102c44"
							stroke-width="2.5"
							stroke-linecap="round"
						/>
						<ellipse
							cx="55"
							cy="0"
							rx="14"
							ry="8"
							fill="#172a3e"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.7"
						/>
						<polygon points="41,-8 69,-8 69,-22 41,-22" fill="#183858" />
						<line
							x1="40"
							y1="-4"
							x2="86"
							y2="-4"
							stroke="#020912"
							stroke-width="6"
							stroke-linecap="round"
						/>
						<line
							x1="40"
							y1="-4"
							x2="86"
							y2="-4"
							stroke="#102c44"
							stroke-width="3"
							stroke-linecap="round"
						/>
						<line
							x1="40"
							y1="4"
							x2="84"
							y2="4"
							stroke="#020912"
							stroke-width="5"
							stroke-linecap="round"
						/>
						<line
							x1="40"
							y1="4"
							x2="84"
							y2="4"
							stroke="#102c44"
							stroke-width="2.5"
							stroke-linecap="round"
						/>
						<rect x="-14" y="-10" width="6" height="10" rx="0.5" fill="#1a2e42" stroke="#162636" />
						<rect x="-6" y="-9" width="6" height="9" rx="0.5" fill="#142030" stroke="#162636" />
						<rect x="4" y="-9" width="6" height="9" rx="0.5" fill="#142030" stroke="#162636" />
						<line x1="-76" y1="36" x2="82" y2="36" stroke="#00e5ff" stroke-width="0.8" opacity="0.4" />
						<circle cx="80" cy="12" r="2" fill="#00e5ff" opacity="0.9" />
						<circle cx="-74" cy="22" r="1.8" fill="#00e5ff" opacity="0.65" />
						<rect
							x="-30"
							y="-10"
							width="8"
							height="8"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<rect
							x="-20"
							y="-10"
							width="8"
							height="8"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<rect
							x="14"
							y="-10"
							width="8"
							height="8"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<rect
							x="24"
							y="-10"
							width="8"
							height="8"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.8"
						/>
						<rect
							x="34"
							y="-10"
							width="8"
							height="8"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.5"
							opacity="0.8"
						/>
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
