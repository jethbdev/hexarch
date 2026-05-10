// ═══════════════════════════════════════════════════════
// Shared mock data for player client pages
// ═══════════════════════════════════════════════════════

export interface UnitAbility {
	name: string;
	type: string;
	description: string;
	cooldown: number;
}

export interface Unit {
	id: string;
	name: string;
	role: string;
	cat: 'sea' | 'land' | 'amphibious';
	hp: number;
	move: number;
	range: number;
	damage: number | string;
	vision: number;
	ability: UnitAbility;
}

export interface SkinEntry {
	name: string;
	rarity: 'common' | 'rare' | 'epic' | 'legendary';
	icon: string;
}

export interface Bundle {
	id: string;
	name: string;
	desc: string;
	units: string[];
	price: number;
	sale: number;
	disc: string;
	color: string;
	bg: string;
	textColor?: string;
	featured: boolean;
}

export interface ShopSkin {
	name: string;
	unit: string;
	price: number;
	rarity: 'common' | 'rare' | 'epic' | 'legendary';
	icon: string;
	color: string;
}

export interface Message {
	id: number;
	cat: 'system' | 'social';
	sender: string;
	subject: string;
	time: string;
	unread: boolean;
	body: string;
	actions: string[];
}

export interface LeaderboardEntry {
	rank: number;
	name: string;
	wins: number;
	rate: string;
	pts: number;
	you?: boolean;
}

export interface MatchEntry {
	result: 'W' | 'L';
	map: string;
	opponent: string;
	turns: number;
	rr: number;
	time: string;
}

// ─── Settings Row Types ─────────────────────────────────
export interface SettingsRow {
	type: 'toggle' | 'keybind' | 'range' | 'select' | 'readonly';
	label: string;
	desc?: string;
	key: string;
	on?: boolean;
	val?: string | number;
	options?: string[];
}

// ─── Player Profile ────────────────────────────────────
export const PLAYER = {
	name: 'ADM_Alpha',
	initial: 'A',
	level: 41,
	rank: 'ADMIRAL',
	rankTier: 'GOLD',
	xpCurrent: 6820,
	xpMax: 10000,
	credits: 1000,
	inboxUnread: 3,
	season: 4,
	seasonName: 'IRON TEMPEST',
	seasonEndsIn: '27d 14h',
	rr: 1842,
	rrNext: 2000,
	rrPrev: 1600,
	globalRank: 138,
	seasonPoints: 4820
};

// ─── Combat Stats ──────────────────────────────────────
export const STATS = [
	{ key: 'WIN RATE', val: '61%', cls: 'green' as const },
	{ key: 'WINS', val: '42', cls: 'blue' as const },
	{ key: 'LOSSES', val: '27', cls: 'red' as const },
	{ key: 'STREAK', val: '5', cls: 'green' as const, fire: true },
	{ key: 'AVG TURNS', val: '14.2', cls: '' as const },
	{ key: 'GLOBAL RANK', val: '#138', cls: 'gold' as const },
	{ key: 'TOTAL POINTS', val: '4,820', cls: 'blue' as const }
];

// ─── Recent Matches ────────────────────────────────────
export const MATCHES: MatchEntry[] = [
	{
		result: 'W',
		map: 'Shattered Atoll',
		opponent: 'vs. CrimsonTide',
		turns: 18,
		rr: +24,
		time: '12m ago'
	},
	{
		result: 'L',
		map: 'Iron Depths',
		opponent: 'vs. StormHawk99',
		turns: 22,
		rr: -18,
		time: '2h ago'
	},
	{
		result: 'W',
		map: 'Coral Ridge',
		opponent: 'vs. NavalGhost',
		turns: 14,
		rr: +21,
		time: '5h ago'
	},
	{
		result: 'W',
		map: 'Abyssal Gate',
		opponent: 'vs. Ironclad_X',
		turns: 16,
		rr: +19,
		time: '1d ago'
	},
	{
		result: 'L',
		map: 'Tidal Fortress',
		opponent: 'vs. VoidBreaker',
		turns: 20,
		rr: -16,
		time: '2d ago'
	},
	{
		result: 'W',
		map: 'Shattered Atoll',
		opponent: 'vs. TempestRise',
		turns: 12,
		rr: +22,
		time: '3d ago'
	},
	{
		result: 'W',
		map: 'Coral Ridge',
		opponent: 'vs. CrimsonTide',
		turns: 15,
		rr: +20,
		time: '4d ago'
	}
];

