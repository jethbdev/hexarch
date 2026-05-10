/**
 * EventBus.ts — Type-safe event pub/sub for the game engine.
 *
 * Owns all event emission and subscription logic. No DOM dependency.
 * Supports typed events, once listeners, and listener removal.
 *
 * Internally stores handlers as generic functions for pragmatic typing.
 * Type safety is enforced at the public API boundary (on/emit/once).
 */

import type { EventMap } from '../state/types';

type EventHandler<T> = (payload: T) => void;

// Internal storage uses string keys and generic handler arrays.
// Type safety is enforced at the on/emit/once API boundary.
interface ListenerEntry {
	handler: (...args: unknown[]) => void;
	once: boolean;
}

export class EventBus {
	private listeners: Map<string, ListenerEntry[]> = new Map();

	/** Subscribe to an event. Returns an unsubscribe function. */
	on<K extends keyof EventMap>(event: K, handler: EventHandler<EventMap[K]>): () => void {
		const key = String(event);
		if (!this.listeners.has(key)) {
			this.listeners.set(key, []);
		}
		const entry: ListenerEntry = {
			handler: handler as (...args: unknown[]) => void,
			once: false
		};
		this.listeners.get(key)!.push(entry);
		return () => this.off(event, handler);
	}

	/** Subscribe to an event, but only fire once. */
	once<K extends keyof EventMap>(event: K, handler: EventHandler<EventMap[K]>): () => void {
		const key = String(event);
		if (!this.listeners.has(key)) {
			this.listeners.set(key, []);
		}
		const entry: ListenerEntry = {
			handler: handler as (...args: unknown[]) => void,
			once: true
		};
		this.listeners.get(key)!.push(entry);
		return () => this.off(event, handler);
	}

	/** Unsubscribe a handler from an event. */
	off<K extends keyof EventMap>(event: K, handler: EventHandler<EventMap[K]>): void {
		const key = String(event);
		const entries = this.listeners.get(key);
		if (entries) {
			const target = handler as (...args: unknown[]) => void;
			this.listeners.set(
				key,
				entries.filter((e) => e.handler !== target || e.once)
			);
			// Also remove any once entries that match (in case off is called before they fire)
			const remaining = this.listeners.get(key)!;
			this.listeners.set(
				key,
				remaining.filter((e) => e.handler !== target)
			);
		}
	}

	/** Emit an event, calling all subscribed handlers. */
	emit<K extends keyof EventMap>(event: K, payload: EventMap[K]): void {
		const key = String(event);
		const entries = this.listeners.get(key);
		if (!entries || entries.length === 0) return;

		// Separate persistent and once entries
		const persistent: ListenerEntry[] = [];
		const onceEntries: ListenerEntry[] = [];

		for (const entry of entries) {
			if (entry.once) {
				onceEntries.push(entry);
			} else {
				persistent.push(entry);
			}
		}

		// Call persistent listeners
		for (const entry of persistent) {
			try {
				entry.handler(payload);
			} catch (err) {
				console.error(`[EventBus] Error in handler for "${String(event)}":`, err);
			}
		}

		// Call once listeners
		for (const entry of onceEntries) {
			try {
				entry.handler(payload);
			} catch (err) {
				console.error(`[EventBus] Error in once-handler for "${String(event)}":`, err);
			}
		}

		// Remove once listeners by keeping only persistent entries
		if (onceEntries.length > 0) {
			this.listeners.set(key, persistent);
		}
	}

	/** Remove all listeners for a specific event, or all events if no event specified. */
	clear(event?: keyof EventMap): void {
		if (event) {
			this.listeners.delete(String(event));
		} else {
			this.listeners.clear();
		}
	}

	/** Get the number of listeners for an event (useful for debugging). */
	listenerCount(event: keyof EventMap): number {
		const key = String(event);
		return this.listeners.get(key)?.length ?? 0;
	}
}

/** Singleton event bus instance for the game engine. */
export const gameEventBus = new EventBus();
