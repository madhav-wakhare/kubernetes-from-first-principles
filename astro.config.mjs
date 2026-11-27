// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Served as a GitHub Pages project site:
// https://madhav-wakhare.github.io/kubernetes-from-first-principles/
export default defineConfig({
	site: 'https://madhav-wakhare.github.io',
	base: '/kubernetes-from-first-principles',
	trailingSlash: 'always',
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: { theme: 'github-dark' },
	},
});
