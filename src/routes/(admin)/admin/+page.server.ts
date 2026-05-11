import { getDashboardStats } from '$lib/server/queries/admin';
import { getLiveMatches, getRecentMatchesAdmin } from '$lib/server/queries/match';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const [stats, liveMatches, recentMatches] = await Promise.all([
    getDashboardStats(),
    getLiveMatches(),
    getRecentMatchesAdmin(10),
  ]);

  return { stats, liveMatches, recentMatches };
};
