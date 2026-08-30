import { error, type ServerLoadEvent } from '@sveltejs/kit';
import { PROTOCOLS } from '$lib/data/protocols';

export const load = async ({ params }: ServerLoadEvent) => {
	const protocolId = params.id as string;
	const protocol = PROTOCOLS.find((p) => p.id === protocolId);

	if (!protocol) {
		throw error(404, `Strategic Protocol '${protocolId}' not found.`);
	}

	const sisterProtocols = PROTOCOLS.filter(
		(p) => p.category === protocol.category && p.id !== protocol.id
	);

	return {
		protocol,
		sisterProtocols
	};
};
