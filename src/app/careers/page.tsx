import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd, ORG, breadcrumb, ld, webPage } from "@/lib/schema";
import Link from "next/link";
import { COMPANY, JOBS } from "@/lib/content";
import { Header, Footer } from "@/components/site";
import { CtaBand, PageHero, Section } from "@/components/blocks";

const META_TITLE = "Careers: AI, RL Environment & Forward Deployed Engineer Jobs | ElevateBox";
const META_DESC = "AI jobs at ElevateBox: forward deployed engineers, RL environment engineers, evals, training data and domain experts. Hyderabad or remote. Apply with an assignment.";
export const metadata: Metadata = pageMeta(META_TITLE, META_DESC, "/careers");

const PERKS = [
  { t: "Real ownership", d: "You own features end to end, including the production behaviour after release." },
  { t: "No billable-hours theatre", d: "We measure delivered work, not hours logged against a timesheet." },
  { t: "Learning budget", d: "An annual budget for courses, conferences, and books, approved by default." },
  { t: "Hybrid by default", d: "Two days in the Hyderabad office, the rest wherever you work best." },
  { t: "Health cover", d: "Family health insurance from day one, no waiting period." },
  { t: "Light on-call", d: "A rotation you are staffed for, with time off after a disturbed night." },
];

export default function CareersPage() {
  const teams = Array.from(new Set(JOBS.map((j) => j.team)));

  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd json={ld(ORG, webPage("WebPage", META_TITLE, META_DESC, "/careers", { mainEntity: { "@type": "ItemList", itemListElement: JOBS.map((j, i) => ({ "@type": "ListItem", position: i + 1, name: j.title, url: `${COMPANY.site}/careers/${j.slug}` })) } }), breadcrumb([{ name: "Careers", path: "/careers" }]))} />
        <PageHero
          eyebrow="Careers"
          title="Build the AI that does the work"
          lead="We deploy AI agents inside businesses and build the environments, evals and data that train frontier models. No CV screening theatre: do the assignment, send it in, talk to the team."
          crumbs={[{ label: "Careers" }]}
        />

        <Section
          eyebrow="Open roles"
          title={`${JOBS.length} positions open`}
          lead={`Across ${teams.length} teams: ${teams.join(", ")}.`}
        >
          <div className="space-y-12">
            {teams.map((team) => (
              <div key={team}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">{team}</h3>
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {JOBS.filter((j) => j.team === team).map((j) => (
              <li key={j.slug}>
                <Link
                  href={`/careers/${j.slug}`}
                  className="group flex flex-col gap-3 py-6 transition-colors hover:bg-[#F8FAFC] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div>
                    <h4 className="text-lg font-semibold text-brand">{j.title}</h4>
                    <p className="mt-1 text-sm text-ink-muted">{j.about}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-black/10 px-3 py-1 text-ink-muted">
                      {j.location}
                    </span>
                    <span className="rounded-full border border-black/10 px-3 py-1 text-ink-muted">
                      {j.type}
                    </span>
                    {j.pay && <span className="rounded-full bg-brand px-3 py-1 font-medium text-white">{j.pay}</span>}
                    <span className="font-semibold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section tinted eyebrow="Working here" title="What the job is actually like">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PERKS.map((p) => (
              <div key={p.t} className="rounded-2xl bg-white p-7 shadow-sm">
                <h3 className="font-semibold text-brand">{p.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Hiring process" title="Four steps. The work speaks first.">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Do the assignment", d: "Every role page has a short, real task. Push it to a repo or Drive folder and give charan@elevatebox.in access." },
              { n: "02", t: "Apply on the role page", d: "Your details and the assignment link go straight to the hiring team on WhatsApp or email." },
              { n: "03", t: "Review and call", d: "We read every submission and reply within five working days. Then thirty minutes walking through your work." },
              { n: "04", t: "Team conversation", d: "Meet the people you would work with. Offers move fast after this." },
            ].map((s) => (
              <li key={s.n} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <span className="text-sm font-bold text-accent">{s.n}</span>
                <h3 className="mt-2 font-semibold text-brand">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <CtaBand
          title="Nothing fits right now?"
          lead="Send us your work anyway. We open roles regularly and keep good applications on file."
          cta="Send an open application"
        />
      </main>
      <Footer />
    </>
  );
}
