// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served as a GitHub Pages project site:
// https://madhav-wakhare.github.io/kubernetes-from-first-principles/
export default defineConfig({
	site: 'https://madhav-wakhare.github.io',
	base: '/kubernetes-from-first-principles',
	integrations: [
		starlight({
			title: 'Kubernetes from First Principles',
			description:
				'Learn Kubernetes the way it was built: start from Linux processes and work up to EKS, Karpenter and KEDA.',
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/madhav-wakhare/kubernetes-from-first-principles',
				},
			],
			customCss: ['./src/styles/custom.css'],
			components: {
				PageTitle: './src/components/PageTitle.astro',
			},
			lastUpdated: true,
			sidebar: [
				{ label: 'Start here', slug: 'start-here' },
				{ label: 'Part 1 · Foundations', items: [{ autogenerate: { directory: 'foundations' } }] },
				{ label: 'Part 2 · The Control Loop', items: [{ autogenerate: { directory: 'control-loop' } }] },
				{ label: 'Part 3 · Workloads', items: [{ autogenerate: { directory: 'workloads' } }] },
				{ label: 'Part 4 · Networking', items: [{ autogenerate: { directory: 'networking' } }] },
				{ label: 'Part 5 · State & Config', items: [{ autogenerate: { directory: 'state-and-config' } }] },
				{ label: 'Part 6 · Running in Production', items: [{ autogenerate: { directory: 'production' } }] },
				{ label: 'Part 7 · Extending Kubernetes', items: [{ autogenerate: { directory: 'extending' } }] },
				{ label: 'Part 8 · Kubernetes on AWS (EKS)', items: [{ autogenerate: { directory: 'eks' } }] },
				{ label: 'Part 9 · Advanced AWS', items: [{ autogenerate: { directory: 'advanced-aws' } }] },
			],
		}),
	],
});
