import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const showcase = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/showcase" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      image: image(),
      url: z.url(),
      featured: z.number().min(1).optional(),
    }),
});

export const collections = {
  showcase,
};
