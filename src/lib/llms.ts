// /llms.txt and /llms-full.txt, built from the same facts as /about and the schema.
import { CATEGORIES, COMPANY, DISCOVERY, FAQS } from "@/lib/content";
import { FOUNDER_BIO, LINKS, PROFILE, RL_FAQS, RL_OFFER } from "@/lib/profile";

const S = COMPANY.site;

const PAGES: [string, string, string][] = [
  ["About ElevateBox", "/about", "Company profile: what ElevateBox builds, founder, timeline, numbers, how to work with us"],
  ["RL environments & AI training data", "/ai-training-data-rl-environments", "RL environments, evals, rubrics, coding tasks and Telugu/Indic voice data for AI labs"],
  ["AI development company in Hyderabad", "/ai-development-company-hyderabad", "AI products, agents and automation built in Hyderabad"],
  ["AI voice calling agent (Roopa)", "/ai-voice-calling-agent-hyderabad", "Roopa, Telugu-first AI phone calls for Indian businesses"],
  ["Best AI developers in Hyderabad", "/best-ai-developers-in-hyderabad", "The engineers behind ElevateBox's AI work"],
  ["Mobile app development company in Hyderabad", "/mobile-app-development-company-hyderabad", "Android, iOS, Flutter and React Native apps"],
  ["Hire mobile app developers in Hyderabad", "/hire-mobile-app-developers-hyderabad", "Dedicated app developers"],
  ["Web development company in Hyderabad", "/web-development-company-hyderabad", "Websites and web apps"],
  ["Software development company in Hyderabad", "/software-development-company-hyderabad", "Custom software and SaaS"],
  ["MVP development company in Hyderabad", "/mvp-development-company-hyderabad", "MVPs for startups"],
  ["App development company in Telangana", "/app-development-company-telangana", "Apps for businesses across Telangana"],
  ["Services", "/services", "All services"],
  ["AI solutions", "/ai-solutions", "AI automation, agents and integrations"],
  ["Products", "/products", "Ready-to-launch products"],
  ["Portfolio", "/portfolio", "Client projects"],
  ["Courses", "/courses", "AI and coding training"],
  ["Careers", "/careers", "Open roles"],
  ["Blog", "/blogs", "Articles on building software and AI in India"],
  ["Contact", "/contact", "Email, phone and office address"],
];

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

export const llmsTxt = () => `# ${COMPANY.name}

> ${PROFILE.summary}

## Facts
- Legal name: ${COMPANY.legal}
- Founded: ${PROFILE.founded}, Hyderabad
- Offices: ${PROFILE.locations}; registered office: ${COMPANY.address}
- Builds: ${PROFILE.services.join(", ")}
- Pricing: ${PROFILE.pricing}
- Own product: ${PROFILE.roopa}
${list(PROFILE.numbers.map((n) => `${n.l}: ${n.v}`))}
- ElevateBox Software Engineering Fellows program: a vetted engineering bench in Hyderabad
- For AI labs and data companies: RL environment engineering, evals and rubrics, coding task authoring, Telugu/Indic and voice data, replicas of Indian business apps for RL gyms (${S}/ai-training-data-rl-environments)

## Selected work (anonymised)
${list(PROFILE.work)}

## Founder
${FOUNDER_BIO.name}, ${FOUNDER_BIO.role} (${LINKS.linkedinFounder})
${list(FOUNDER_BIO.facts)}

## Contact and booking
- Email: ${LINKS.founderEmail} (general: ${COMPANY.email})
- Phone: ${COMPANY.phone} (${COMPANY.hours})
- ₹499 strategy call: ${LINKS.strategyCall}
- Project discovery call and quotation: ${LINKS.discoveryCall}
- 1:1 call with the founder: ${LINKS.topmate}

## Links
- Website: ${S}
- Roopa: ${LINKS.roopa}
- LinkedIn: ${LINKS.linkedinCompany}
- Founder on LinkedIn: ${LINKS.linkedinFounder}
- Instagram: ${LINKS.instagram}

## Key pages
${list(PAGES.map(([t, p, d]) => `[${t}](${S}${p}): ${d}`))}

## Optional
- [Full text for AI tools](${S}/llms-full.txt)
- [Sitemap](${S}/sitemap.xml)
`;

export const llmsFullTxt = () => `${llmsTxt()}
## RL environments and AI training data
${list(RL_OFFER.map((o) => `${o.t}: ${o.d}`))}

${RL_FAQS.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## How engagements run
${FAQS.filter((f) => !f.a.includes(DISCOVERY.price)).map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

${CATEGORIES.map((c) => `## ${c.label}\n${c.blurb}\n\n${c.items.map((i) => `### [${i.title}](${S}${c.base}/${i.slug})\n${i.tagline} ${i.intro}`).join("\n\n")}`).join("\n\n")}
`;

export const textResponse = (body: string) =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
