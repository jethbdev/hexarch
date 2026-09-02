import * as THREE from 'three';

export type TileInteractiveState =
  | 'default'
  | 'hover'
  | 'selected'
  | 'objective'
  | 'valid_move'
  | 'valid_attack'
  | 'danger'
  | 'p1_base'
  | 'p2_base'
  | 'explored'
  | 'unexplored';



export interface TileSlotData {
  x: number;
  z: number;
  row: number;
  col: number;
  index: number;
}

export interface TileConfig {
  themeId?: string;
  frameColor?: string;
  coreColor?: string;
  emissiveColor?: string;
  foundationColor?: string;
  bracketColor?: string;
  ventColor?: string;
  ventGlowColor?: string;
  metalness?: number;
  roughness?: number;
  glowIntensity?: number;
  pulseSpeed?: number;
  modelType?: 'hex-tile' | 'aspirants-platform' | 'aspirants-abyssal-platform';
}
