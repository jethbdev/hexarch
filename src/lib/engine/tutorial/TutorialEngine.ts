import { getState } from '$lib/engine/state/gameState.svelte';
import { initializeMatch } from '$lib/engine/core/GameEngine';
import type { GameCommand } from '$lib/engine/state/types';

export interface TutorialStep {
  id: string;
  message: string;
  highlightHexes?: string[];
  allowedActions?: GameCommand['type'][];
  waitFor?: string;
  autoAdvance?: boolean;
}

const tutorialScript: TutorialStep[] = [
  {
    id: 'welcome',
    message: 'Welcome to Hex Naval Tactics. You command the Blue Fleet.',
    autoAdvance: false,
  },
  {
    id: 'select-destroyer',
    message: 'Click your Destroyer to select it.',
    allowedActions: ['DEPLOY_UNIT', 'DEPLOY_CONTROL_POINT'],
    waitFor: 'unit:selected',
  },
  {
    id: 'move-destroyer',
    message: 'Click a highlighted tile to move your Destroyer.',
    allowedActions: ['MOVE_UNIT'],
    waitFor: 'unit:moved',
  },
  {
    id: 'end-turn',
    message: 'Press END TURN to pass to your opponent.',
    allowedActions: ['END_TURN'],
    waitFor: 'turn:ended',
  },
];

export function initializeTutorial(): void {
  initializeMatch({ type: 'sea' });
  const state = getState();
  state.tutorial.active = true;
  state.tutorial.step = 0;
  applyStep(tutorialScript[0]);
}

function applyStep(step: TutorialStep): void {
  const state = getState();
  state.tutorial.message = step.message;
  state.tutorial.highlightedHexes = new Set(step.highlightHexes ?? []);
  state.tutorial.allowedActions = step.allowedActions ?? null;
}

export function advanceTutorial(): void {
  const state = getState();
  const next = state.tutorial.step + 1;
  if (next < tutorialScript.length) {
    state.tutorial.step = next;
    applyStep(tutorialScript[next]);
  } else {
    state.tutorial.active = false;
  }
}
