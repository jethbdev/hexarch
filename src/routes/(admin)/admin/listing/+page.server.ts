import { getAllShopListings, upsertShopListing, removeShopListing } from '$lib/server/queries/admin';
import { getBundles } from '$lib/server/queries/shop';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const [listings, bundles] = await Promise.all([
    getAllShopListings(),
    getBundles(),
  ]);

  return { listings, bundles };
};

export const actions: Actions = {
  addListing: async ({ request }) => {
    const formData = await request.formData();
    const bundleId = formData.get('bundleId') as string;
    const discount = parseInt(formData.get('discount') as string) || 0;
    const featured = formData.get('featured') === 'true';
    const limited = formData.get('limited') === 'true';
    const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;

    if (!bundleId) return fail(400, { error: 'Missing bundleId' });

    await upsertShopListing({ bundleId, discount, featured, limited, active: true, sortOrder });
    return { success: true };
  },
  removeListing: async ({ request }) => {
    const formData = await request.formData();
    const listingId = formData.get('listingId') as string;
    if (!listingId) return fail(400, { error: 'Missing listingId' });

    await removeShopListing(listingId);
    return { success: true };
  },
  updateListing: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get('id') as string;
    const bundleId = formData.get('bundleId') as string;
    const discount = parseInt(formData.get('discount') as string) || 0;
    const featured = formData.get('featured') === 'true';
    const limited = formData.get('limited') === 'true';
    const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;

    if (!id || !bundleId) return fail(400, { error: 'Missing id or bundleId' });

    await upsertShopListing({ id, bundleId, discount, featured, limited, active: true, sortOrder });
    return { success: true };
  },
};
