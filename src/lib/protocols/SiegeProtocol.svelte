<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '+1', lbl: 'Radius' },
		{ val: 'REV', lbl: 'Tiles' },
		{ val: '4', lbl: 'Units' },
		{ val: '★★★', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Effect',
			value:
				'AoE abilities gain <span class="hi">+1 radius</span>. Tiles hit are <span class="hi">revealed</span> until end of round.'
		},
		{
			label: 'Units',
			chips: ['Battleship', 'Artillery', 'Flame Tank', 'Dreadnought']
		}
	];
</script>

<ProtocolCard
	theme="t-red"
	protocolId="PROT-04"
	cardId="HNT-PROT-04"
	typePill="Offense"
	rarity={3}
	authDots={3}
	commanderName="Draven"
	commanderTitle="Bulwark Demolisher"
	name="Siege Mode"
	role="Offense / Area of Effect"
	flavor="Rain fire. Leave nothing standing."
	{stats}
	{effects}
	intensityLabel="Very High"
	intensityPct={90}
	footerLeft="Passive · Permanent"
	scopeBadge="4 Units"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<circle cx="15" cy="15" r="4.5" fill="var(--c)" opacity="0.9" />
			<circle
				cx="15"
				cy="15"
				r="8"
				stroke="var(--c)"
				stroke-width="0.8"
				fill="none"
				opacity="0.5"
				stroke-dasharray="3 2"
			/>
			<circle
				cx="15"
				cy="15"
				r="11.5"
				stroke="var(--c)"
				stroke-width="0.5"
				fill="none"
				opacity="0.25"
				stroke-dasharray="2 3"
			/>
			<line x1="15" y1="1" x2="15" y2="6" stroke="var(--c)" stroke-width="1.4" opacity="0.8" />
			<line x1="15" y1="24" x2="15" y2="29" stroke="var(--c)" stroke-width="1.4" opacity="0.8" />
			<line x1="1" y1="15" x2="6" y2="15" stroke="var(--c)" stroke-width="1.4" opacity="0.8" />
			<line x1="24" y1="15" x2="29" y2="15" stroke="var(--c)" stroke-width="1.4" opacity="0.8" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Battleship -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M6 36 L16 28 L100 28 L114 36 L100 43 L16 43 Z" />
				<rect x="32" y="18" width="46" height="12" rx="1" />
				<rect x="44" y="10" width="20" height="10" rx="1" />
				<rect x="72" y="25" width="5" height="3" rx="1" />
				<rect x="77" y="25" width="5" height="3" rx="1" />
				<rect x="77" y="22" width="20" height="5" rx="1" />
				<rect x="97" y="23" width="16" height="3" rx="1" />
				<rect x="22" y="25" width="14" height="5" rx="1" />
				<rect x="14" y="26" width="12" height="3" rx="1" />
				<rect x="52" y="6" width="8" height="12" rx="1" />
				<rect x="56" y="2" width="2" height="8" rx="1" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
