// The text of the articles in writing/, read at build time.
const WORDS_PER_MINUTE = 225;

export async function articleBody(slug: string): Promise<string> {
  return (await import(`../../writing/${slug}.md`)).default;
}

/** Estimated from the word count, so it stays right when the text changes. */
export async function readingMinutes(slug: string): Promise<number> {
  const text = (await articleBody(slug)).replace(/\]\([^)]*\)/g, "]"); // link and image addresses
  const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
