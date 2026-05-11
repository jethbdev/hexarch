import { getUnits, getEquippedSkins } from '$lib/server/queries/shop';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  const [units, equipped] = await Promise.all([
    getUnits(),
    userId ? getEquippedSkins(userId) : [],
  ]);

  return { units, equipped };
};