// ─── Units ──────────────────────────────────────────────
export const UNITS: Unit[] = [
	{
		id: 'destroyer',
		name: 'Destroyer',
		role: 'Scout / Anti-Stealth / Skirmisher',
		cat: 'sea',
		hp: 90,
		move: 4,
		range: 2,
		damage: 25,
		vision: 4,
		ability: {
			name: 'Sonar Sweep',
			type: 'Recon',
			description: 'Reveal hidden units in a 3-tile radius',
			cooldown: 3
		}
	},
	{
		id: 'battleship',
		name: 'Battleship',
		role: 'Heavy Artillery / Frontline',
		cat: 'sea',
		hp: 180,
		move: 2,
		range: 4,
		damage: 45,
		vision: 3,
		ability: { name: 'Naval Barrage', type: 'AoE', description: 'Bombard target area', cooldown: 3 }
	},
	{
		id: 'submarine',
		name: 'Submarine',
		role: 'Stealth / Assassin',
		cat: 'sea',
		hp: 70,
		move: 3,
		range: 2,
		damage: '50 (from stealth) / 30 (normal)',
		vision: 2,
		ability: {
			name: 'Dive',
			type: 'Stealth',
			description: 'Become hidden for 2 rounds',
			cooldown: 4
		}
	},
	{
		id: 'carrier',
		name: 'Carrier',
		role: 'Support / Vision Control',
		cat: 'sea',
		hp: 140,
		move: 2,
		range: 1,
		damage: 15,
		vision: 6,
		ability: {
			name: 'Drone Recon / Airstrike',
			type: 'Recon / Utility',
			description: 'Choose reveal zone or light strike',
			cooldown: 3
		}
	},
	{
		id: 'corvette',
		name: 'Corvette',
		role: 'Disruption / Utility',
		cat: 'sea',
		hp: 100,
		move: 4,
		range: 2,
		damage: 20,
		vision: 3,
		ability: {
			name: 'EMP Pulse',
			type: 'Disruption',
			description: 'Disable enemy ability next turn',
			cooldown: 3
		}
	},
	{
		id: 'hacker-ship',
		name: 'Hacker Ship',
		role: 'Intel / Utility',
		cat: 'sea',
		hp: 80,
		move: 3,
		range: 2,
		damage: 15,
		vision: 5,
		ability: {
			name: 'Intercept Signals',
			type: 'Intel',
			description: 'Reveal enemy cooldowns/tactical data',
			cooldown: 4
		}
	},
	{
		id: 'dreadnought',
		name: 'Dreadnought',
		role: 'Siege / Late Game',
		cat: 'sea',
		hp: 220,
		move: 1,
		range: 5,
		damage: 60,
		vision: 4,
		ability: {
			name: 'Apocalypse Cannon',
			type: 'Siege',
			description: 'Massive AoE strike',
			cooldown: 5
		}
	},
	{
		id: 'tank',
		name: 'Tank',
		role: 'Assault / Frontline',
		cat: 'land',
		hp: 160,
		move: 3,
		range: 2,
		damage: 40,
		vision: 3,
		ability: {
			name: 'Armor Push',
			type: 'Assault',
			description: 'Ignore reaction attacks this turn',
			cooldown: 3
		}
	},
	{
		id: 'artillery',
		name: 'Artillery',
		role: 'Siege / AoE',
		cat: 'land',
		hp: 80,
		move: 2,
		range: 5,
		damage: 45,
		vision: 4,
		ability: {
			name: 'Cluster Strike',
			type: 'AoE',
			description: 'Bombard target area',
			cooldown: 3
		}
	},
	{
		id: 'recon',
		name: 'Recon',
		role: 'Scout / Spotter',
		cat: 'land',
		hp: 70,
		move: 5,
		range: 2,
		damage: 20,
		vision: 6,
		ability: {
			name: 'Mark Target',
			type: 'Recon',
			description: 'Increase next allied damage',
			cooldown: 2
		}
	},
	{
		id: 'land-hacker',
		name: 'Land Hacker',
		role: 'Intel / Utility',
		cat: 'land',
		hp: 75,
		move: 3,
		range: 3,
		damage: 10,
		vision: 5,
		ability: {
			name: 'Radar Breach',
			type: 'Intel',
			description: 'Reveal enemy movement/cooldowns',
			cooldown: 4
		}
	},
	{
		id: 'anti-air',
		name: 'Anti-Air',
		role: 'Utility / Counter',
		cat: 'land',
		hp: 110,
		move: 2,
		range: 4,
		damage: 25,
		vision: 4,
		ability: {
			name: 'Drone Jam',
			type: 'Counter',
			description: 'Disrupt drones/recon scans',
			cooldown: 3
		}
	},
	{
		id: 'flame-tank',
		name: 'Flame Tank',
		role: 'Brawler / AoE',
		cat: 'land',
		hp: 140,
		move: 3,
		range: 1,
		damage: '50 AoE',
		vision: 3,
		ability: { name: 'Napalm Burst', type: 'AoE', description: 'Burn nearby enemies', cooldown: 3 }
	},
	{
		id: 'combat-drone',
		name: 'Combat Drone',
		role: 'Harasser / Mobility',
		cat: 'land',
		hp: 60,
		move: 5,
		range: 2,
		damage: 20,
		vision: 5,
		ability: {
			name: 'Quick Strike',
			type: 'Mobility',
			description: 'Attack then move again',
			cooldown: 2
		}
	},
	{
		id: 'marine-squad',
		name: 'Marine Squad',
		role: 'Flexible Assault',
		cat: 'amphibious',
		hp: 100,
		move: 3,
		range: 2,
		damage: 30,
		vision: 4,
		ability: { name: 'Boarding Assault', type: 'Anti-Ship', description: '', cooldown: 3 }
	},
	{
		id: 'hovercraft',
		name: 'Hovercraft',
		role: 'Transport / Mobility',
		cat: 'amphibious',
		hp: 120,
		move: 5,
		range: 1,
		damage: 20,
		vision: 4,
		ability: { name: 'Rapid Deployment', type: 'Mobility', description: '', cooldown: 3 }
	}
];

