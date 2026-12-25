import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const repositorySchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
  role: z.string().min(1).optional(),
});

const baseCatalogFields = {
  title: z.string().min(1),
  summary: z.string().min(1),
  topics: z.array(z.string().min(1)).min(1),
  stack: z.array(z.string().min(1)),
  repoUrl: z.string().url().optional(),
  repositories: z.array(repositorySchema).default([]),
  websiteUrl: z.string().url().optional(),
  status: z.enum(['draft', 'active', 'stable', 'archived']).default('active'),
  relatedDocs: z.array(z.string().min(1)).default([]),
  featured: z.boolean().default(false),
  updatedAt: z.string().optional(),
};

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ideas' }),
  schema: z.object({
    ...baseCatalogFields,
    phase: z.literal('vapor'),
  }),
});

const pocs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pocs' }),
  schema: z.object({
    ...baseCatalogFields,
    phase: z.literal('liquid'),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }),
  schema: z.object({
    ...baseCatalogFields,
    phase: z.literal('solid'),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z
    .object({
      title: z.string().min(1),
      summary: z.string().min(1),
      docKind: z.enum(['topic', 'project']),
      topic: z.string().min(1).optional(),
      projectSlug: z.string().min(1).optional(),
      order: z.number().int().default(100),
      topics: z.array(z.string().min(1)).default([]),
      repoUrl: z.string().url().optional(),
      updatedAt: z.string().optional(),
    })
    .superRefine((data, ctx) => {
      if (data.docKind === 'topic' && !data.topic) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Topic documentation entries must specify a `topic` field.',
          path: ['topic'],
        });
      }
      if (data.docKind === 'project' && !data.projectSlug) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Project documentation entries must specify a `projectSlug` field.',
          path: ['projectSlug'],
        });
      }
    }),
});

export const collections = {
  ideas,
  pocs,
  products,
  docs,
};
