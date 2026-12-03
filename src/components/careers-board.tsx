"use client";

import Link from "next/link";
import { useState } from "react";

type Row = { slug: string; title: string; team: string; location: string; type: string };

const PLACES = ["Hyderabad", "Remote"] as const;
const pad = (n: number) => String(n).padStart(2, "0");

function Chip({ on, label, n, click }: { on: boolean; label: string; n: number; click: () => void }) {
  return (
    <button
      type="button"
      onClick={click}
      aria-pressed={on}
      className={`border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${on ? "border-ink bg-ink text-white" : "border-black/25 text-ink hover:border-ink"}`}
    >
      {label} <span className={on ? "text-white/60" : "text-ink/40"}>{n}</span>
    </button>
  );
}

export function CareersBoard({ jobs }: { jobs: Row[] }) {
  const [team, setTeam] = useState<string | null>(null);
  const [place, setPlace] = useState<string | null>(null);

  const teams = Array.from(new Set(jobs.map((j) => j.team)));
  const inPlace = (j: Row) => !place || j.location.includes(place);
  const shown = jobs.filter((j) => (!team || j.team === team) && inPlace(j));

  return (
    <>
      <div className="mx-auto grid max-w-5xl gap-8 border-b border-dashed border-black/20 px-5 pb-12 sm:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink/50">Category</p>
          <div className="flex flex-wrap gap-2">
            <Chip on={!team} label="All" n={jobs.filter(inPlace).length} click={() => setTeam(null)} />
            {teams.map((t) => (
              <Chip key={t} on={team === t} label={t} n={jobs.filter((j) => j.team === t && inPlace(j)).length} click={() => setTeam(team === t ? null : t)} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink/50">Location</p>
          <div className="flex flex-wrap gap-2">
            <Chip on={!place} label="All" n={jobs.filter((j) => !team || j.team === team).length} click={() => setPlace(null)} />
            {PLACES.map((p) => (
              <Chip key={p} on={place === p} label={p} n={jobs.filter((j) => j.location.includes(p) && (!team || j.team === team)).length} click={() => setPlace(place === p ? null : p)} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-20 px-5 py-16 lg:px-8">
        {teams.map((t) => {
          const rows = shown.filter((j) => j.team === t);
          if (!rows.length) return null;
          return (
            <section key={t}>
              <div className="flex items-end justify-between gap-6 border-b-2 border-ink pb-4">
                <h2 className="text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-6xl">{t}</h2>
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink/50">
                  {pad(rows.length)} {rows.length === 1 ? "position" : "positions"}
                </span>
              </div>
              <ul>
                {rows.map((j) => (
                  <li key={j.slug} className="border-b border-dashed border-black/20">
                    <Link href={`/careers/${j.slug}`} className="group flex items-center justify-between gap-6 py-6">
                      <div>
                        <h3 className="text-2xl font-medium tracking-[-0.03em] transition-colors group-hover:text-[#2f5bff] sm:text-[32px] sm:leading-tight">{j.title}</h3>
                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-ink/50">
                          {j.type} · {j.location}
                        </p>
                      </div>
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 shrink-0 text-ink transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 18 18 6M8 6h10v10" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
