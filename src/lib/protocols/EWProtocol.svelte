<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '−1', lbl: 'Cooldown' },
		{ val: '2', lbl: 'Units' },
		{ val: '∞', lbl: 'Duration' },
		{ val: '★★★', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Effect',
			value: 'All abilities gain <span class="hi">−1 cooldown duration</span>'
		},
		{
			label: 'Units',
			chips: ['Hacker Ship', 'Land Hacker']
		}
	];
</script>

<ProtocolCard
	theme="t-green"
	protocolId="PROT-06"
	cardId="HNT-PROT-06"
	typePill="Disruption"
	rarity={3}
	authDots={3}
	commanderName="Nyx"
	commanderTitle="Neural Jammer & EW Specialist"
	name="Electronic Warfare"
	role="Disruption / Intel"
	flavor="Control the signals. Control the battlefield."
	{stats}
	{effects}
	intensityLabel="Very High"
	intensityPct={82}
	footerLeft="Passive · Permanent"
	scopeBadge="2 Units"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<path
				d="M6 25 Q10 18 15 14 Q20 10 24 4"
				stroke="var(--c)"
				stroke-width="1.5"
				fill="none"
				stroke-linecap="round"
			/>
			<circle cx="15" cy="14" r="3" fill="var(--c)" opacity="0.9" />
			<path d="M9 8 Q12 12 15 14" stroke="var(--c)" stroke-width="0.8" fill="none" opacity="0.4" />
			<path
				d="M21 20 Q18 16 15 14"
				stroke="var(--c)"
				stroke-width="0.8"
				fill="none"
				opacity="0.4"
			/>
			<circle cx="6" cy="25" r="2" fill="var(--c)" opacity="0.7" />
			<circle cx="24" cy="4" r="2" fill="var(--c)" opacity="0.7" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Hacker Ship with antenna array -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M8 36 L20 30 L92 30 L110 36 L92 42 L20 42 Z" />
				<rect x="34" y="20" width="40" height="12" rx="1" />
				<rect x="52" y="6" width="4" height="16" rx="1" />
				<path
					d="M46 8 Q54 2 62 8"
					stroke="var(--c)"
					stroke-width="3"
					fill="none"
					stroke-linecap="round"
				/>
				<line
					x1="54"
					y1="6"
					x2="38"
					y2="16"
					stroke="var(--c)"
					stroke-width="2"
					stroke-linecap="round"
				/>
				<line
					x1="54"
					y1="6"
					x2="54"
					y2="14"
					stroke="var(--c)"
					stroke-width="2"
					stroke-linecap="round"
				/>
				<line
					x1="54"
					y1="6"
					x2="70"
					y2="16"
					stroke="var(--c)"
					stroke-width="2"
					stroke-linecap="round"
				/>
				<path
					d="M32 4 Q40 10 36 18"
					stroke="var(--c)"
					stroke-width="1.5"
					fill="none"
					stroke-linecap="round"
					opacity="0.7"
				/>
				<path
					d="M78 4 Q70 10 74 18"
					stroke="var(--c)"
					stroke-width="1.5"
					fill="none"
					stroke-linecap="round"
					opacity="0.7"
				/>
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
