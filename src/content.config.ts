import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { topics, type Topic } from './config/topics';
import { series } from './config/editorial';
import { diagramIds } from './diagrams';
import { z } from 'astro/zod';

const locale = z.enum(['es', 'en']);
const status = z.enum(['launch', 'experimental', 'prototype', 'pre-alpha', 'open-source', 'released', 'archived']);
const title = z.object({ title: z.string(), description: z.string() });
const link = z.object({ name: z.string(), url: z.url() });
const mediaId = z.string().regex(/^[a-z0-9-]+$/);
const mediaPath = z.string().regex(/^\/media\//);
const localizedText = z.object({ es: z.string(), en: z.string() });
const named = z.object({ name: z.string(), text: z.string() });

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: title.extend({
      lang: locale, order: z.number().int().nonnegative(), category: z.string(),
      // One line for the home and index plates: what it is, in the reader's words.
      tagline: z.string().max(110),
      area: z.enum(['commerce', 'agents', 'creation', 'lab']),
      status, group: z.enum(['project', 'lab']), featured: z.boolean().default(false),
      stack: z.array(z.string()).min(1), cover: mediaId.optional(), media: z.array(mediaId).default([]),
      links: z.array(link).default([]),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // Why the project exists, in the owner's own story. Only when the owner has told it.
      origin: z.array(z.string()).default([]),
      // Major versions, oldest first: what each one set out to fix, what it gained and what it left open.
      versions: z.array(z.object({
        name: z.string(), date: z.string(), short: z.string(), problem: z.string(), gain: z.string(), gap: z.string(),
      })).default([]),
      // Only for projects without an origin: the origin already tells the problem.
      problem: z.array(z.string()).default([]),
      solution: z.array(z.string()).min(1),
      // What the tool prints, trimmed, and what it means. Shown right after the solution.
      demo: z.string().optional(), demoText: z.string().optional(),
      capabilities: z.array(z.string()).default([]),
      // For a project that does several distinct things: each one explained, in place of the list.
      powers: z.array(named).default([]),
      diagrams: z.array(z.object({ id: z.enum(diagramIds), title: z.string(), text: z.string() })).default([]),
      architecture: z.array(z.string()).min(1),
      verified: z.array(z.string()).default([]),
      limits: z.array(z.string()).default([]),
    }),
  }),
  writing: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: title.extend({
      lang: locale, date: z.coerce.date(), tags: z.array(z.enum(Object.keys(topics) as [Topic, ...Topic[]])).min(1),
      cover: mediaId.optional(), media: z.array(mediaId).default([]),
      featured: z.boolean().default(false),
      format: z.enum(['article', 'note', 'tutorial', 'experiment']).default('article'),
      series: z.enum(Object.keys(series) as [keyof typeof series, ...(keyof typeof series)[]]).optional(),
      projects: z.array(z.string()).default([]),
      archive: z.boolean().default(false), repositories: z.array(link).default([]),
    }),
  }),
  updates: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
    schema: title.extend({
      lang: locale, date: z.coerce.date(), project: z.string(), kind: z.enum(['release', 'update']),
      source: link.optional(),
    }),
  }),
  views: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/views' }),
    schema: title.extend({
      lang: locale, date: z.coerce.date().optional(), portrait: mediaId.optional(),
      // Home only: the statement in the first viewport and the framing of each group of work.
      statement: z.string().optional(),
      areas: z.array(z.object({
        id: z.enum(['commerce', 'agents', 'creation', 'lab']), title: z.string(), text: z.string(),
      })).default([]),
      // About only: the career timeline, newest first.
      career: z.array(z.object({
        period: z.string(), role: z.string(), place: z.string(), text: z.string(),
      })).default([]),
      principles: z.array(named).default([]),
    }),
  }),
  media: defineCollection({
    loader: file('./src/content/media.json'),
    schema: z.discriminatedUnion('kind', [
      z.object({ kind: z.literal('image'), src: mediaPath, dark: mediaPath.optional(), width: z.number().int().positive(),
        height: z.number().int().positive(), alt: localizedText, caption: localizedText }),
      z.object({ kind: z.literal('video'), src: mediaPath, width: z.number().int().positive(),
        height: z.number().int().positive(), poster: mediaId, loop: z.boolean().default(false), caption: localizedText }),
    ]),
  }),
};
