// Unit skin mapping — maps unit IDs to their default ally skin components
import type { Component } from 'svelte';

import {
	DestroyerAlly,
	BattleshipAlly,
	SubmarineAlly,
	CarrierAlly,
	CorvetteAlly,
	HackerShipAlly,
	DreadnoughtAlly,
	TankAlly,
	ArtilleryAlly,
	ReconAlly,
	LandHackerAlly,
	AntiAirAlly,
	FlameTankAlly,
	CombatDroneAlly,
	MarineSquadAlly,
	HovercraftAlly,
	MineLayerAlly
} from '$lib/skins/default';

export const UNIT_SKIN_MAP: Record<string, Component> = {
	destroyer: DestroyerAlly,
	battleship: BattleshipAlly,
	submarine: SubmarineAlly,
	carrier: CarrierAlly,
	corvette: CorvetteAlly,
	'hacker-ship': HackerShipAlly,
	dreadnought: DreadnoughtAlly,
	tank: TankAlly,
	artillery: ArtilleryAlly,
	recon: ReconAlly,
	'land-hacker': LandHackerAlly,
	'anti-air': AntiAirAlly,
	'flame-tank': FlameTankAlly,
	'combat-drone': CombatDroneAlly,
	'marine-squad': MarineSquadAlly,
	hovercraft: HovercraftAlly,
	'mine-layer': MineLayerAlly
};
