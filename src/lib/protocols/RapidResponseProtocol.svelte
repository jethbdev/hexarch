<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '+15%', lbl: 'Damage' },
		{ val: '1×', lbl: 'Per Rnd' },
		{ val: 'ALL', lbl: 'Units' },
		{ val: '★☆☆', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Trigger',
			value: 'First <strong>reaction attack</strong> each round'
		},
		{
			label: 'Effect',
			value: 'That reaction attack deals <span class="hi">+15% bonus damage</span>'
		}
	];
</script>

<ProtocolCard
	theme="t-orange"
	protocolId="PROT-07"
	cardId="HNT-PROT-07"
	typePill="Counterattack"
	rarity={1}
	authDots={1}
	commanderName="Rurik"
	commanderTitle="Counter-Battery Strategist"
	portraitUrl="/models/commanders/rurik/portrait.png"
	name="Rapid Response"
	role="Counterattack / Reactive"
	flavor="Meet every strike with twice the force."
	{stats}
	{effects}
	intensityLabel="Moderate"
	intensityPct={48}
	footerLeft="Per Round"
	scopeBadge="Global"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<path
				d="M15 3 L17.5 13 L27 15 L17.5 17 L15 27 L12.5 17 L3 15 L12.5 13 Z"
				fill="none"
				stroke="var(--c)"
				stroke-width="1.2"
				opacity="0.4"
			/>
			<path
				d="M15 3 L17 12 L25 15 L17 18 L15 27 L13 18 L5 15 L13 12 Z"
				fill="var(--c)"
				opacity="0.85"
			/>
		</svg>
	{/snippet}

	<!-- Silhouette slot: Fighter Jet -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M10 28 L50 22 L110 26 L115 28 L110 30 L50 30 Z" />
				<path d="M110 26 L120 28 L110 30 Z" />
				<path d="M40 26 L70 28 L40 50 Z" />
				<path d="M40 30 L70 28 L40 10 Z" />
				<path d="M18 26 L28 14 L32 22 Z" />
				<path d="M20 28 L10 22 L16 26 Z" />
				<path d="M20 28 L10 34 L16 30 Z" />
				<ellipse cx="12" cy="28" rx="5" ry="3" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
