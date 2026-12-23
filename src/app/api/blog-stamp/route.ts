// The Roopa blog feed as it was when this deploy was built. /api/blog-changed compares it with the live feed.
import { fetchRoopaFeed, roopaFeedStamp } from "@/lib/cms";

export const dynamic = "force-static";

export async function GET() {
  return new Response(roopaFeedStamp(await fetchRoopaFeed()));
}
