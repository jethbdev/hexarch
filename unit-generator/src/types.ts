import * as THREE from 'three';

export type Faction = 'aegis' | 'void';

export interface SceneConfig {
  faction: Faction;
  backgroundColor: string;
  showGrid: boolean;
  showAxes: boolean;
  autoRotate: boolean;
  autoRotateSpeed: number;
  ambientIntensity: number;
  directionalIntensity: number;
  castShadow: boolean;
  wireframe: boolean;
  exposure: number;
  energyFlux: number;
}

export const DEFAULT_SCENE_CONFIG: SceneConfig = {
  faction: 'aegis',
  backgroundColor: '#090d16', // Studio Dark default
  showGrid: false,
  showAxes: false,
  autoRotate: false,
  autoRotateSpeed: 0.8,
  ambientIntensity: 1.25,
  directionalIntensity: 1.85,
  castShadow: false,         // Completely isolated, zero shadows
  wireframe: false,
  exposure: 1.05,
  energyFlux: 1.0,
};

export interface ViewerRef {
  getScene: () => THREE.Scene | null;
  getCamera: () => THREE.PerspectiveCamera | null;
  getRenderer: () => THREE.WebGLRenderer | null;
  getRootGroup: () => THREE.Group | null;
  setHeroCamera: () => void;
  resetCamera: () => void;
  captureScreenshot: (fileName?: string) => void;
  exportGLTF: (fileName?: string) => Promise<void>;
  setEnergyFlux: (flux: number) => void;
}