// ─── Skins ──────────────────────────────────────────────
export const SKINS: Record<string, SkinEntry[]> = {
	destroyer: [
		{ name: 'Default Hull', rarity: 'common', icon: '🚢' },
		{ name: 'Crimson Wake', rarity: 'rare', icon: '🔴' },
		{ name: 'Abyss Camo', rarity: 'epic', icon: '🌑' }
	],
	battleship: [
		{ name: 'Default Hull', rarity: 'common', icon: '⚓' },
		{ name: 'Iron Bastion', rarity: 'rare', icon: '🔱' },
		{ name: 'Stormcloud', rarity: 'epic', icon: '⛈️' },
		{ name: 'Emberclaw', rarity: 'legendary', icon: '🔥' }
	],
	tank: [
		{ name: 'Default Hull', rarity: 'common', icon: '🟩' },
		{ name: 'Desert Fox', rarity: 'rare', icon: '🟡' },
		{ name: 'Void Armor', rarity: 'epic', icon: '⬛' },
		{ name: 'Emberclaw', rarity: 'legendary', icon: '🔥' }
	],
	submarine: [
		{ name: 'Default Hull', rarity: 'common', icon: '🌊' },
		{ name: 'Phantom Deep', rarity: 'rare', icon: '🔵' },
		{ name: 'Abyssal', rarity: 'epic', icon: '💜' }
	],
	carrier: [
		{ name: 'Default Hull', rarity: 'common', icon: '✈️' },
		{ name: 'Prism Circuit', rarity: 'epic', icon: '💎' }
	],
	corvette: [
		{ name: 'Default Hull', rarity: 'common', icon: '⚡' },
		{ name: 'Neon Tide', rarity: 'epic', icon: '💠' }
	]
};

