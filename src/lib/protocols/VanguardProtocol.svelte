<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '+15%', lbl: 'Damage' },
		{ val: '1×', lbl: 'Per Rnd' },
		{ val: 'ALL', lbl: 'Units' },
		{ val: '★★☆', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Trigger',
			value: 'First <strong>offensive action</strong> each round from any allied unit'
		},
		{
			label: 'Effect',
			value: 'That attack deals <span class="hi">+15% bonus damage</span>'
		}
	];
</script>

<ProtocolCard
	theme="t-amber"
	protocolId="PROT-10"
	cardId="HNT-PROT-10"
	typePill="Offense"
	rarity={2}
	authDots={2}
	commanderName="Aurelia"
	commanderTitle="First Spear Vanguard"
	name="Vanguard Strike"
	role="Offense / First Strike"
	flavor="Who strikes first, strikes hardest."
	{stats}
	{effects}
	intensityLabel="Moderate-High"
	intensityPct={58}
	footerLeft="Per Round"
	scopeBadge="Global"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<line x1="8" y1="8" x2="22" y2="22" stroke="var(--c)" stroke-width="1.5" opacity="0.8" />
			<line x1="22" y1="8" x2="8" y2="22" stroke="var(--c)" stroke-width="1.5" opacity="0.8" />
			<circle cx="15" cy="15" r="4" fill="var(--c)" opacity="0.9" />
			<circle
				cx="15"
				cy="15"
				r="7"
				stroke="var(--c)"
				stroke-width="0.7"
				fill="none"
				opacity="0.4"
			/>
			<circle cx="8" cy="8" r="2" fill="var(--c)" opacity="0.5" />
			<circle cx="22" cy="8" r="2" fill="var(--c)" opacity="0.5" />
			<circle cx="8" cy="22" r="2" fill="var(--c)" opacity="0.5" />
			<circle cx="22" cy="22" r="2" fill="var(--c)" opacity="0.5" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Dreadnought -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M4 36 L16 28 L96 28 L116 34 L116 38 L96 44 L16 44 Z" />
				<rect x="28" y="16" width="52" height="14" rx="1" />
				<rect x="38" y="8" width="30" height="10" rx="1" />
				<rect x="48" y="2" width="12" height="8" rx="1" />
				<rect x="74" y="25" width="6" height="4" rx="0.5" />
				<rect x="80" y="25" width="6" height="4" rx="0.5" />
				<rect x="80" y="22" width="30" height="5" rx="1" />
				<rect x="110" y="23" width="8" height="3" rx="1" />
				<rect x="16" y="25" width="16" height="5" rx="1" />
				<rect x="8" y="26" width="12" height="3" rx="1" />
				<rect x="44" y="4" width="7" height="14" rx="1" />
				<rect x="56" y="4" width="7" height="14" rx="1" />
				<rect x="50" y="0" width="2" height="6" rx="1" />
				<line
					x1="46"
					y1="2"
					x2="56"
					y2="2"
					stroke="var(--c)"
					stroke-width="1.5"
					stroke-linecap="round"
				/>
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
