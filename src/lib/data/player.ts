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
	category: 'sea' | 'land' | 'amphibious';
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