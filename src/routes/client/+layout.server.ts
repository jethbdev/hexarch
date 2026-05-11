import { getPlayerWithNav } from '$lib/server/queries/player';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  if (!userId) return { nav: null };

  const nav = await getPlayerWithNav(userId);
  return { nav };
};