// ─── Bundles ────────────────────────────────────────────
export const BUNDLES: Bundle[] = [
	{
		id: 'emberclaw',
		name: 'Emberclaw',
		desc: 'Forged in volcanic fire.',
		units: [
			'Artillery',
			'Battleship',
			'Destroyer',
			'Dreadnought',
			'Hovercraft',
			'Submarine',
			'Tank'
		],
		price: 6300,
		sale: 5355,
		disc: '-15%',
		color: '#ff6b35',
		bg: 'linear-gradient(135deg,#1a0800,#321200)',
		featured: false
	},
	{
		id: 'lacquered',
		name: 'Lacquered Bloom',
		desc: 'Cherry-blossom stealth — deadly beauty.',
		units: ['Artillery', 'Battleship', 'Destroyer', 'Hovercraft', 'Submarine', 'Tank'],
		price: 2880,
		sale: 2448,
		disc: '-15%',
		color: '#e8a0c8',
		bg: 'linear-gradient(135deg,#150820,#21103a)',
		featured: false
	},
	{
		id: 'lunar-silk',
		name: 'Lunar Silk',
		desc: 'Moonlit command and silk-sail elegance.',
		units: ['Battleship', 'Combat Drone', 'Destroyer', 'Submarine', 'Tank'],
		price: 4250,
		sale: 3613,
		disc: '-15%',
		color: '#c0d0e0',
		bg: 'linear-gradient(135deg,#080e18,#111c28)',
		featured: false
	},
	{
		id: 'prism-circuit',
		name: 'Prism Circuit',
		desc: 'Holographic overlays and neon signal paths.',
		units: ['Artillery', 'Battleship', 'Destroyer', 'Recon', 'Submarine', 'Tank'],
		price: 2520,
		sale: 2142,
		disc: '-15%',
		color: '#06b6d4',
		bg: 'linear-gradient(135deg,#001520,#002535)',
		featured: true
	},
	{
		id: 'void-rift',
		name: 'Void Rift',
		desc: 'Tear through spacetime.',
		units: ['Artillery', 'Battleship', 'Destroyer', 'Hovercraft', 'Marine Squad', 'Tank'],
		price: 4320,
		sale: 3672,
		disc: '-15%',
		color: '#a855f7',
		bg: 'linear-gradient(135deg,#0a0018,#150030)',
		featured: false
	},
	{
		id: 'emberclaw-ft',
		name: 'Emberclaw',
		desc: 'FEATURED DEAL — Forged in volcanic fire.',
		units: [
			'Artillery',
			'Battleship',
			'Destroyer',
			'Dreadnought',
			'Hovercraft',
			'Submarine',
			'Tank'
		],
		price: 6300,
		sale: 4284,
		disc: '-32%',
		color: '#ff6b35',
		bg: 'linear-gradient(135deg,#1a0800,#321200)',
		featured: true
	}
];

// ─── Shop Skins ─────────────────────────────────────────
export const SHOP_SKINS: ShopSkin[] = [
	{
		name: 'Crimson Wake',
		unit: 'Destroyer',
		price: 480,
		rarity: 'rare',
		icon: '🔴',
		color: '#3b82f6'
	},
	{
		name: 'Iron Bastion',
		unit: 'Battleship',
		price: 520,
		rarity: 'rare',
		icon: '🔱',
		color: '#3b82f6'
	},
	{
		name: 'Stormcloud',
		unit: 'Battleship',
		price: 900,
		rarity: 'epic',
		icon: '⛈️',
		color: '#a855f7'
	},
	{
		name: 'Emberclaw',
		unit: 'Battleship',
		price: 1600,
		rarity: 'legendary',
		icon: '🔥',
		color: '#ffcc44'
	},
	{
		name: 'Phantom Deep',
		unit: 'Submarine',
		price: 520,
		rarity: 'rare',
		icon: '🔵',
		color: '#3b82f6'
	},
	{ name: 'Desert Fox', unit: 'Tank', price: 480, rarity: 'rare', icon: '🟡', color: '#3b82f6' },
	{ name: 'Void Armor', unit: 'Tank', price: 900, rarity: 'epic', icon: '⬛', color: '#a855f7' },
	{
		name: 'Prism Circuit',
		unit: 'Carrier',
		price: 900,
		rarity: 'epic',
		icon: '💎',
		color: '#a855f7'
	}
];

