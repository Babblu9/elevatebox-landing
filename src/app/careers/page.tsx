import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd, ORG, breadcrumb, ld, webPage } from "@/lib/schema";
import { COMPANY, JOBS } from "@/lib/content";
import { Header, Footer } from "@/components/site";
import { CareersBoard } from "@/components/careers-board";

const META_TITLE = "Careers: AI, RL Environment & Forward Deployed Engineer Jobs | ElevateBox";
const META_DESC = "AI jobs at ElevateBox: forward deployed engineers, RL environment engineers, evals, training data and domain experts. Hyderabad or remote. Apply with an assignment.";
export const metadata: Metadata = pageMeta(META_TITLE, META_DESC, "/careers");

/* Layout after arcfront.ai/careers (owner, 4 Dec 2026): oversized headline, mono filter chips with counts,
   big team headings with a position count, large role rows with an arrow. Our copy, colours and fonts. */
const BUILD = [
  { k: "01 / Agents · Voice · Internal apps", t: "Forward deployed engineering", d: "Engineers inside a customer's business who find the work that eats their week and ship the agent that does it, live in two weeks." },
  { k: "02 / Code · Tool use · Computer use", t: "RL environments", d: "Sandboxed tasks with rewards that are hard to game, built from real work so every task has a true answer to check against." },
  { k: "03 / Finance · Healthcare · Indian languages", t: "Evals and training data", d: "Expert-written tasks, rubrics and trajectories that show exactly where models fail, and the data that fixes it." },
];

const STEPS = [
  { n: "01", t: "Do the assignment", d: "Every role page has a short, real task. Push it to a repo or Drive folder and give charan@elevatebox.in access." },
  { n: "02", t: "Apply on the role page", d: "Your details and the assignment link reach the hiring team on WhatsApp or email." },
  { n: "03", t: "Review and call", d: "We read every submission and reply within five working days, then walk through your work together." },
  { n: "04", t: "Meet the team", d: "Meet the people you would work with. Offers move fast after this." },
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <JsonLd json={ld(ORG, webPage("WebPage", META_TITLE, META_DESC, "/careers", { mainEntity: { "@type": "ItemList", itemListElement: JOBS.map((j, i) => ({ "@type": "ListItem", position: i + 1, name: j.title, url: `${COMPANY.site}/careers/${j.slug}` })) } }), breadcrumb([{ name: "Careers", path: "/careers" }]))} />

        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-40 h-[520px] bg-[radial-gradient(60%_60%_at_40%_30%,#dbe7ff_0%,#f1f5ff_45%,transparent_75%)]" />
          <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-20 lg:px-8 lg:pt-28">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink/50">Careers · {String(JOBS.length).padStart(2, "0")} open roles · Intake open</p>
            <h1 className="mt-5 max-w-[14ch] text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[88px]">
              Build the AI that does the work
            </h1>
            <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-ink-2">
              We&apos;re hiring in Hyderabad and remote across India: forward deployed engineers who ship agents inside real businesses, engineers who build RL environments and evals, and domain experts who can see exactly where a model gets their field wrong.
            </p>
          </div>
        </section>

        <CareersBoard jobs={JOBS.map(({ slug, title, team, location, type }) => ({ slug, title, team, location, type }))} />

        <section className="bg-[#070b18] text-white">
          <div className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">What you would build</p>
            <h2 className="mt-4 max-w-[18ch] text-4xl font-semibold leading-none tracking-[-0.04em] text-white sm:text-6xl">From real work to working AI</h2>
            <div className="mt-14 grid gap-px bg-white/15 sm:grid-cols-3">
              {BUILD.map((b) => (
                <div key={b.t} className="bg-[#070b18] p-6 sm:pr-8">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7fb2ff]">{b.k}</p>
                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-white">{b.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/65">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
          <div className="flex items-end justify-between gap-6 border-b-2 border-ink pb-4">
            <h2 className="text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-6xl">How hiring works</h2>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink/50">04 steps</span>
          </div>
          <ol className="grid sm:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="border-b border-dashed border-black/20 py-6 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink/50">{s.n}</p>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.02em]">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-wider text-ink/50">
            Nothing fits? Send your work to <a href="mailto:charan@elevatebox.in" className="text-ink underline">charan@elevatebox.in</a>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
