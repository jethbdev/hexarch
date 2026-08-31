<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '2', lbl: 'Rounds' },
		{ val: '+1', lbl: 'Tiles' },
		{ val: 'ALL', lbl: 'Units' },
		{ val: '1×', lbl: 'Per Rnd' }
	];

	const effects = [
		{
			label: 'Trigger',
			value:
				'First <strong>Move</strong> action each turn during rounds <span class="hi">1–2</span>'
		},
		{
			label: 'Effect',
			value: 'That move gains <span class="hi">+1 tile</span> of movement distance'
		}
	];
</script>

<ProtocolCard
	theme="t-blue"
	protocolId="PROT-01"
	cardId="HNT-PROT-01"
	typePill="Mobility"
	rarity={2}
	authDots={2}
	commanderName="Vale"
	commanderTitle="Apex Fleet Interceptor"
	portraitUrl="/models/commanders/vale/portrait.png"
	name="Blitz Doctrine"
	role="Mobility / Early Game"
	flavor="Strike fast. The initiative belongs to those who seize it."
	{stats}
	{effects}
	intensityLabel="Moderate"
	intensityPct={45}
	footerLeft="Active · 2 Rounds"
	scopeBadge="Global"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<polygon points="17,2 7,16 15,16 11,28 23,13 15,13" fill="var(--c)" opacity="0.85" />
			<polygon
				points="17,2 7,16 15,16 11,28 23,13 15,13"
				fill="none"
				stroke="rgba(255,255,255,0.25)"
				stroke-width="0.5"
			/>
			<circle cx="17" cy="2" r="1.5" fill="var(--c)" opacity="0.6" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Destroyer -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M4 36 L20 30 L96 30 L116 36 L96 41 L20 41 Z" />
				<rect x="36" y="20" width="26" height="10" rx="1" />
				<rect x="68" y="27" width="22" height="3" rx="1" />
				<rect x="28" y="12" width="4" height="18" rx="1" />
				<rect x="48" y="16" width="6" height="14" rx="1" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
