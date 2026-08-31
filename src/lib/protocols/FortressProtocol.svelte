<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '1×', lbl: 'Match' },
		{ val: 'CP', lbl: 'Target' },
		{ val: 'NEG', lbl: 'Capture' },
		{ val: '★★★', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Trigger',
			value: 'First successful enemy capture attempt on your <strong>Control Point</strong>'
		},
		{
			label: 'Effect',
			value: 'Capture is <span class="hi">negated</span> — control point remains yours'
		},
		{
			label: 'Limit',
			value: 'Once per match only'
		}
	];
</script>

<ProtocolCard
	theme="t-gold"
	protocolId="PROT-02"
	cardId="HNT-PROT-02"
	typePill="Defense"
	rarity={3}
	authDots={3}
	commanderName="Brann"
	commanderTitle="Iron Bastion Warlord"
	name="Fortress Protocol"
	role="Defense / Control Point"
	flavor="Every wall holds once. Make it count."
	{stats}
	{effects}
	intensityLabel="High"
	intensityPct={72}
	footerLeft="Once per match"
	scopeBadge="Control Point"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<path
				d="M15 3 L27 8 L27 18 Q27 25 15 28 Q3 25 3 18 L3 8 Z"
				fill="var(--c)"
				opacity="0.1"
				stroke="var(--c)"
				stroke-width="1.2"
			/>
			<rect x="5" y="7" width="4" height="5" rx="0.5" fill="var(--c)" opacity="0.8" />
			<rect x="13" y="7" width="4" height="5" rx="0.5" fill="var(--c)" opacity="0.8" />
			<rect x="21" y="7" width="4" height="5" rx="0.5" fill="var(--c)" opacity="0.8" />
			<rect x="12" y="17" width="6" height="8" rx="0.5" fill="var(--c)" opacity="0.6" />
			<rect x="5" y="12" width="20" height="1" fill="var(--c)" opacity="0.3" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Castle / Fort -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<rect x="8" y="32" width="104" height="22" rx="1" />
				<rect x="8" y="26" width="10" height="8" />
				<rect x="24" y="26" width="10" height="8" />
				<rect x="40" y="26" width="10" height="8" />
				<rect x="56" y="26" width="10" height="8" />
				<rect x="72" y="26" width="10" height="8" />
				<rect x="88" y="26" width="10" height="8" />
				<rect x="104" y="26" width="8" height="8" />
				<rect x="4" y="14" width="22" height="40" rx="1" />
				<rect x="4" y="8" width="5" height="8" />
				<rect x="13" y="8" width="5" height="8" />
				<rect x="22" y="8" width="5" height="8" />
				<rect x="94" y="14" width="22" height="40" rx="1" />
				<rect x="94" y="8" width="5" height="8" />
				<rect x="103" y="8" width="5" height="8" />
				<rect x="112" y="8" width="5" height="8" />
				<path d="M50 54 L50 40 Q60 32 70 40 L70 54 Z" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
