# Adding an article

Substack is the source of truth. Copy the post; never rewrite, shorten or "fix" it.
Reading time, the page address and the canonical link are all worked out by the site.

## Steps

1. Drop anything after the post name in the link (`?r=...&utm_...` is tracking).
2. Fetch `https://<publication>/api/v1/posts/<slug>`: JSON with `title`, `subtitle`,
   `post_date`, `audience` and `body_html`. If it is paywalled or cut off, say so and stop.
3. Write `writing/<slug>.md` from `body_html` using the template below. Keep every
   paragraph, heading, list, quote, link, footnote and caption. Leave out subscribe and
   share buttons. Turn embeds into plain links. Say what couldn't be carried over.
4. Save the post's images to `public/writing/<slug>/`.
5. Add the entry to the top of `writing:` in `content.yaml` (newest first).
6. Compare the page with the original, then run `npm run lint` and `npm run build`.

## Entry in content.yaml

```yaml
  - date: 2026-01-31 # the date Substack shows, in Toronto time
    title: Post title, exactly as on Substack
    description: The post's subtitle. If it has none, ask for one.
    substack: https://name.substack.com/p/post-slug
```

## Article file: writing/post-slug.md

No title or subtitle here (the page takes them from `content.yaml`). A blank line
separates paragraphs. Raw HTML is ignored.

```markdown
First paragraph.

## Heading

### Smaller heading

**bold**, *italic*, ~~struck~~, `code`, [a link](https://example.com)

- bullet

1. numbered

> quote

---

![what the picture shows](/writing/post-slug/1.jpg "Caption under it")

A claim.[^1]

[^1]: The footnote.
```
