"use client";

import { useState } from "react";
import { COMPANY } from "@/lib/company";

// ponytail: no backend. The form composes one message and opens WhatsApp or email with it;
// add a POST to the booking Worker if applications ever need a dashboard.
const HIRING_EMAIL = "charan@elevatebox.in";

const FIELDS = [
  { k: "name", l: "Full name", t: "text", req: true },
  { k: "email", l: "Email", t: "email", req: true },
  { k: "phone", l: "WhatsApp number", t: "tel", req: true },
  { k: "profile", l: "LinkedIn, GitHub or portfolio", t: "url", req: true },
  { k: "work", l: "Assignment link (repo or Drive folder)", t: "url", req: true },
  { k: "notes", l: "Anything we should know (notice period, expected pay, questions)", t: "textarea", req: false },
] as const;

export function ApplyForm({ role }: { role: string }) {
  const [v, setV] = useState<Record<string, string>>({});
  const [invited, setInvited] = useState(false);

  const body = [
    `Application: ${role}`,
    ...FIELDS.filter((f) => v[f.k]).map((f) => `${f.l}: ${v[f.k]}`),
    invited ? `Repo access given to ${HIRING_EMAIL}` : "",
  ].filter(Boolean).join("\n");

  const send = (via: "wa" | "mail") => (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    const form = (e.currentTarget as HTMLElement).closest("form");
    if (form && !form.reportValidity()) return;
    window.open(
      via === "wa"
        ? `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`
        : `mailto:${HIRING_EMAIL}?subject=${encodeURIComponent(`Application: ${role}`)}&body=${encodeURIComponent(body)}`,
      "_blank",
    );
  };

  const input = "mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-brand outline-none focus:border-accent";

  return (
    <form onSubmit={send("wa")} className="mt-5 grid gap-4 sm:grid-cols-2">
      {FIELDS.map((f) => (
        <label key={f.k} className={`text-sm font-medium text-brand ${f.t === "textarea" ? "sm:col-span-2" : ""}`}>
          {f.l}{f.req && <span className="text-accent"> *</span>}
          {f.t === "textarea" ? (
            <textarea rows={3} className={input} value={v[f.k] || ""} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} />
          ) : (
            <input type={f.t} required={f.req} className={input} value={v[f.k] || ""} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} />
          )}
        </label>
      ))}
      <label className="flex items-start gap-3 text-sm text-ink-muted sm:col-span-2">
        <input type="checkbox" className="mt-1 size-4 accent-[#2563eb]" checked={invited} onChange={(e) => setInvited(e.target.checked)} />
        <span>If my assignment is a GitHub repo, I have invited <b className="text-brand">{HIRING_EMAIL}</b> as a collaborator. Drive folders: share with the same address.</span>
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white">Send on WhatsApp</button>
        <button type="button" onClick={send("mail")} className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">Send by email</button>
      </div>
    </form>
  );
}
