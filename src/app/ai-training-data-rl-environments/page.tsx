import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { COMPANY } from "@/lib/content";
import { LINKS, PROFILE, RL_FAQS as FAQS, RL_OFFER as OFFER } from "@/lib/profile";
import { Header, Footer } from "@/components/site";
import { Faq, PageHero, Section } from "@/components/blocks";
import { JsonLd, ORG, breadcrumb, faqPage, ld, service } from "@/lib/schema";

const PATH = "/ai-training-data-rl-environments";
const TITLE = "RL Environments & AI Training Data Team in India";
const DESCRIPTION =
  "RL environments, evals, rubrics, coding tasks and Telugu/Indic voice data from a vetted engineering bench in Hyderabad, for AI labs and data companies.";

export const metadata: Metadata = pageMeta(TITLE, DESCRIPTION, PATH);

export default function RlPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd
          json={ld(
            ORG,
            service("RL environments and AI training data", DESCRIPTION, PATH, "AI training data"),
            breadcrumb([{ name: TITLE, path: PATH }]),
            faqPage(FAQS),
          )}
        />
        <PageHero
          eyebrow="For frontier AI labs and data companies"
          title={TITLE}
          lead="ElevateBox builds RL environments, evals and training data with a vetted bench of engineers in Hyderabad: ICPC-level talent, Telugu and Indic voice experience, and working replicas of Indian business software."
          crumbs={[{ label: "RL environments & AI training data" }]}
        />

        <Section eyebrow="What we deliver" title="What the team builds">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFER.map((o) => (
              <li key={o.t} className="rounded-3xl bg-white p-7 ring-1 ring-black/5">
                <h3 className="text-lg font-bold">{o.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-3">{o.d}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section tinted eyebrow="Why ElevateBox" title="The facts behind the bench">
          <dl className="grid grid-cols-2 gap-8 rounded-3xl bg-white p-8 lg:grid-cols-3">
            {PROFILE.numbers.map((s) => (
              <div key={s.l}>
                <dt className="text-3xl font-bold text-brand sm:text-4xl">{s.v}</dt>
                <dd className="mt-1 text-sm leading-snug text-ink-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl leading-relaxed text-ink-2">
            {`${COMPANY.name} was founded in ${PROFILE.founded} by Sai Charan L (ACM ICPC All India Rank 14; ex-Google; ex-JPMorgan; founding engineer at superU and ClickPe, YC W23). It builds AI products, apps and voice agents for businesses, and runs its own Telugu-first voice agent, Roopa.`}
          </p>
        </Section>

        <Section eyebrow="Start" title="Talk to us about a project">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-ink p-8 text-white sm:p-10">
              <p className="font-display text-3xl font-bold leading-tight">Tell us the environment, eval or dataset you need</p>
              <p className="mt-3 text-sm text-white/60">We reply with scope, team and timeline.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`mailto:${LINKS.founderEmail}`} className="rounded-full bg-white px-6 py-3.5 text-center text-sm font-semibold text-ink">
                  {`Email ${LINKS.founderEmail}`}
                </a>
                <a href={LINKS.discoveryCall} className="rounded-full border border-white/20 px-6 py-3.5 text-center text-sm font-semibold text-white">
                  Book a discovery call
                </a>
              </div>
            </div>
            <Faq items={FAQS} />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
