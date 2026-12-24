import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DevLogPage from "@/components/DevLogPage";
import { getDevLogSlugs, getDevLog, getOtherDevLogs } from "@/lib/devlogs";

// Only slugs with a matching content/devlogs/<slug>.md are valid; anything else 404s
export const dynamicParams = false;

export function generateStaticParams() {
    return getDevLogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const log = getDevLog((await params).slug);
    if (!log) return {};
    const title = `${log.title} Dev Log | Franz Kieviet`;
    // Link previews use the dev log's cover image, or the site-wide preview image if it has none
    const images = [log.coverImage ?? "/opengraph-image.png"];
    return {
        title,
        description: log.summary,
        openGraph: { type: "article", url: `/devlog/${log.slug}`, title, description: log.summary, images },
        twitter: { card: "summary_large_image", title, description: log.summary, images },
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const log = getDevLog((await params).slug);
    if (!log) notFound();
    return <DevLogPage log={log} otherLogs={getOtherDevLogs(log.slug)} />;
}
