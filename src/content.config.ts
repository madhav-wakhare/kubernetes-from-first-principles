import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				// Chapter number shown above the title, e.g. "01".
				chapter: z.string().optional(),
				// Rough time to work through the chapter, e.g. "2-3 hours".
				duration: z.string().optional(),
				// Marks chapters that are only an outline so far.
				status: z.enum(['draft', 'outline']).optional(),
			}),
		}),
	}),
};
