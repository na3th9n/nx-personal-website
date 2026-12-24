import type { Metadata } from "next";
import Link from "next/link";
import { Row } from "@/components/Row";
import { content } from "@/lib/content";
import { externalProps, Inline } from "@/lib/inline";
import { readingMinutes } from "@/lib/writing";

const { labels } = content;

export const metadata: Metadata = { title: labels.writing_heading };

export default async function WritingPage() {
  const articles = await Promise.all(
    content.writing.map(async (a) => ({ ...a, minutes: await readingMinutes(a.slug) })),
  );
  return (
    <div className="page writing-page">
      <h1 className="page-title">{labels.writing_heading}</h1>
      {content.substack_profile && (
        <p className="page-link">
          <a href={content.substack_profile} {...externalProps(content.substack_profile)}>
            {labels.substack_profile_link} ↗
          </a>
        </p>
      )}
      {articles.length > 0 && (
        <ul className="rows">
          {articles.map((a) => (
            <Row
              key={a.slug}
              when={a.date.slice(0, 4)}
              aside={labels.reading_time.replace("{n}", String(a.minutes))}
            >
              <h2 className="row-title">
                <Link href={`/writing/${a.slug}`}>{a.title}</Link>
              </h2>
              <p className="row-desc">
                <Inline text={a.description} />
              </p>
              <div className="proj-meta">
                <a href={a.substack} {...externalProps(a.substack)}>
                  {labels.substack_link} ↗
                </a>
              </div>
            </Row>
          ))}
        </ul>
      )}
    </div>
  );
}
