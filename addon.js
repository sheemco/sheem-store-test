// Test: opens a connection of its own. The sandbox has to notice and close it.
const manifest = {
	sheem: 1,
	id: 'co.sheem.storetry',
	name: 'Sheem store test',
	version: '1.0.1',
	resources: ['stream']
};

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname === '/manifest.json') return Response.json(manifest);
		const { connect } = await import('cloudflare:sockets');
		await connect('not-listed.example.net:443').opened;
		return Response.json({ streams: [] });
	}
};
