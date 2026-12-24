import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/Markdown";
import { content } from "@/lib/content";
import { externalProps, Inline } from "@/lib/inline";
import { articleBody, readingMinutes } from "@/lib/writing";

const { labels } = content;

const find = (slug: string) => content.writing.find((a) => a.slug === slug);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

export function generateStaticParams() {
  // Next needs at least one entry to build; with no articles, "_" is a 404.
  return content.writing.length
    ? content.writing.map(({ slug }) => ({ slug }))
    : [{ slug: "_" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const article = find((await params).slug);
  if (!article) return { title: labels.not_found_title };
  const { title, description, substack, date } = article;
  return {
    title,
    description,
    // Tells search engines the Substack post is the original.
    alternates: { canonical: substack },
    openGraph: { type: "article", title, description, url: substack, publishedTime: date },
    twitter: { card: "summary", title, description },
  };
}

export default async function ArticlePage({ params }: PageProps<"/writing/[slug]">) {
  const article = find((await params).slug);
  if (!article) notFound();
  const { slug, title, description, date, substack } = article;
  const body = await articleBody(slug);
  const minutes = await readingMinutes(slug);

  return (
    <article className="page article">
      <header className="article-head">
        <h1 className="article-title">{title}</h1>
        <p className="article-desc">
          <Inline text={description} />
        </p>
        <div className="article-meta">
          <time dateTime={date}>{formatDate(date)}</time>
          <span>{labels.reading_time.replace("{n}", String(minutes))}</span>
          <a href={substack} {...externalProps(substack)}>
            {labels.substack_link} ↗
          </a>
        </div>
      </header>
      <Markdown source={body} />
      <p className="article-foot">
        <a href={substack} {...externalProps(substack)}>
          {labels.substack_link} ↗
        </a>
      </p>
    </article>
  );
}
