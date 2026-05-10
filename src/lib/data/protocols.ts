import type { ProtocolId } from '$lib/engine/state/types';
import { PROTOCOL_NAMES, PROTOCOL_DESCRIPTIONS } from '$lib/engine/state/constants';

export interface ProtocolInfo {
  id: ProtocolId;
  name: string;
  description: string;
  category: string;
  theme: string;
}

export const PROTOCOLS: ProtocolInfo[] = [
  { id: 'blitz', name: PROTOCOL_NAMES.blitz, description: PROTOCOL_DESCRIPTIONS.blitz, category: 'mobility', theme: 't-blue' },
  { id: 'fortress', name: PROTOCOL_NAMES.fortress, description: PROTOCOL_DESCRIPTIONS.fortress, category: 'defense', theme: 't-gold' },
  { id: 'recon_protocol', name: PROTOCOL_NAMES.recon_protocol, description: PROTOCOL_DESCRIPTIONS.recon_protocol, category: 'intel', theme: 't-cyan' },
  { id: 'siege', name: PROTOCOL_NAMES.siege, description: PROTOCOL_DESCRIPTIONS.siege, category: 'offense', theme: 't-red' },
  { id: 'silent', name: PROTOCOL_NAMES.silent, description: PROTOCOL_DESCRIPTIONS.silent, category: 'stealth', theme: 't-purple' },
  { id: 'electronic_warfare', name: PROTOCOL_NAMES.electronic_warfare, description: PROTOCOL_DESCRIPTIONS.electronic_warfare, category: 'disruption', theme: 't-green' },
  { id: 'rapid_response', name: PROTOCOL_NAMES.rapid_response, description: PROTOCOL_DESCRIPTIONS.rapid_response, category: 'counterattack', theme: 't-orange' },
  { id: 'logistics', name: PROTOCOL_NAMES.logistics, description: PROTOCOL_DESCRIPTIONS.logistics, category: 'utility', theme: 't-gold' },
  { id: 'overwatch', name: PROTOCOL_NAMES.overwatch, description: PROTOCOL_DESCRIPTIONS.overwatch, category: 'defense', theme: 't-rose' },
  { id: 'vanguard', name: PROTOCOL_NAMES.vanguard, description: PROTOCOL_DESCRIPTIONS.vanguard, category: 'offense', theme: 't-amber' }
];

export const PROTOCOL_CATEGORIES = [
  { key: 'all', label: 'ALL' },
  { key: 'mobility', label: 'MOBILITY' },
  { key: 'defense', label: 'DEFENSE' },
  { key: 'offense', label: 'OFFENSE' },
  { key: 'intel', label: 'INTEL' },
  { key: 'stealth', label: 'STEALTH' },
  { key: 'disruption', label: 'DISRUPTION' },
  { key: 'counterattack', label: 'COUNTER' },
  { key: 'utility', label: 'UTILITY' }
];