// ─── Messages ───────────────────────────────────────────
export const MESSAGES: Message[] = [
	{
		id: 1,
		cat: 'system',
		sender: 'SYSTEM',
		subject: 'Season 4 · Iron Tempest — Now Live!',
		time: '2h ago',
		unread: true,
		body: `<p>Commander ADM_Alpha,</p><p>Season 4 <strong>IRON TEMPEST</strong> is now active. Climb the ranked ladder, earn exclusive rewards, and prove your tactical dominance on the high seas.</p><p>New this season:</p><p>• Ranked rewards track with 50 tiers<br>• Exclusive Emberclaw bundle at Tier 25<br>• Double XP weekends every Saturday</p>`,
		actions: ['VIEW RANKED', 'DISMISS']
	},
	{
		id: 2,
		cat: 'system',
		sender: 'RANK SYSTEM',
		subject: 'Rank increased to ADMIRAL',
		time: '1d ago',
		unread: true,
		body: `<p>Congratulations! You have reached <strong>ADMIRAL</strong> with 1842 RR.</p><p>Your new tier unlocks exclusive cosmetics and priority queue access.</p>`,
		actions: ['VIEW PROFILE', 'OK']
	},
	{
		id: 3,
		cat: 'system',
		sender: 'SHOP',
		subject: 'Limited Offer: Emberclaw −32% OFF',
		time: '3d ago',
		unread: true,
		body: `<p>The <strong>Emberclaw Bundle</strong> is available at <strong>32% off</strong> for a limited time. 7 legendary-grade skins across your fleet.</p>`,
		actions: ['VIEW IN SHOP', 'DISMISS']
	},
	{
		id: 4,
		cat: 'social',
		sender: 'CrimsonTide',
		subject: 'GG last match — rematch?',
		time: '4d ago',
		unread: false,
		body: `<p>Solid game in the Shattered Atoll. That submarine flank was brutal. Down for a rematch?</p>`,
		actions: ['ACCEPT CHALLENGE', 'REPLY']
	},
	{
		id: 5,
		cat: 'system',
		sender: 'TOURNAMENT OPS',
		subject: 'Ranked Qualifier — Registration Open',
		time: '5d ago',
		unread: false,
		body: `<p>The Season 4 Ranked Qualifier is open for registration. Prize pool: 50,000 credits. Top 16 earn exclusive badges.</p>`,
		actions: ['REGISTER', 'DETAILS']
	}
];

// ─── Leaderboard ────────────────────────────────────────
export const LB: LeaderboardEntry[] = [
	{ rank: 1, name: 'AdmiralZero', wins: 214, rate: '78%', pts: 18420 },
	{ rank: 2, name: 'CrimsonTide', wins: 198, rate: '74%', pts: 17900 },
	{ rank: 3, name: 'StormHawk99', wins: 187, rate: '71%', pts: 16880 },
	{ rank: 4, name: 'NavalGhost', wins: 175, rate: '68%', pts: 15340 },
	{ rank: 5, name: 'Ironclad_X', wins: 163, rate: '65%', pts: 14210 },
	{ rank: 6, name: 'VoidBreaker', wins: 154, rate: '63%', pts: 13450 },
	{ rank: 7, name: 'TempestRise', wins: 148, rate: '61%', pts: 12880 },
	{ rank: 138, name: 'ADM_Alpha (You)', wins: 42, rate: '61%', pts: 4820, you: true }
];

