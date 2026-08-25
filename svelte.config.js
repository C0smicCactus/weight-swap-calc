import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		runes: ({ filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true
	},
	kit: {
		adapter: adapter({
			fallback: '404.html'
		}),
		paths: {
			// This ensures assets load correctly on GitHub Pages
			base: process.env.NODE_ENV === 'production' ? '/weight-swap-calc' : ''
		}
	}
};

export default config;