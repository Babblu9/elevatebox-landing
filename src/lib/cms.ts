// Studio connect guide: version 6 · blocks guide: version 1.4
// Growth Studio (Growth Combinator's CMS) is read at BUILD time: pages are prerendered, so a
// publish in Studio calls /api/revalidate (src/app/api/revalidate/route.ts), which starts a Vercel rebuild.
// A network error or 5xx throws and fails the build, so the last good deploy stays live (guide 9a).
const CMS = `${process.env.CMS_API_URL ?? "https://cms.gcombinator.co"}/api/v1/sites/elevatebox`;
import { RICH_POSTS } from "./posts/rich";
export const BLOG_PATH = "/blogs"; // owner's choice: Studio posts join the existing /blogs

export interface CmsPostMeta {
  slug: string; locale: string; title: string; description: string;
  imageUrl: string | null; imageAlt: string | null; ogImageUrl: string | null;
  tags: string[]; readingTimeMinutes: number;
  publishedAt: string | null; updatedAt: string | null;
  heading: string | null; eyebrow: string | null;
  standfirst: string | null; faqHeading: string | null;
  /** Posts from Roopa's blog admin only: the Meta Title exactly as typed, and the Meta Keywords. */
  metaTitle?: string; keywords?: string[];
}
export interface CmsPost extends CmsPostMeta {
  contentHtml: string;
  toc?: { id: string; text: string; level: number }[];
  faq: { q: string; a: string }[];
  faqPlacement: "body" | "field";
  headline: string | null; breadcrumbLabel: string | null;
}
export interface CmsPageLink {
  path: string; kind: string; title: string; label: string; description: string;
  imageUrl: string | null; imageAlt: string | null;
}
export interface CmsPage extends CmsPost {
  id: string; path: string; kind: string; noindex: boolean;
  breadcrumbs: CmsPageLink[]; children?: CmsPageLink[];
}
export interface CmsPathEntry { id: string; path: string; locale: string; inFolder: boolean; noindex: boolean; lastmod: string | null }

async function cms<T>(path: string): Promise<T | null> {
  const res = await fetch(CMS + path); // a network error throws: fail the build
  if (res.status === 404) return null; // a real "not found"
  if (!res.ok) throw new Error(`Studio answered ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

// ponytail: English only (the site has one language); other locales are ignored.
const once = <T,>(f: () => Promise<T>) => { let p: Promise<T> | undefined; return () => (p ??= f()); };

// Posts written for this site in Roopa's blog admin (roopa.elevatebox.in/admin/blogs), put in Studio's
// shape so they share its layout, list and sitemap. Read at build time like Studio: a publish there
// pings /api/blog-changed, which rebuilds. A feed error throws, so the last good deploy stays live.
const ROOPA_FEED = process.env.ROOPA_BLOG_FEED_URL ?? "https://roopa.elevatebox.in/api/public/blog-posts?site=elevatebox";
interface RoopaPost {
  slug: string; title: string; seoTitle: string; metaDescription: string; metaKeywords: string[];
  bodyHtml: string; coverImageUrl: string | null; publishedAt: string; updatedAt: string;
}
const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const headingId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const fetchRoopaFeed = async () => {
  // The feed is cached for a minute at Roopa's edge; the extra parameter always gets the current one.
  const res = await fetch(`${ROOPA_FEED}&t=${Date.now()}`);
  if (!res.ok) throw new Error(`Roopa blog feed answered ${res.status}`);
  return ((await res.json()) as { posts: RoopaPost[] }).posts;
};
/** What the feed looked like, as one string: /api/blog-changed compares it with the build's. */
export const roopaFeedStamp = (posts: RoopaPost[]) => posts.map((p) => `${p.slug}@${p.updatedAt}`).sort().join(",");

export const getRoopaPosts = once(async (): Promise<CmsPost[]> =>
  (await fetchRoopaFeed()).map((p) => {
    const toc: NonNullable<CmsPost["toc"]> = [];
    // Give each h2 an id so the side contents list can link to it.
    const contentHtml = p.bodyHtml.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
      const id = headingId(text(inner)) || `section-${toc.length + 1}`;
      toc.push({ id, text: text(inner), level: 2 });
      return `<h2 id="${id}">${inner}</h2>`;
    });
    return {
      slug: p.slug, locale: "en", title: p.title, description: p.metaDescription,
      imageUrl: p.coverImageUrl, imageAlt: p.coverImageUrl ? p.title : null, ogImageUrl: p.coverImageUrl,
      tags: [], readingTimeMinutes: Math.max(1, Math.round(text(p.bodyHtml).split(" ").length / 200)),
      publishedAt: p.publishedAt, updatedAt: p.updatedAt,
      heading: null, eyebrow: null, standfirst: null, faqHeading: null,
      metaTitle: p.seoTitle, keywords: p.metaKeywords,
      contentHtml, toc, faq: [], faqPlacement: "body", headline: null, breadcrumbLabel: null,
    };
  }),
);

export const getStudioPosts = once(async () => {
  const out: CmsPostMeta[] = [];
  for (let page = 1; ; page++) {
    const r = await cms<{ pages: number; items: CmsPostMeta[] }>(`/blog?page=${page}&limit=500`);
    if (!r) throw new Error("Studio site 'elevatebox' not found");
    out.push(...r.items);
    if (page >= r.pages) break;
  }
  // Roopa admin posts, then our own long-form posts, all in Studio's shape so they share its layout,
  // list and sitemap. On a slug clash Studio's post wins, then Roopa's.
  for (const more of [await getRoopaPosts(), RICH_POSTS]) {
    const taken = new Set(out.map((p) => p.slug));
    out.push(...more.filter((p) => !taken.has(p.slug)));
  }
  return out.sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
  );
});

export const getStudioPost = async (slug: string) =>
  (await cms<CmsPost>(`/blog/${encodeURIComponent(slug)}`)) ??
  (await getRoopaPosts()).find((p) => p.slug === slug) ??
  RICH_POSTS.find((p) => p.slug === slug) ??
  null;

/** Pages at any address (guide section 10): published paths outside the blog folder. */
export const getStudioPaths = once(async () => {
  const r = await cms<{ paths: CmsPathEntry[] }>("/paths?locale=en");
  if (!r) throw new Error("Studio site 'elevatebox' not found");
  return r.paths.filter((e) => !e.inFolder && e.locale === "en");
});

export const getStudioPage = (path: string) => cms<CmsPage>(`/resolve?path=${encodeURIComponent(path)}&locale=en`);
