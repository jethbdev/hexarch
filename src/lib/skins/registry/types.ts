// src/lib/skins/registry/types.ts — Skin-related types for the unit visual system

import type { Component } from 'svelte';

/** Extensible skin identifier. 'default' is always available. */
export type SkinId = 'default' | 'premium' | string;

/** A single skin component entry. */
export interface SkinEntry {
  component: Component;
}

/** A pair of ally/enemy components for a given unit type. */
export type SkinSet = {
  ally: Component;
  enemy: Component;
};

/** Props that every unit skin component must accept. */
export interface SkinProps {
  /** Show a glowing selection ring around the unit. */
  selected?: boolean;
  /** Unit is below 50% HP — visual degradation. */
  damaged?: boolean;
  /** Unit is below 25% HP — red tint / flicker. */
  critical?: boolean;
  /** Unit is mid-movement animation. */
  moving?: boolean;
  /** Unit is playing attack animation. */
  attacking?: boolean;
  /** Unit is stealthed (e.g. submarine dive) — translucent. */
  stealthed?: boolean;
  /** Unit is disabled by EMP — desaturated. */
  disabled?: boolean;
  /** Unit is in defend / shield state. */
  defending?: boolean;

  /** Facing direction for units with a bow/nose. */
  direction?: 'n' | 'ne' | 'se' | 's' | 'sw' | 'nw';

  /** Rendered bounding-box size in pixels (square). Default 32. */
  size?: number;
}
