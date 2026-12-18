import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const actualites = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/actualites" }),
    schema: z.object({
        title: z.string(),
        draft: z.boolean().default(false),
        date: z.coerce.date(),
        excerpt: z.string(),
        image: z.string().optional(),
        featured: z.boolean().default(false)
    })
});

export const collections = {
    actualites
};
