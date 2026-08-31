export interface RankTierInfo {
	id: string;
	tier: number;
	name: string;
	minRR: number;
	maxRR: number;
	colorHex: string;
	description: string;
	rewards: string;
	clearance: string;
}

export const RANK_TIERS: RankTierInfo[] = [
	{
		id: 'ensign',
		tier: 1,
		name: 'Ensign',
		minRR: 0,
		maxRR: 299,
		colorHex: '#14b8a6',
		description: 'Standard naval recruit clearance. Focuses on core command tactics and fleet navigation.',
		rewards: 'Seafoam Vector Hull Decals',
		clearance: 'INITIATE CLEARANCE'
	},
	{
		id: 'lieutenant',
		tier: 2,
		name: 'Lieutenant',
		minRR: 300,
		maxRR: 699,
		colorHex: '#3b82f6',
		description: 'Proven field officer capable of coordinating fast skirmishers and reconnaissance wings.',
		rewards: 'Cobalt Camouflage Pattern',
		clearance: 'OPERATIONAL CLEARANCE'
	},
	{
		id: 'commander',
		tier: 3,
		name: 'Commander',
		minRR: 700,
		maxRR: 1099,
		colorHex: '#6366f1',
		description: 'Experienced tactician with mastery over specialized vessel abilities and area denial.',
		rewards: 'Twilight Indigo Barrel Trim',
		clearance: 'TACTICAL COMMAND'
	},
	{
		id: 'captain',
		tier: 4,
		name: 'Captain',
		minRR: 1100,
		maxRR: 1499,
		colorHex: '#a855f7',
		description: 'Elite capital ship captain capable of turning the tide in high-stakes naval engagements.',
		rewards: 'Amethyst Titanium Hull Plating',
		clearance: 'FLEET SUPERVISORY'
	},
	{
		id: 'commodore',
		tier: 5,
		name: 'Commodore',
		minRR: 1500,
		maxRR: 1899,
		colorHex: '#f43f5e',
		description: 'Flotilla leader with deep strategic insight across multi-theatre warfare.',
		rewards: 'Rose Magenta Crest & Sound FX',
		clearance: 'ADMIRALTY STAFF'
	},
	{
		id: 'admiral',
		tier: 6,
		name: 'Admiral',
		minRR: 1900,
		maxRR: 2299,
		colorHex: '#f59e0b',
		description: 'Master naval strategist commanding entire theatre battle groups.',
		rewards: 'Golden Command Aura & Title',
		clearance: 'HIGH COMMAND'
	},
	{
		id: 'fleetadmiral',
		tier: 7,
		name: 'Fleet Admiral',
		minRR: 2300,
		maxRR: 2699,
		colorHex: '#ef4444',
		description: 'Top-tier apex warlord responsible for strategic theatre hegemony.',
		rewards: 'Blazing Crimson Nova Banner',
		clearance: 'SUPREME THEATRE COMMAND'
	},
	{
		id: 'grandadmiral',
		tier: 8,
		name: 'Grand Admiral',
		minRR: 2700,
		maxRR: 9999,
		colorHex: '#c084fc',
		description: 'Pinnacle fleet sovereign. Restricted exclusively to the top global commanders.',
		rewards: 'Prismatic Celestial Wings & Animated Holo-Avatar',
		clearance: 'GLOBAL FLEET SOVEREIGN'
	}
];

export function getRankTierByRR(rr: number): RankTierInfo {
	return RANK_TIERS.find((t) => rr >= t.minRR && (rr <= t.maxRR || t.maxRR === 9999)) ?? RANK_TIERS[0];
}

export function getNextRankTier(rr: number): RankTierInfo | null {
	const current = getRankTierByRR(rr);
	const nextIdx = RANK_TIERS.findIndex((t) => t.id === current.id) + 1;
	return RANK_TIERS[nextIdx] ?? null;
}