// ─── Settings Nav ────────────────────────────────────────
export const SETTINGS_NAV = [
	{
		sec: 'ACCOUNT',
		items: [
			{ ico: '👤', lbl: 'Profile' },
			{ ico: '🔒', lbl: 'Security' }
		]
	},
	{
		sec: 'GAMEPLAY',
		items: [{ ico: '⌨️', lbl: 'Controls' }]
	},
	{
		sec: 'INTERFACE',
		items: [
			{ ico: '🔊', lbl: 'Audio' },
			{ ico: '🖥️', lbl: 'Graphics' },
			{ ico: '📊', lbl: 'Display' }
		]
	},
	{
		sec: 'SYSTEM',
		items: [
			{ ico: '🔔', lbl: 'Notifications' },
			{ ico: 'ℹ️', lbl: 'About' }
		]
	}
];

// ─── Settings Content ────────────────────────────────────
export const SETTINGS_CONTENT: Record<string, { title: string; rows: SettingsRow[] }> = {
	Profile: {
		title: 'PROFILE',
		rows: []
	},
	Security: {
		title: 'SECURITY',
		rows: [
			{
				type: 'toggle',
				label: 'Two-Factor Authentication',
				desc: 'Add an extra layer of security to your account',
				key: '2fa',
				on: false
			},
			{
				type: 'toggle',
				label: 'Login Alerts',
				desc: 'Get notified of new sign-ins',
				key: 'loginAlerts',
				on: true
			},
			{
				type: 'toggle',
				label: 'Session Timeout',
				desc: 'Auto-sign out after 30 minutes of inactivity',
				key: 'sessionTimeout',
				on: true
			}
		]
	},
	Controls: {
		title: 'CONTROLS',
		rows: [
			{ type: 'keybind', label: 'Move Unit', key: 'W' },
			{ type: 'keybind', label: 'Attack', key: 'A' },
			{ type: 'keybind', label: 'End Turn', key: 'ENTER' },
			{ type: 'keybind', label: 'Undo', key: 'Z' },
			{ type: 'keybind', label: 'Select Next', key: 'TAB' },
			{ type: 'keybind', label: 'Cancel', key: 'ESC' },
			{ type: 'keybind', label: 'Chat', key: 'T' },
			{ type: 'keybind', label: 'Ping', key: 'P' }
		]
	},
	Audio: {
		title: 'AUDIO',
		rows: [
			{ type: 'range', label: 'Master Volume', key: 'volMaster', val: 80 },
			{ type: 'range', label: 'Music', key: 'volMusic', val: 60 },
			{ type: 'range', label: 'SFX', key: 'volSfx', val: 75 },
			{ type: 'range', label: 'Voice', key: 'volVoice', val: 90 },
			{ type: 'toggle', label: 'Mute on Focus Loss', key: 'muteFocus', on: true },
			{
				type: 'toggle',
				label: 'Dynamic Music',
				desc: 'Intensity scales with combat',
				key: 'dynMusic',
				on: true
			},
			{ type: 'toggle', label: 'Sound Spatialization', key: 'spatial', on: false }
		]
	},
	Graphics: {
		title: 'GRAPHICS',
		rows: [
			{
				type: 'select',
				label: 'Quality Preset',
				key: 'quality',
				val: 'High',
				options: ['Low', 'Medium', 'High', 'Ultra']
			},
			{
				type: 'select',
				label: 'Resolution',
				key: 'resolution',
				val: '1920×1080',
				options: ['1280×720', '1920×1080', '2560×1440', '3840×2160']
			},
			{
				type: 'select',
				label: 'Anti-Aliasing',
				key: 'aa',
				val: 'TAA',
				options: ['Off', 'FXAA', 'TAA', 'MSAA 4x']
			},
			{
				type: 'select',
				label: 'Shadows',
				key: 'shadows',
				val: 'High',
				options: ['Off', 'Low', 'Medium', 'High']
			},
			{ type: 'toggle', label: 'Bloom', key: 'bloom', on: true },
			{ type: 'toggle', label: 'Motion Blur', key: 'motionBlur', on: false },
			{ type: 'toggle', label: 'V-Sync', key: 'vsync', on: true },
			{ type: 'toggle', label: 'FPS Counter', key: 'fps', on: false }
		]
	},
	Display: {
		title: 'DISPLAY',
		rows: [
			{ type: 'toggle', label: 'Show Damage Numbers', key: 'dmgNums', on: true },
			{ type: 'toggle', label: 'Show Hex Grid Lines', key: 'hexGrid', on: true },
			{ type: 'toggle', label: 'Show Minimap', key: 'minimap', on: true },
			{ type: 'toggle', label: 'Show Turn Order Panel', key: 'turnPanel', on: true },
			{ type: 'toggle', label: 'Show Ability Tooltips', key: 'tooltips', on: true }
		]
	},
	Notifications: {
		title: 'NOTIFICATIONS',
		rows: [
			{ type: 'toggle', label: 'Match Results', key: 'notifMatch', on: true },
			{ type: 'toggle', label: 'Friend Requests', key: 'notifFriend', on: true },
			{ type: 'toggle', label: 'Shop Offers', key: 'notifShop', on: false },
			{ type: 'toggle', label: 'Season Events', key: 'notifSeason', on: true },
			{ type: 'toggle', label: 'System Announcements', key: 'notifSystem', on: true }
		]
	},
	About: {
		title: 'ABOUT',
		rows: [
			{ type: 'readonly', label: 'Client Version', key: 'clientVersion', val: '2.4.1' },
			{ type: 'readonly', label: 'Server Region', key: 'serverRegion', val: 'APAC-01' },
			{ type: 'readonly', label: 'Protocol', key: 'protocol', val: 'WSS/H2' },
			{ type: 'readonly', label: 'Last Updated', key: 'lastUpdated', val: '2025-01-15' }
		]
	}
};

