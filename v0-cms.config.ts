import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    home: defineCollection({
      label: 'Portfolio content',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        heroIntro: fields.textarea(),
        about: fields.textarea(),
        services: z.array(z.object({ title: z.string(), description: z.string(), icon: z.string() })),
        skillGroups: z.array(z.object({ label: z.string(), skills: z.array(z.string()) })),
        certifications: z.array(z.object({ title: z.string(), provider: z.string(), date: z.string() })),
        product: z.object({ title: z.string(), description: z.string(), status: z.string() }),
        email: fields.email().optional(),
        linkedin: fields.url().optional(),
        instagram: fields.url().optional(),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        status: z.string(),
        tags: fields.tags(),
      }),
    }),
  },
})
