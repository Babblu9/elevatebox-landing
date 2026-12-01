# Archived on 2 Dec 2026 (website audit, 30 Nov 2026)

Nothing here is served. It keeps what the audit took off elevatebox.in so it can be published again, one page at a time.

- `pages/`: the 15 merged pages. Each old address now redirects (301) to the stronger page in `next.config.ts` (`MERGED`).
  To bring one back: restore its entry in `src/lib/content.ts` or `src/lib/hyderabad.ts` (or its page file) and delete its line in `MERGED`.
- The 5,796 "Growth Plan for <company>" pages are still in `src/lib/proposals.json` and `src/lib/companies.json` and still open by link.
  They are noindex and out of the sitemap. To publish one: add its path to `src/lib/published-plans.ts`.
  Publish only when it says something a name swap cannot, such as real numbers from a client who agreed.
- The site exactly as it was before: git tag `before-audit-2026-12-02`.
