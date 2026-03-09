import { defineCollection, z } from 'astro:content';
import { pillars } from '../config/site.config';

const pillarIds = pillars.map(p => p.id) as [string, ...string[]];

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // Post ID for sync with external tools
    automarticlesId: z.string().optional(),

    // Article source (for performance analysis — INTERNAL)
    source: z.enum(['automarticles', 'claude-code', 'manual', 'steal-like-an-artist']).optional(),

    // Reference for "Steal Like an Artist" articles
    reference_url: z.string().url().optional(),
    reference_title: z.string().optional(),

    // Main content
    title: z.string(),
    description: z.string(),

    // Metadata
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    // Category
    category: z.object({
      id: z.string().optional(),
      name: z.string(),
    }),

    // Featured image
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }).optional(),

    // SEO
    readTime: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),

    // Pillar-Cluster Architecture
    pillar: z.enum(pillarIds).optional(),
    isPillar: z.boolean().default(false),
    legacyUrl: z.boolean().default(false),
  }),
});

export const collections = {
  blog: blogCollection,
};
