import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { rssSchema } from "@astrojs/rss";

import { DATA_DIR as dataDir } from "./lib/data-source.mjs";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `${dataDir}/blog` }),
  schema: rssSchema.extend({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `${dataDir}/works` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().default(""),
      type: z.enum(["paper", "project"]).default("project"),
      year: z.number(),
      current: z.boolean().default(false),
      endYear: z.number().optional(),
      role: z.string().optional(),
      authors: z.array(z.string()).default([]),
      venue: z.string().optional(),
      venueAbbr: z.string().optional(),
      highlight: z.boolean().default(false),
      abstract: z.string().optional(),
      links: z.record(z.string(), z.url()).default({}),
      stack: z.array(z.string()).default([]),
      cover: image().optional(),
      logo: image().optional(),
      logoBg: z.string().optional(),
      url: z.url().optional(),
      repo: z.url().optional(),
      featured: z.boolean().default(false),
      personal: z.boolean().default(false),
      order: z.number().optional(),
    }),
});

export const collections = { blog, works };
