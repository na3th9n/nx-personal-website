// Shape of content.yaml. Kept free of Next/Node imports so
// scripts/generate-schema.ts can turn it into content.schema.json.
import { z } from "zod";

const text = z.string().trim().min(1);
const optionalText = text.optional();
const url = text;
// `stack:` with nothing after it parses as null; treat that as "no pills".
const stack = z
  .array(z.union([text, z.number()]).transform(String))
  .nullish()
  .transform((v) => v ?? []);

const link = z.object({ label: text, url });

const photo = z.object({
  file: text,
  alt: text,
  caption: z.string().nullish(),
  focus: optionalText,
});

const job = z.object({
  dates: text,
  title: text,
  company: text,
  company_url: url.optional(),
  summary: optionalText,
  stack,
});

const project = z.object({
  year: z.union([text, z.number()]).transform(String),
  title: text,
  summary: optionalText,
  stack,
  status: z.enum(["shipped", "in progress", "archived"]).optional(),
  live: url.optional(),
  live_label: optionalText,
  source: url.optional(),
  source_label: optionalText,
});

// The last part of a Substack post link (/p/<slug>) names the article's page
// on this site and its text file, writing/<slug>.md.
const SUBSTACK_POST = /^https:\/\/[^/\s]+(?:\/[^\s?#]*)?\/p\/([a-z0-9-]+)\/?$/i;

const article = z
  .object({
    date: z.iso.date("must be a date like 2026-12-23"),
    title: text,
    description: text,
    substack: z
      .string()
      .trim()
      .regex(SUBSTACK_POST, "must be a post link like https://name.substack.com/p/my-post (nothing after the post name)"),
  })
  .transform((a) => ({ ...a, slug: SUBSTACK_POST.exec(a.substack)?.[1] ?? "" }));

export const PILL_COLORS = [
  "blue",
  "sky",
  "indigo",
  "purple",
  "pink",
  "red",
  "orange",
  "yellow",
  "lime",
  "green",
  "teal",
  "gray",
] as const;

export const contentSchema = z.object({
  site: z.object({ name: text, subtitle: text, description: text }),
  sidebar: z.object({
    monogram: text,
    goodreads: url.nullish(),
    link_groups: z
      .array(z.object({ heading: text, links: z.array(link).min(1) }))
      .nullish()
      .transform((v) => v ?? []),
  }),
  intro: z
    .array(text)
    .nullish()
    .transform((v) => v ?? []),
  email: z.email(),
  email_note: z.string().nullish(),
  photos: z
    .array(photo)
    .nullish()
    .transform((v) => v ?? []),
  experience: z
    .array(job)
    .nullish()
    .transform((v) => v ?? []),
  projects: z
    .array(project)
    .nullish()
    .transform((v) => v ?? []),
  substack_profile: url.nullish(),
  writing: z
    .array(article)
    .nullish()
    .transform((v) => v ?? []),
  pill_colors: z
    .record(z.string(), z.enum(PILL_COLORS))
    .nullish()
    .transform((v) => v ?? {}),
  labels: z.object({
    nav_about: text,
    nav_experience: text,
    nav_projects: text,
    nav_writing: text,
    nav_books: text,
    experience_heading: text,
    projects_heading: text,
    writing_heading: text,
    email_prefix: text,
    live_link: text,
    source_link: text,
    substack_link: text,
    substack_profile_link: text,
    reading_time: text,
    not_found_title: text,
    not_found_link: text,
    skip_to_content: text,
    main_nav: text,
    collapse_sidebar: text,
    expand_sidebar: text,
    photos: text,
    previous_photo: text,
    next_photo: text,
    photo_position: text,
  }),
});

export type Content = z.output<typeof contentSchema>;
