import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

const registrySchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: fields.date().optional(),
  status: z.enum(['draft', 'published']).default('draft'),
  tags: fields.tags().default([]),
  type: z.enum(['component', 'template', 'skill']),
  category: z.string().min(1),
  framework: z.string().default('React'),
  dependencies: fields.tags().default([]),
  free: z.boolean().default(true),
  version: z.string().default('1.0.0'),
  license: z.string().min(1),
  source: z.string().min(1),
  // Only true for code Fluen wrote. Third-party code is not accepted in the registry.
  original: z.boolean().default(false),
  code: z.string().optional(),
  authorId: z.string().optional(),
  deletedAt: z.string().optional(),
})

export default defineConfig({
  collections: {
    registry: defineCollection({ label: 'Registry', schema: registrySchema }),
    docs: defineCollection({
      label: 'Documentation',
      schema: defaultSchema.extend({
        section: z.string().min(1),
        order: z.number().int().default(0),
      }),
    }),
  },
})
