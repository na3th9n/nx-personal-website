import { externalProps } from "@/lib/inline";

export type LinkGroup = { heading: string; links: { label: string; url: string }[] };

// The headed link lists in the sidebar, and in the footer on mobile.
export function LinkGroups({ groups }: { groups: LinkGroup[] }) {
  return groups.map((g) => (
    <div className="link-group" key={g.heading}>
      <p className="link-heading">{g.heading}</p>
      {g.links.map((l) => (
        <a key={l.url} href={l.url} {...externalProps(l.url)}>
          {l.label} ↗
        </a>
      ))}
    </div>
  ));
}
