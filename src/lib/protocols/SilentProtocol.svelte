<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '+10', lbl: 'Damage' },
		{ val: '1×', lbl: 'Per Rnd' },
		{ val: 'SUB', lbl: 'Unit' },
		{ val: '★★☆', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Trigger',
			value: 'First stealth attack each round (Submarine)'
		},
		{
			label: 'Effect',
			value: 'That attack deals <span class="hi">+10 bonus damage</span> on top of stealth damage'
		},
		{
			label: 'Unit',
			chips: ['Submarine']
		}
	];
</script>

<ProtocolCard
	theme="t-purple"
	protocolId="PROT-05"
	cardId="HNT-PROT-05"
	typePill="Stealth"
	rarity={2}
	authDots={2}
	commanderName="Kade"
	commanderTitle="Abyssal Phantom"
	name="Silent Running"
	role="Stealth / Assassination"
	flavor="From the deep, death strikes without warning."
	{stats}
	{effects}
	intensityLabel="High"
	intensityPct={65}
	footerLeft="Per Round"
	scopeBadge="Submarine Only"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<path
				d="M4 22 Q8 16 12 20 Q16 24 20 18 Q24 12 27 16"
				stroke="var(--c)"
				stroke-width="1.5"
				fill="none"
				opacity="0.7"
				stroke-linecap="round"
			/>
			<path
				d="M4 16 Q8 11 12 15 Q16 19 20 13 Q24 7 27 10"
				stroke="var(--c)"
				stroke-width="0.8"
				fill="none"
				opacity="0.35"
				stroke-linecap="round"
			/>
			<ellipse
				cx="15"
				cy="17"
				rx="6"
				ry="3.5"
				fill="var(--c)"
				opacity="0.15"
				stroke="var(--c)"
				stroke-width="0.8"
			/>
			<path d="M12 17 L15 11 L18 17" fill="var(--c)" opacity="0.75" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Submarine -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<ellipse cx="60" cy="38" rx="52" ry="10" />
				<rect x="50" y="22" width="18" height="16" rx="2" />
				<rect x="63" y="8" width="3" height="16" rx="1" />
				<rect x="60" y="8" width="9" height="3" rx="1" />
				<ellipse cx="112" cy="38" rx="6" ry="8" />
				<ellipse cx="10" cy="34" rx="4" ry="6" opacity="0.8" />
				<ellipse cx="10" cy="42" rx="4" ry="6" opacity="0.8" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
