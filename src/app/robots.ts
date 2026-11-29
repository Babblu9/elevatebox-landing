export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/content";

// AI search and assistant crawlers are named so they are explicitly welcome on public pages.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_BOTS, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${COMPANY.site}/sitemap.xml`,
  };
}
