import { getPlayerProfile, getPlayerStats } from '$lib/server/queries/player';
import { getRecentMatches } from '$lib/server/queries/match';
import { getUnits } from '$lib/server/queries/shop';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  if (!userId) return { profile: null, stats: null, matches: [], units: [] };

  const [profile, stats, matches, units] = await Promise.all([
    getPlayerProfile(userId),
    getPlayerStats(userId),
    getRecentMatches(userId, 5),
    getUnits(),
  ]);

  return { profile, stats, matches, units };
};
