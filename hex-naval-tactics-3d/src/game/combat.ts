import { CombatForecastResult, GameState, UnitState } from '../types/game';
import { UNIT_DEFINITIONS } from './constants';

export interface DamageOptions {
  customBaseDamage?: number;
  isReaction?: boolean;
  isAbilitySplash?: boolean;
}

export function calculateCombatDamage(
  attacker: UnitState,
  target: UnitState,
  state: GameState,
  options: DamageOptions = {}
): CombatForecastResult {
  const attackerDef = UNIT_DEFINITIONS[attacker.type];
  const attackerPlayer = attacker.owner;
  const defenderPlayer = target.owner;
  const attackerProtocol = state.protocols[attackerPlayer];
  const defenderProtocol = state.protocols[defenderPlayer];

  let baseDamage = options.customBaseDamage ?? attackerDef.damage;
  if (options.isAbilitySplash) {
    baseDamage = Math.floor(baseDamage * 0.5);
  }

  const notes: string[] = [];

  // 1. Mark Target Modifier (+50%)
  let markMod = 1.0;
  if (target.isMarked) {
    markMod = 1.5;
    notes.push('Marked Target (+50%)');
  }

  // 2. Defend Modifier
  let defendMod = 1.0;
  if (target.isDefending) {
    if (defenderProtocol === 'OVERWATCH') {
      defendMod = 0.25;
      notes.push('Overwatch Defend (-75%)');
    } else {
      defendMod = 0.5;
      notes.push('Defend Stance (-50%)');
    }
  }

  // 3. Protocol Modifiers
  let protocolFlatMod = 0;
  let protocolPercentMod = 0;

  // Vanguard Protocol (+15% on 1st offensive action per round)
  if (
    attackerProtocol === 'VANGUARD' &&
    !options.isReaction &&
    !state.protocolUsedThisRound[attackerPlayer]?.vanguardAttackUsed
  ) {
    protocolPercentMod += 0.15;
    notes.push('Vanguard Strike (+15%)');
  }

  // Silent Hunter (+10 flat dmg on submarine's 1st stealth attack each round)
  if (
    attackerProtocol === 'SILENT' &&
    attacker.type === 'SUBMARINE' &&
    attacker.isStealthed &&
    !state.protocolUsedThisRound[attackerPlayer]?.silentAttackUsed
  ) {
    protocolFlatMod += 10;
    notes.push('Silent Hunter (+10 Ambush)');
  }

  // Rapid Response (+15% on 1st reaction attack per round)
  if (
    attackerProtocol === 'RAPID_RESPONSE' &&
    options.isReaction &&
    !state.protocolUsedThisRound[attackerPlayer]?.rapidResponseUsed
  ) {
    protocolPercentMod += 0.15;
    notes.push('Rapid Response Counter (+15%)');
  }

  const damageBeforeFlat = baseDamage * (1 + protocolPercentMod) * markMod * defendMod;
  const finalDamage = Math.max(1, Math.floor(damageBeforeFlat + protocolFlatMod));

  const targetCurrentHp = target.hp;
  const targetFinalHp = Math.max(0, targetCurrentHp - finalDamage);
  const isLethal = targetFinalHp <= 0;

  return {
    attackerId: attacker.id,
    targetId: target.id,
    baseDamage,
    markMod,
    defendMod,
    protocolFlatMod,
    protocolPercentMod,
    finalDamage,
    targetCurrentHp,
    targetFinalHp,
    isLethal,
    notes,
  };
}
