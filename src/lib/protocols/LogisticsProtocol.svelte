<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '+1', lbl: 'Tile' },
		{ val: 'SCAN', lbl: 'Trigger' },
		{ val: '5', lbl: 'Units' },
		{ val: '★★☆', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Trigger',
			value: 'After using any <strong>Scan</strong> ability'
		},
		{
			label: 'Effect',
			value:
				'Unit may move <span class="hi">+1 tile</span>. No attacks or offensive abilities after.'
		},
		{
			label: 'Units',
			chips: ['Destroyer', 'Recon', 'Carrier', 'Hacker Ship', 'Land Hacker']
		}
	];
</script>

<ProtocolCard
	theme="t-gold"
	protocolId="PROT-08"
	cardId="HNT-PROT-08"
	typePill="Utility"
	rarity={2}
	authDots={2}
	commanderName="Petra"
	commanderTitle="Chief Supply & Tender Marshal"
	name="Logistics Support"
	role="Utility / Tempo"
	flavor="Scouts that linger become targets. Move."
	{stats}
	{effects}
	intensityLabel=""
	intensityPct={0}
	footerLeft="Per Scan Use"
	scopeBadge="5 Units"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<rect
				x="4"
				y="9"
				width="8"
				height="12"
				rx="1"
				fill="none"
				stroke="var(--c)"
				stroke-width="1.2"
				opacity="0.7"
			/>
			<rect
				x="18"
				y="9"
				width="8"
				height="12"
				rx="1"
				fill="none"
				stroke="var(--c)"
				stroke-width="1.2"
				opacity="0.7"
			/>
			<path d="M12 15 L18 15" stroke="var(--c)" stroke-width="1.5" stroke-dasharray="2 1.5" />
			<path
				d="M15 12 L18 15 L15 18"
				fill="none"
				stroke="var(--c)"
				stroke-width="1.4"
				stroke-linejoin="round"
			/>
			<circle cx="8" cy="15" r="2.5" fill="var(--c)" opacity="0.85" />
			<circle cx="22" cy="15" r="2.5" fill="var(--c)" opacity="0.35" />
		</svg>
	{/snippet}

	<!-- Silhouette slot: Cargo / Supply Ship -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 55" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M6 38 L14 32 L106 32 L114 38 L106 44 L14 44 Z" />
				<rect x="20" y="22" width="18" height="12" rx="1" />
				<rect x="42" y="22" width="18" height="12" rx="1" />
				<rect x="64" y="22" width="18" height="12" rx="1" />
				<rect x="30" y="14" width="16" height="10" rx="1" />
				<rect x="52" y="14" width="16" height="10" rx="1" />
				<rect x="86" y="18" width="18" height="16" rx="1" />
				<rect x="89" y="21" width="4" height="4" rx="0.5" fill="#020912" opacity="0.5" />
				<rect x="97" y="21" width="4" height="4" rx="0.5" fill="#020912" opacity="0.5" />
				<rect x="90" y="10" width="8" height="10" rx="1" />
				<line
					x1="56"
					y1="14"
					x2="46"
					y2="4"
					stroke="var(--c)"
					stroke-width="2"
					stroke-linecap="round"
				/>
				<line
					x1="46"
					y1="4"
					x2="66"
					y2="4"
					stroke="var(--c)"
					stroke-width="2"
					stroke-linecap="round"
				/>
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