// ─── Helper: Sender badge type ──────────────────────────
export type SenderCategory = 'system' | 'shop' | 'social';

export function getSenderCategory(sender: string): SenderCategory {
	if (['SYSTEM', 'RANK SYSTEM', 'TOURNAMENT OPS'].includes(sender)) return 'system';
	if (sender === 'SHOP') return 'shop';
	return 'social';
}

// ─── Rarity color map ───────────────────────────────────
export const RARITY_COLORS: Record<string, string> = {
	common: 'var(--text-muted)',
	rare: 'var(--primary)',
	epic: 'var(--purple)',
	legendary: 'var(--gold)'
};

export const RARITY_BORDER: Record<string, string> = {
	common: 'rgba(59,130,246,0.12)',
	rare: 'rgba(59,130,246,0.2)',
	epic: 'rgba(168,85,247,0.2)',
	legendary: 'rgba(255,204,68,0.22)'
};

export const RARITY_GLOW: Record<string, string> = {
	common: '',
	rare: '0 0 14px rgba(59,130,246,0.15)',
	epic: '0 0 14px rgba(168,85,247,0.15)',
	legendary: '0 0 14px rgba(255,204,68,0.15)'
};

// ─── Category colors ────────────────────────────────────
export const CAT_COLORS: Record<string, string> = {
	sea: 'var(--primary)',
	land: 'var(--green)',
	amphibious: 'var(--orange)'
};

export const CAT_BORDER: Record<string, string> = {
	sea: 'rgba(59,130,246,0.2)',
	land: 'rgba(34,238,136,0.18)',
	amphibious: 'rgba(249,115,22,0.18)'
};

export const CAT_BG: Record<string, string> = {
	sea: 'rgba(59,130,246,0.1)',
	land: 'rgba(34,238,136,0.08)',
	amphibious: 'rgba(249,115,22,0.08)'
};

export const CAT_TEXT: Record<string, string> = {
	sea: 'var(--primary)',
	land: 'var(--green)',
	amphibious: 'var(--orange)'
};
