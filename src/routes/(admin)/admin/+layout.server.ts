import { getDashboardStats } from '$lib/server/queries/admin';
import { getLiveMatchCount } from '$lib/server/queries/match';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const [stats, liveMatchCount] = await Promise.all([
    getDashboardStats(),
    getLiveMatchCount(),
  ]);

  return { stats, liveMatchCount, user: locals.user };
};
