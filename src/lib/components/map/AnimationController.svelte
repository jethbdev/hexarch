<script lang="ts">
	/**
	 * AnimationController.svelte
	 * Subscribes to EventBus events and triggers the correct AnimationProvider
	 * method with a fully built AnimationContext.
	 *
	 * Mount this once inside MapRoot.svelte. It holds no visible DOM.
	 */
	import { onMount, onDestroy } from 'svelte';
	import type { AnimationSVG, AnimationContext } from '$lib/animations/types';
	import type { HexCoord } from '$lib/engine/state/types';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { gameEventBus } from '$lib/engine/core/EventBus';
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import { resolveAnimationProvider } from '$lib/animations/AnimationRegistry';
	import { clearAllTimers } from '$lib/animations/AnimationScheduler';

	interface Props {
		animSvg: AnimationSVG | null;
	}

	let { animSvg }: Props = $props();

	const state = getState();

	/**
	 * Build an AnimationContext from event data.
	 * Resolves screen positions from hex coordinates and determines faction colors.
	 */
	function buildContext(
		unitId: string,
		targetHex?: HexCoord,
		aoeHexes?: HexCoord[]
	): AnimationContext | null {
		if (!animSvg) return null;

		const unit = state.units.find((u) => u.id === unitId);
		if (!unit) return null;

		const r = state.map.hexRadius;
		const unitPos = hexToScreen(unit.hex.q, unit.hex.r, r);
		const targetPos = targetHex ? hexToScreen(targetHex.q, targetHex.r, r) : undefined;
		const aoePositions = aoeHexes?.map((h) => hexToScreen(h.q, h.r, r));

		const isAlly = unit.faction === 'blue';
		const primary = isAlly ? '#3b82f6' : '#ff3355';
		const secondary = isAlly ? '#1d4ed8' : '#cc2244';

		return {
			svg: animSvg,
			unit: unitPos,
			target: targetPos,
			aoeHexes: aoePositions,
			colors: { primary, secondary, impact: '#ff7722', text: '#e8f4ff' },
			skinKey: unit.skin ?? 'default',
			faction: isAlly ? 'ally' : 'enemy'
		};
	}

	let unsubs: Array<() => void> = [];

	onMount(() => {
		// unit:ability → resolve provider.ability
		unsubs.push(
			gameEventBus.on('unit:ability', ({ unitId, targetHex, aoeHexes }) => {
				// Clear previous animations when a new event arrives
				clearAllTimers();

				const ctx = buildContext(unitId, targetHex, aoeHexes);
				if (!ctx) return;
				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// unit:attacked → resolve provider.attack on the attacker
		unsubs.push(
			gameEventBus.on('unit:attacked', ({ attackerId, targetId }) => {
				clearAllTimers();

				const attacker = state.units.find((u) => u.id === attackerId);
				const target = state.units.find((u) => u.id === targetId);
				if (!attacker || !target || !animSvg) return;

				const ctx = buildContext(attackerId, target.hex);
				if (!ctx) return;
				resolveAnimationProvider(attacker.type, attacker.skin ?? 'default').attack?.(ctx);
			})
		);

		// unit:defending → resolve provider.defend on the defending unit
		unsubs.push(
			gameEventBus.on('unit:defending', ({ unitId, attackerId }) => {
				clearAllTimers();

				const attacker = attackerId
					? state.units.find((u) => u.id === attackerId)
					: undefined;
				const ctx = buildContext(unitId, attacker?.hex);
				if (!ctx) return;
				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').defend?.(ctx);
			})
		);

		// unit:reaction → resolve provider.reaction on the reacting unit
		unsubs.push(
			gameEventBus.on('unit:reaction', ({ reactorId, triggerHex }) => {
				clearAllTimers();

				const ctx = buildContext(reactorId, triggerHex);
				if (!ctx) return;
				const unit = state.units.find((u) => u.id === reactorId);
				if (!unit) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').reaction?.(ctx);
			})
		);

		// Also handle ability-specific events that carry richer data

		// ability:sonar — destroyers
		unsubs.push(
			gameEventBus.on('ability:sonar', ({ unitId, revealedUnits }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				// Build AoE hexes from revealed unit positions
				const aoeHexes = revealedUnits
					.map((id) => {
						const u = state.units.find((x) => x.id === id);
						return u ? u.hex : undefined;
					})
					.filter((h): h is HexCoord => h !== undefined);

				const ctx = buildContext(unitId, undefined, aoeHexes);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:barrage — battleships
		unsubs.push(
			gameEventBus.on('ability:barrage', ({ unitId, affectedHexes }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, affectedHexes[0], affectedHexes);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:dive — submarines
		unsubs.push(
			gameEventBus.on('ability:dive', ({ unitId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:apocalypse — dreadnoughts
		unsubs.push(
			gameEventBus.on('ability:apocalypse', ({ unitId, affectedHexes }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, affectedHexes[0], affectedHexes);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:cluster — artillery
		unsubs.push(
			gameEventBus.on('ability:cluster', ({ unitId, affectedHexes }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, affectedHexes[0], affectedHexes);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:napalm — flame tanks
		unsubs.push(
			gameEventBus.on('ability:napalm', ({ unitId, affectedHexes }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, affectedHexes[0], affectedHexes);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:mark_target — recon
		unsubs.push(
			gameEventBus.on('ability:mark_target', ({ unitId, targetId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				const target = state.units.find((u) => u.id === targetId);
				if (!unit) return;

				const ctx = buildContext(unitId, target?.hex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:emp — corvettes
		unsubs.push(
			gameEventBus.on('ability:emp', ({ unitId, targetId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				const target = state.units.find((u) => u.id === targetId);
				if (!unit) return;

				const ctx = buildContext(unitId, target?.hex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:intercept — hacker ships
		unsubs.push(
			gameEventBus.on('ability:intercept', ({ unitId, targetId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				const target = state.units.find((u) => u.id === targetId);
				if (!unit) return;

				const ctx = buildContext(unitId, target?.hex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:radar_breach — land hackers
		unsubs.push(
			gameEventBus.on('ability:radar_breach', ({ unitId, targetId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				const target = state.units.find((u) => u.id === targetId);
				if (!unit) return;

				const ctx = buildContext(unitId, target?.hex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:drone_jam — anti-air
		unsubs.push(
			gameEventBus.on('ability:drone_jam', ({ unitId, targetHex }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, targetHex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:quick_strike — combat drones
		unsubs.push(
			gameEventBus.on('ability:quick_strike', ({ unitId, targetId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				const target = state.units.find((u) => u.id === targetId);
				if (!unit) return;

				const ctx = buildContext(unitId, target?.hex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:airstrike — carrier
		unsubs.push(
			gameEventBus.on('ability:airstrike', ({ unitId, targetHex }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, targetHex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// ability:armor_push — tank
		unsubs.push(
			gameEventBus.on('ability:armor_push', ({ unitId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);

		// reaction:triggered — generic reaction fallback
		unsubs.push(
			gameEventBus.on('reaction:triggered', ({ reactorId, targetId }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === reactorId);
				const target = state.units.find((u) => u.id === targetId);
				if (!unit) return;

				const ctx = buildContext(reactorId, target?.hex);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').reaction?.(ctx);
			})
		);

		// scan:performed — recon scan ability
		unsubs.push(
			gameEventBus.on('scan:performed', ({ unitId, revealedHexes }) => {
				clearAllTimers();

				const unit = state.units.find((u) => u.id === unitId);
				if (!unit) return;

				const ctx = buildContext(unitId, undefined, revealedHexes);
				if (!ctx) return;
				resolveAnimationProvider(unit.type, unit.skin ?? 'default').ability?.(ctx);
			})
		);
	});

	onDestroy(() => {
		clearAllTimers();
		unsubs.forEach((u) => u());
		unsubs = [];
	});
</script>

<!-- No DOM output — pure side-effect controller -->
