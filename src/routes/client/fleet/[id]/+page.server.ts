import type { Actions, ServerLoadEvent } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { getSkinsForUnit, getOwnedSkins, getEquippedSkins, equipSkin } from '$lib/server/queries/shop';

export async function load({ params, locals }: ServerLoadEvent) {
	const unitId = params.id as string;
	const userId = locals.user?.id;

	const [unit, skins, owned, equipped] = await Promise.all([
		db.unit.findUnique({
			where: { id: unitId },
			include: { ability: true }
		}),
		getSkinsForUnit(unitId),
		userId ? getOwnedSkins(userId) : [],
		userId ? getEquippedSkins(userId) : []
	]);

	const equippedForUnit = equipped.find((e) => e.unitId === unitId)?.skinId ?? null;

	return {
		unit,
		skins,
		owned,
		equippedSkinId: equippedForUnit
	};
}

export const actions: Actions = {
	equip: async ({ request, locals, params }) => {
		const userId = locals.user?.id;
		if (!userId) return fail(401, { error: 'Not authenticated' });

		const formData = await request.formData();
		const unitId = (formData.get('unitId') as string) || (params.id as string);
		const skinId = formData.get('skinId') as string;
		if (!unitId || !skinId) return fail(400, { error: 'Missing unitId or skinId' });

		await equipSkin(userId, unitId, skinId);
		return { success: true };
	}
};

