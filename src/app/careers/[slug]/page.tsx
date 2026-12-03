import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY, JOBS, JOBS_POSTED, getJob } from "@/lib/content";
import { JsonLd, ORG, ld } from "@/lib/schema";
import { pageMeta, withTail } from "@/lib/seo";
import { Header, Footer } from "@/components/site";
import { CtaBand, Section } from "@/components/blocks";
import { ApplyForm } from "@/components/apply-form";

export const dynamicParams = false;

export function generateStaticParams() {
  return JOBS.map((j) => ({ slug: j.slug }));
}

const jobDesc = (j: NonNullable<ReturnType<typeof getJob>>) =>
  withTail(j.about, [
    `${j.type}, ${j.experience}, ${j.location}. Join ElevateBox, the Hyderabad team behind 380+ shipped apps.`,
    `${j.type}, ${j.experience}, ${j.location}. Join ElevateBox, 380+ apps shipped.`,
    `${j.type}, ${j.experience}, ${j.location}. Join the ElevateBox team.`,
    `${j.type}, ${j.experience}, ${j.location}, at ElevateBox.`,
    `${j.location} role at ElevateBox.`,
  ]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const j = getJob(slug);
  if (!j) return {};
  return pageMeta(`${j.title} | Careers | ElevateBox`, jobDesc(j), `/careers/${j.slug}`);
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const j = getJob(slug);
  if (!j) notFound();

  const others = JOBS.filter((o) => o.slug !== j.slug).slice(0, 5);

  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd
          json={ld(ORG, {
            "@type": "JobPosting",
            title: j.title,
            description: [`<p>${j.about}</p>`, "<p>What you will do:</p><ul>", ...j.responsibilities.map((r) => `<li>${r}</li>`), "</ul><p>What we look for:</p><ul>", ...j.requirements.map((r) => `<li>${r}</li>`), "</ul>"].join(""),
            datePosted: j.posted ?? JOBS_POSTED,
            ...(j.location.includes("Remote") ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } } : {}),
            employmentType: ({ "Full-time": "FULL_TIME", Contract: "CONTRACTOR", Apprenticeship: "OTHER" } as Record<string, string>)[j.type] ?? "OTHER",
            hiringOrganization: { "@type": "Organization", "@id": ORG["@id"], name: COMPANY.name, sameAs: COMPANY.site, logo: ORG.logo },
            jobLocation: { "@type": "Place", address: ORG.address },
            url: `${COMPANY.site}/careers/${j.slug}`,
          })}
        />
        <section className="relative overflow-hidden bg-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-40 h-[460px] bg-[radial-gradient(60%_60%_at_40%_30%,#dbe7ff_0%,#f1f5ff_45%,transparent_75%)]" />
          <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8 lg:pt-24">
            <Link href="/careers" className="font-mono text-[11px] uppercase tracking-wider text-ink/50 hover:text-ink">← Careers / {j.team}</Link>
            <h1 className="mt-5 max-w-[18ch] text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{j.title}</h1>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-ink/50">{j.type} · {j.location}{j.pay ? ` · ${j.pay}` : ""}</p>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-2">{j.about}</p>
            <a href="#apply" className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white">Apply for this role ↗</a>
          </div>
        </section>

        <Section>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <dl className="grid grid-cols-2 gap-6 border-b border-black/10 pb-8 sm:grid-cols-4">
                {[
                  ["Team", j.team],
                  ["Location", j.location],
                  ["Type", j.type],
                  ["Experience", j.experience],
                  ...(j.pay ? [["Pay", j.pay]] : []),
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs uppercase tracking-wide text-ink-muted/70">
                      {k}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-brand">{v}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="mt-10 text-2xl font-bold text-brand">
                What you will do
              </h2>
              <ul className="mt-4 space-y-3">
                {j.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-ink-muted">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span className="leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-2xl font-bold text-brand">
                What we are looking for
              </h2>
              <ul className="mt-4 space-y-3">
                {j.requirements.map((r) => (
                  <li key={r} className="flex gap-3 text-ink-muted">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span className="leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>

              {j.assignment && (
                <div className="mt-10 rounded-2xl border border-black/10 p-7">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">Assignment · {j.assignment.time}</p>
                  <h2 className="mt-2 text-2xl font-bold text-brand">Show us, don&apos;t tell us</h2>
                  <p className="mt-3 leading-relaxed text-ink-muted">{j.assignment.brief}</p>
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink-muted">
                    {j.assignment.steps.map((s) => <li key={s} className="leading-relaxed">{s}</li>)}
                  </ol>
                  <p className="mt-4 text-sm text-brand"><b>Send us:</b> {j.assignment.deliver}</p>
                  {j.assignment.link && (
                    <a href={j.assignment.link} target="_blank" rel="noopener" className="mt-4 inline-block rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand">Open the full assignment brief →</a>
                  )}
                </div>
              )}

              <div id="apply" className="mt-10 rounded-2xl bg-[#E3ECFF] p-7">
                <h2 className="text-lg font-semibold text-brand">Apply for this role</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {j.assignment ? "Finish the assignment first, then send it here with your details." : "Send your details and a link to something you have built."}{" "}
                  It reaches the hiring team directly on WhatsApp or email. We reply within five working days.
                </p>
                <ApplyForm role={j.title} />
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-black/5 bg-[#F8FAFC] p-6">
                <h2 className="font-semibold text-brand">Other open roles</h2>
                <ul className="mt-4 space-y-3">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/careers/${o.slug}`}
                        className="block text-sm font-medium text-ink-muted transition-colors hover:text-brand"
                      >
                        {o.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted/70">
                        {o.location}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/careers"
                  className="mt-5 block border-t border-black/10 pt-4 text-sm font-semibold text-brand"
                >
                  All roles →
                </Link>
              </div>
            </aside>
          </div>
        </Section>

        <CtaBand
          title="Not quite your role?"
          lead="Send an open application. We keep strong ones on file and come back when something fits."
          cta="Send an open application"
        />
      </main>
      <Footer />
    </>
  );
}
