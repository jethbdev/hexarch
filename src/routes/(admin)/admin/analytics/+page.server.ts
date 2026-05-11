import { getDashboardStats, getActiveSeason } from '$lib/server/queries/admin';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const [stats, season] = await Promise.all([
    getDashboardStats(),
    getActiveSeason(),
  ]);

  return { stats, season };
};
