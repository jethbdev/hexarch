/**
 * animations/providers/default/index.ts
 * Barrel export of all default animation providers.
 */

import type { AnimationPackProviders } from '../../types';
import { destroyerProvider } from './sea/destroyer';
import { battleshipProvider } from './sea/battleship';
import { submarineProvider } from './sea/submarine';
import { carrierProvider } from './sea/carrier';
import { corvetteProvider } from './sea/corvette';
import { hackerShipProvider } from './sea/hacker-ship';
import { dreadnoughtProvider } from './sea/dreadnought';
import { tankProvider } from './land/tank';
import { artilleryProvider } from './land/artillery';
import { reconProvider } from './land/recon';
import { landHackerProvider } from './land/land-hacker';
import { antiAirProvider } from './land/anti-air';
import { flameTankProvider } from './land/flame-tank';
import { combatDroneProvider } from './land/combat-drone';
import { marineSquadProvider } from './land/marine-squad';
import { hovercraftProvider } from './land/hovercraft';
import { mineLayerProvider } from './land/mine-layer';

export const providers: AnimationPackProviders = {
	destroyer: destroyerProvider,
	battleship: battleshipProvider,
	submarine: submarineProvider,
	carrier: carrierProvider,
	corvette: corvetteProvider,
	hacker_ship: hackerShipProvider,
	dreadnought: dreadnoughtProvider,
	tank: tankProvider,
	artillery: artilleryProvider,
	recon: reconProvider,
	land_hacker: landHackerProvider,
	anti_air: antiAirProvider,
	flame_tank: flameTankProvider,
	combat_drone: combatDroneProvider,
	marine_squad: marineSquadProvider,
	hovercraft: hovercraftProvider,
	mine_layer: mineLayerProvider
};
