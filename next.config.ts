import type { NextConfig } from "next";

// Vercel builds and serves this site (git integration on main). Pages are still prerendered at
// build time; the only server code is /api/revalidate, which Growth Studio calls to start a rebuild.
// Public URLs of the paid-call ad pages -> internal tier (owner: no prices in URLs).
// ponytail: duplicated from CONSULTS[].path in src/lib/content.ts; change both together.
const AD_PAGES: [string, string][] = [
  ["/tech-consultation", "499"],
  ["/product-review", "1499"],
  ["/project-assessment", "3499"],
];

// Website audit, 30 Nov 2026: pages that competed with a stronger page for the same search, merged
// into it. Their text is kept in archive/2026-12-audit.
const MERGED: [string, string][] = [
  ["/app-development-company-telangana", "/mobile-app-development-company-hyderabad"],
  ["/technologies/kotlin", "/technologies/android"],
  ["/technologies/swift", "/technologies/ios"],
  ["/technologies/figma", "/services/ui-ux-design"],
  ["/technologies/adobe-xd", "/services/ui-ux-design"],
  ["/technologies/photoshop", "/services/ui-ux-design"],
  ["/locations/hyderabad", "/software-development-company-hyderabad"],
  ["/best-ai-developers-in-hyderabad", "/ai-development-company-hyderabad"],
  ["/services/financial-product-development", "/industries/fintech"],
  ["/technologies/web-frameworks", "/technologies"],
  ["/locations/dubai", "/global/app-development-company-dubai"],
  ["/locations/uae", "/global/app-development-company-dubai"],
  ["/locations/usa", "/global/app-development-company-usa"],
  ["/locations/california", "/global/app-development-company-usa"],
  ["/locations/uk", "/global/app-development-company-uk"],
];

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // /book/<tier>/form talks to the booking Worker (leads, Razorpay, admin, Meta CAPI) same-origin.
  // ponytail: workers.dev host until the Worker moves to the elevatebox.in Cloudflare account.
  async rewrites() {
    return [
      { source: "/api/consult/:path*", destination: "https://elevatebox-consult.lsaicharan01.workers.dev/api/:path*" },
      ...AD_PAGES.flatMap(([path, tier]) => [
        { source: path, destination: `/book/${tier}` },
        { source: `${path}/form`, destination: `/book/${tier}/form` },
      ]),
    ];
  },
  // Old price URLs (live ads, shared links) move to the neutral ones; query strings carry over.
  async redirects() {
    return [
      ...MERGED.map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
      // Free-call static ads (Meta campaign "Free call with Charan") link here; /book/499 is the free call now.
      { source: "/book/free", destination: "/tech-consultation", permanent: false },
      // Same business listed twice (two websites); one plan stays.
      { source: "/proposals/varsha-engineering-co-hyderabad-2", destination: "/proposals/varsha-engineering-co-hyderabad", permanent: true },
      ...AD_PAGES.flatMap(([path, tier]) => [
      { source: `/book/${tier}`, destination: path, permanent: true },
      { source: `/book/${tier}/form`, destination: `${path}/form`, permanent: true },
    ]),
    ];
  },
};

export default nextConfig;
