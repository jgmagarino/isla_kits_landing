// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://jgmagarino.github.io',
	base: '/isla_kits_landing',
	vite: {
		plugins: [tailwindcss()],
	},
});
