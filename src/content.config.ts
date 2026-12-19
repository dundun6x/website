import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
	notes: defineCollection({
		loader: glob({ pattern: '*.md', base: './src/content' }),
		schema: z.object({
			title: z.string().optional(),
			description: z.string().optional(),
			updated: z.string().optional(),
		}),
	}),
};
