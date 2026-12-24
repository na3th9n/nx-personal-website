// Renders an article from writing/*.md. Runs at build time only, and raw HTML
// in the text is ignored.
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { externalProps } from "@/lib/inline";

const components: Components = {
  // The page already has an <h1> (the title).
  h1: "h2",
  a: ({ node, href = "", ...props }) => {
    void node; // not an HTML attribute
    return <a href={href} {...props} {...externalProps(href)} />;
  },
  // A picture on its own line becomes a figure; its "title" is the caption:
  //   ![what it shows](/writing/my-post/1.jpg "Caption under it")
  p: ({ node, children }) => {
    const only = node?.children.length === 1 ? node.children[0] : undefined;
    if (only?.type !== "element" || only.tagName !== "img") return <p>{children}</p>;
    const caption = only.properties.title;
    return (
      <figure>
        {children}
        {caption && <figcaption>{String(caption)}</figcaption>}
      </figure>
    );
  },
  img: ({ src, alt = "" }) => (
    // Article images have no known size, so next/image can't be used.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" />
  ),
};

export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {source}
      </ReactMarkdown>
    </div>
  );
}
