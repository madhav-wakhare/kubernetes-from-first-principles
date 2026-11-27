import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PART_KEYS } from './data/parts';

const chapters = defineCollection({
	loader: glob({ pattern: '*.mdx', base: './src/content/chapters' }),
	schema: z.object({
		title: z.string(),
		// One-paragraph summary: shown under the title, on the landing card and as the meta description.
		summary: z.string(),
		chapter: z.number().int(),
		duration: z.string(),
		part: z.enum(PART_KEYS),
		// "outline" chapters list their planned sections but are not written yet.
		status: z.enum(['outline', 'published']).default('published'),
	}),
});

export const collections = { chapters };
