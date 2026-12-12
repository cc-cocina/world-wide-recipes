import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every recipe file in src/content/recipes must match this shape.
// If something is missing or misspelled, `npm run build` stops and says which file and field.

const units = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'fl_oz', 'oz', 'lb', 'pinch'] as const;

const ingredient = z.object({
  key: z.string().regex(/^[a-z0-9-]+$/, 'keys use lowercase letters, numbers and dashes').optional(),
  amount: z.number().positive().optional(),
  unit: z.enum(units).optional(),
  name: z.string(),
  group: z.string().optional(),
});

const step = z.object({
  title: z.string(),
  text: z.string(),
  minutes: z.number().positive().optional(),
  group: z.string().optional(),
});

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    servings: z.number().int().positive(),
    servingsLabel: z.string().default('servings'),
    cuisine: z.string().optional(),
    category: z.enum(['Breakfast', 'Dinner', 'Side', 'Bread', 'Dessert', 'Snack', 'Drink']),
    time: z.string().optional(),
    addedBy: z.string().optional(),
    added: z.coerce.date(),
    source: z
      .object({
        name: z.string(),
        url: z.url().optional(),
        changes: z.string().optional(),
      })
      .optional(),
    ingredients: z.array(ingredient).min(1),
    steps: z.array(step).min(1),
  }),
});

export const collections = { recipes };
