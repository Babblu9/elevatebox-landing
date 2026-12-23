// Roopa's blog admin calls this after a publish, unpublish or edit of an ElevateBox post.
// Blog pages are prerendered at build time, so a real change starts a Vercel rebuild through the
// same deploy hook Growth Studio uses (see ../revalidate/route.ts).
// ponytail: no secret. It only rebuilds when the live feed differs from the one this deploy was
// built from, so a stranger calling it does nothing. Calls made while that rebuild is still running
// each start another build; add a shared secret if that is ever abused.
import { fetchRoopaFeed, roopaFeedStamp } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const hook = process.env.CMS_DEPLOY_HOOK_URL;
  if (!hook) return Response.json({ ok: false }, { status: 503 });
  const built = await fetch(new URL("/api/blog-stamp", request.url));
  if (!built.ok) return Response.json({ ok: false }, { status: 502 });
  if ((await built.text()) === roopaFeedStamp(await fetchRoopaFeed())) return Response.json({ ok: true, rebuild: false });

  const ok = await fetch(hook, { method: "POST" }).then((r) => r.ok, () => false);
  return Response.json({ ok, rebuild: ok }, { status: ok ? 200 : 502 });
}
