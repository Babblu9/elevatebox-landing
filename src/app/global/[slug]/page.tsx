import type { Metadata } from "next";
import { fitDesc, seoTitle } from "@/lib/seo";
import { notFound } from "next/navigation";
import { OG_IMG } from "@/lib/content";
import { GLOBAL_PAGES, globalPage } from "@/lib/global";
import { HyderabadLanding } from "@/components/hyderabad-landing";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GLOBAL_PAGES.map((p) => ({ slug: p.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = globalPage((await params).slug);
  if (!page) return {};
  return {
    title: { absolute: seoTitle(page.title) },
    description: fitDesc(page.description),
    alternates: { canonical: page.path },
    openGraph: { images: [OG_IMG], title: seoTitle(page.title), description: fitDesc(page.description), url: page.path, siteName: "ElevateBox", type: "website" },
    twitter: { card: "summary_large_image", title: seoTitle(page.title), description: fitDesc(page.description), images: [OG_IMG] },
  };
}

export default async function Page({ params }: Props) {
  const page = globalPage((await params).slug);
  if (!page) notFound();
  return <HyderabadLanding page={page} />;
}
