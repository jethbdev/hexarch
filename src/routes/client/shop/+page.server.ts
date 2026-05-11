import { getActiveShopListings, getAllSkins } from '$lib/server/queries/shop';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  const [listings, skins] = await Promise.all([
    getActiveShopListings(),
    getAllSkins(),
  ]);

  return { listings, skins, userId };
};
