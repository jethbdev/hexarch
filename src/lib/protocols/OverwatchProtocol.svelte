<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '↑DR', lbl: 'Dmg Red' },
		{ val: 'DEF', lbl: 'Trigger' },
		{ val: 'ALL', lbl: 'Units' },
		{ val: '★☆☆', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Trigger',
			value: 'Unit uses a <strong>Defend</strong> action'
		},
		{
			label: 'Effect',
			value:
				'Unit gains <span class="hi">increased damage reduction</span> until start of next turn'
		}
	];
</script>

<ProtocolCard
	theme="t-rose"
	protocolId="PROT-09"
	cardId="HNT-PROT-09"
	typePill="Defense"
	rarity={1}
	authDots={1}
	commanderName="Sable"
	commanderTitle="Precision Sector Sentinel"
	name="Overwatch Protocol"
	role="Defense / Damage Reduction"
	flavor="Hold the line. Let them break against you."
	{stats}
	{effects}
	intensityLabel="Moderate"
	intensityPct={52}
	footerLeft="Per Defend Action"
	scopeBadge="Global"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<path
				d="M15 3 L25 7.5 L25 17.5 Q25 24 15 28 Q5 24 5 17.5 L5 7.5 Z"
				fill="var(--c)"
				opacity="0.1"
				stroke="var(--c)"
				stroke-width="1.3"
			/>
			<path
				d="M15 8 L21 11.5 L21 18 Q21 22.5 15 25 Q9 22.5 9 18 L9 11.5 Z"
				fill="var(--c)"
				opacity="0.2"
			/>
			<line x1="15" y1="12" x2="15" y2="21" stroke="var(--c)" stroke-width="1.8" opacity="0.9" />
			<line
				x1="10.5"
				y1="16.5"
				x2="19.5"
				y2="16.5"
				stroke="var(--c)"
				stroke-width="1.8"
				opacity="0.9"
			/>
		</svg>
	{/snippet}

	<!-- Silhouette slot: Aircraft Carrier -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M4 38 L12 32 L108 32 L116 38 L108 45 L12 45 Z" />
				<rect x="10" y="26" width="100" height="8" rx="1" />
				<rect x="82" y="12" width="16" height="16" rx="1" />
				<rect x="85" y="15" width="4" height="3" rx="0.5" fill="#020912" opacity="0.5" />
				<rect x="92" y="15" width="4" height="3" rx="0.5" fill="#020912" opacity="0.5" />
				<rect x="88" y="6" width="2" height="8" rx="1" />
				<path
					d="M84 8 Q90 4 96 8"
					stroke="var(--c)"
					stroke-width="2"
					fill="none"
					stroke-linecap="round"
				/>
				<path d="M24 26 L30 23 L34 26 L30 26 Z" />
				<path d="M50 26 L56 23 L60 26 L56 26 Z" />
				<path d="M38 26 L44 24 L47 26 L44 26 Z" />
				<line
					x1="14"
					y1="28"
					x2="80"
					y2="28"
					stroke="#020912"
					stroke-width="0.8"
					stroke-dasharray="6 3"
					opacity="0.6"
				/>
				<path d="M14 26 L10 20 L30 20 L30 26 Z" opacity="0.7" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
