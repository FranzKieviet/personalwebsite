import fs from "fs";
import path from "path";
import matter from "gray-matter";

/*
 * Dev logs live as markdown in content/devlogs/<slug>.md and are served at /devlog/<slug>.
 * Copy content/devlogs/_template.md to start a new one (files starting with "_" are never published).
 *
 * - Frontmatter holds the header info (see DevLog below; everything except title/summary is optional).
 * - Each "## Heading" becomes a collapsible section card; "### Subheading" inside it shows inline
 *   as a small heading when the card is open.
 * - A "## Dev Log, 12/7/2026: Title" or "## Update, 2026-12-07: Title" heading becomes a dated entry
 *   in the Updates timeline instead of a main section.
 */
const DEVLOG_DIR = path.join(process.cwd(), "content", "devlogs");

export type DevLogSubsection = {
    id: string;
    heading: string;
    body: string;
};

export type DevLogSection = {
    id: string;
    kind: "section" | "update";
    heading: string;
    date?: string; // updates only, as written in the heading
    intro: string; // markdown before the first "###"
    subsections: DevLogSubsection[];
    teaser: string; // plain-text preview shown while collapsed
};

export type DevLog = {
    slug: string;
    title: string;
    summary: string;
    coverImage?: string;
    githubLinks: GitHubLink[]; // from "github:" (list of label/url) or a single "githubUrl:"
    liveUrl?: string;
    techStack?: string[];
    status?: string; // e.g. "Live", "In progress"
    role?: string; // e.g. "Solo project"
    timeline?: string; // e.g. "Sep – Dec 2026"
    published?: string; // formatted date, e.g. "Dec 7, 2026"
    highlights?: string[]; // short results shown as stat cards, e.g. "Sync in under 60 s"
    sections: DevLogSection[];
};

export type DevLogLink = { slug: string; title: string; summary: string };

export type GitHubLink = { label: string; url: string };

// Accepts either `githubUrl: https://...` or a list:
//   github:
//     - { label: UI, url: https://github.com/... }
//     - { label: API, url: https://github.com/... }
function parseGitHubLinks(data: Record<string, unknown>): GitHubLink[] {
    if (Array.isArray(data.github)) {
        return data.github
            .filter((g): g is { label?: unknown; url: string } => !!g && typeof g === "object" && typeof (g as { url?: unknown }).url === "string")
            .map((g) => ({ label: typeof g.label === "string" && g.label.trim() ? g.label.trim() : "GitHub", url: g.url }));
    }
    return typeof data.githubUrl === "string" ? [{ label: "GitHub", url: data.githubUrl }] : [];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// YAML turns 2026-12-07 into a Date; format it here so the page gets a plain, stable string.
function formatDate(value: unknown): string | undefined {
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return `${MONTHS[value.getUTCMonth()]} ${value.getUTCDate()}, ${value.getUTCFullYear()}`;
    }
    return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}

// First real paragraph as plain text, trimmed to about one line
function makeTeaser(markdown: string): string {
    const para = markdown
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .find((p) => p && !p.startsWith("!") && !p.startsWith("#"));
    if (!para) return "";
    const plain = para
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/(\*\*|__|\*|_|`)/g, "")
        .replace(/^\s*(?:\d+\.|[-*])\s+/gm, "")
        .replace(/\s+/g, " ")
        .trim();
    if (plain.length <= 170) return plain;
    return plain.slice(0, plain.lastIndexOf(" ", 170)).replace(/[,.;:]$/, "") + "…";
}

const UPDATE_HEADING = /^(?:dev\s*log|update)\s*[,:]?\s*([0-9][0-9/.-]*)\s*[:\-–—]\s*(.+)$/i;

export function getDevLogSlugs(): string[] {
    return fs
        .readdirSync(DEVLOG_DIR)
        .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
        .map((file) => file.replace(/\.md$/, ""));
}

export function getDevLog(slug: string): DevLog | undefined {
    if (slug.startsWith("_")) return undefined;
    const file = path.join(DEVLOG_DIR, `${slug}.md`);
    if (!fs.existsSync(file)) return undefined;

    const { data, content } = matter(fs.readFileSync(file, "utf-8"));
    const usedIds = new Set<string>();
    const uniqueId = (text: string) => {
        let id = slugify(text);
        for (let n = 2; usedIds.has(id); n++) id = `${slugify(text)}-${n}`;
        usedIds.add(id);
        return id;
    };

    // Split on "## " headings; anything before the first heading is ignored
    const sections: DevLogSection[] = content
        .split(/^## /m)
        .slice(1)
        .map((chunk) => {
            const [rawHeading, ...rest] = chunk.split("\n");
            const body = rest.join("\n").trim();
            const update = rawHeading.trim().match(UPDATE_HEADING);
            const heading = update ? update[2].trim() : rawHeading.trim();
            const id = uniqueId(update ? `update-${update[1]}-${heading}` : heading);

            const [intro, ...subChunks] = body.split(/^### /m);
            const subsections = subChunks.map((sub) => {
                const [subHeading, ...subRest] = sub.split("\n");
                return { id: uniqueId(`${id}-${subHeading.trim()}`), heading: subHeading.trim(), body: subRest.join("\n").trim() };
            });

            return {
                id,
                kind: update ? "update" : "section",
                heading,
                date: update?.[1],
                intro: intro.trim(),
                subsections,
                teaser: makeTeaser(intro) || makeTeaser(subsections[0]?.body ?? ""),
            };
        });

    return {
        slug,
        title: data.title ?? slug,
        summary: data.summary ?? "",
        coverImage: data.coverImage,
        githubLinks: parseGitHubLinks(data),
        liveUrl: data.liveUrl,
        techStack: data.techStack,
        status: data.status,
        role: data.role,
        timeline: data.timeline,
        published: formatDate(data.published),
        highlights: Array.isArray(data.highlights) ? data.highlights.map(String) : undefined,
        sections,
    };
}

/** Every published dev log except `exceptSlug`, for "More dev logs" links. */
export function getOtherDevLogs(exceptSlug: string): DevLogLink[] {
    return getDevLogSlugs()
        .filter((slug) => slug !== exceptSlug)
        .map((slug) => getDevLog(slug))
        .filter((log): log is DevLog => !!log)
        .map(({ slug, title, summary }) => ({ slug, title, summary }));
}
