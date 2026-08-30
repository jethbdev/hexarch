import { redirect, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
	throw redirect(307, '/client/fleet');
};

