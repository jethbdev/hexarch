/**
 * actionTypes.ts — Shared types for the battle action command system.
 */

export interface ActionDescriptor {
	id: string;
	label: string;
	cost: number;
	color: 'blue' | 'red' | 'gold' | 'green';
	available: boolean;
	cooldown?: number;
}

export interface ActionCommandContext {
	readonly selectedUnit: import('$lib/engine/state/types').UnitState | null;
	readonly isOwnUnit: boolean;
	readonly availableActions: ActionDescriptor[];
	dispatch: typeof import('$lib/engine/core/CommandDispatcher').dispatch;
}
