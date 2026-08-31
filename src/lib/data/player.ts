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
	opts?: string[];
	min?: number;
	max?: number;
	keybind?: string;
}

export interface SettingsNavGroup {
	sec: string;
	items: { lbl: string; ico: string }[];
}

export interface SettingsSection {
	title: string;
	rows: SettingsRow[];
}

/** Sidebar structure for `/client/settings` (labels must match {@link SETTINGS_CONTENT} keys). */
export const SETTINGS_NAV: SettingsNavGroup[] = [
	{
		sec: 'Account',
		items: [{ lbl: 'Profile', ico: '◉' }]
	},
	{
		sec: 'Game',
		items: [
			{ lbl: 'Audio', ico: '♪' },
			{ lbl: 'Video', ico: '▣' },
			{ lbl: 'Gameplay', ico: '◎' }
		]
	},
	{
		sec: 'Input',
		items: [{ lbl: 'Controls', ico: '⌨' }]
	},
	{
		sec: 'Privacy',
		items: [{ lbl: 'Data & privacy', ico: '◈' }]
	}
];

/** Per-section form rows for `/client/settings` (excluding Profile body, which is data-driven in the page). */
export const SETTINGS_CONTENT: Record<string, SettingsSection> = {
	Profile: {
		title: 'Profile',
		rows: []
	},
	Audio: {
		title: 'Audio',
		rows: [
			{
				type: 'toggle',
				label: 'Mute all',
				desc: 'Silence game audio without changing individual levels.',
				key: 'aud_mute_all',
				on: false
			},
			{ type: 'range', label: 'Master', key: 'aud_master', val: 85 },
			{ type: 'range', label: 'Music', key: 'aud_music', val: 70 },
			{ type: 'range', label: 'Effects', key: 'aud_sfx', val: 90 },
			{
				type: 'select',
				label: 'Output device',
				key: 'aud_device',
				val: 'System default',
				options: ['System default', 'Headphones', 'Speakers']
			}
		]
	},
	Video: {
		title: 'Video',
		rows: [
			{
				type: 'toggle',
				label: 'Fullscreen',
				desc: 'Use the entire display. You can still use borderless windowed mode from the OS.',
				key: 'vid_fullscreen',
				on: false
			},
			{
				type: 'select',
				label: 'Quality preset',
				key: 'vid_quality',
				val: 'High',
				options: ['Low', 'Medium', 'High', 'Ultra']
			},
			{
				type: 'select',
				label: 'Frame limit',
				key: 'vid_fps',
				val: '120',
				options: ['60', '120', '144', 'Unlimited']
			}
		]
	},
	Gameplay: {
		title: 'Gameplay',
		rows: [
			{
				type: 'toggle',
				label: 'Combat confirmations',
				desc: 'Ask before firing abilities that spend AP or reveal position.',
				key: 'gp_confirm_ability',
				on: true
			},
			{
				type: 'toggle',
				label: 'Enemy move highlights',
				key: 'gp_show_threat',
				on: true
			},
			{
				type: 'toggle',
				label: 'Reduced screen shake',
				key: 'gp_reduce_shake',
				on: false
			}
		]
	},
	Controls: {
		title: 'Controls',
		rows: [
			{ type: 'keybind', label: 'Pan camera', key: 'RMB drag' },
			{ type: 'keybind', label: 'Rotate map', key: 'Q / E' },
			{ type: 'keybind', label: 'End turn', key: 'Enter' },
			{ type: 'keybind', label: 'Open tactical grid', key: 'G' }
		]
	},
	'Data & privacy': {
		title: 'Data & privacy',
		rows: [
			{
				type: 'readonly',
				label: 'Telemetry',
				key: 'priv_telemetry_ro',
				val: 'Minimal analytics only (crashes & load times).'
			},
			{
				type: 'toggle',
				label: 'Allow anonymous usage statistics',
				key: 'priv_stats',
				on: true
			},
			{
				type: 'toggle',
				label: 'Personalized tips in menus',
				key: 'priv_tips',
				on: false
			}
		]
	}
};

/** Inbox badge bucket derived from the displayed sender line (live DB + mock). */
export type SenderCategory = 'system' | 'shop' | 'social';

export function getSenderCategory(sender: string): SenderCategory {
	const s = sender.trim().toLowerCase();
	if (
		s === 'system' ||
		s.includes('fleet command') ||
		s.includes('administrator') ||
		s.includes('automated') ||
		s.includes('server') ||
		s.includes('notice')
	) {
		return 'system';
	}
	if (
		s.includes('shop') ||
		s.includes('store') ||
		s.includes('market') ||
		s.includes('merchant') ||
		s.includes('quartermaster') ||
		s.includes('supply')
	) {
		return 'shop';
	}
	return 'social';
}