import type { ServerLoadEvent } from '@sveltejs/kit';
import { db } from '$lib/server/db';

export async function load({ params }: ServerLoadEvent) {
	const unit = await db.unit.findUnique({
		where: { id: params.id },
		include: { abilities: true }
	});
	return { unit };
}
