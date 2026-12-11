import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    key: z.string(),
    lang: z.enum(['de', 'en']),
    order: z.number(),
    kicker: z.string(),
    summary: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    facts: z.array(z.object({ value: z.string(), label: z.string() })),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

export const collections = { caseStudies };
