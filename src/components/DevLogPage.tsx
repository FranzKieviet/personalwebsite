"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import { Box, Button, ButtonBase, Chip, Collapse, Container, Dialog, IconButton, Typography } from "@mui/material";
import Markdown, { type Components } from "react-markdown";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";
import CatPeek, { catHost } from "@/components/CatPeek";
import type { DevLog, DevLogLink, DevLogSection } from "@/lib/devlogs";

/*
 * Dev log template page. All content comes from content/devlogs/<slug>.md (see src/lib/devlogs.ts
 * and content/devlogs/_template.md). Sections are collapsible so the page reads short:
 * the first section starts open, the rest show a one-line preview.
 */

const bartBlue = "#0099D8";
const BODY_BG = "var(--section-about)";
const STRIPE = ["#FFE600", "#ED1C24", "#0099D8", "#FAA61A", "#4DB848"];

// ---------- Styles ----------

const card = {
    backgroundColor: "var(--card)",
    borderRadius: 3,
    boxShadow: "var(--card-shadow)",
    textAlign: "left",
};

const bodyText = {
    fontSize: { xs: "0.95rem", md: "1.02rem" },
    lineHeight: 1.75,
    color: "var(--body-text)",
    mb: 2,
};

const listStyle = {
    ...bodyText,
    pl: 3,
    "& li": { mb: 1 },
    "& li::marker": { color: bartBlue, fontWeight: "bold" },
};

const eyebrow = {
    fontWeight: "bold",
    fontSize: "0.7rem",
    letterSpacing: "0.08em",
    color: "var(--muted)",
};

const chip = {
    bgcolor: "var(--chip-bg)",
    border: "1px solid var(--chip-border)",
    color: "var(--text-strong)",
    fontWeight: 600,
};

// ---------- Markdown ----------

type LightboxImage = { src: string; alt: string; title?: string };

function makeMarkdownComponents(openImage: (img: LightboxImage) => void): Components {
    return {
        p: ({ node, children }) => {
            // A paragraph of only images (one per line in the .md) becomes a side-by-side gallery
            const elements = node?.children.filter((c) => !(c.type === "text" && !c.value.trim())) ?? [];
            const images = elements.filter((c) => c.type === "element" && c.tagName === "img");
            if (images.length > 1 && images.length === elements.length) {
                return (
                    <Box sx={{ display: "grid", gap: 2, mb: 2, alignItems: "start", gridTemplateColumns: { xs: "1fr", sm: `repeat(${Math.min(images.length, 3)}, 1fr)` } }}>
                        {children}
                    </Box>
                );
            }
            return <Typography component="div" sx={bodyText}>{children}</Typography>;
        },
        // Images open full-size in a viewer when clicked
        img: ({ src, alt, title }) => {
            const url = typeof src === "string" ? src : "";
            return (
                <Box component="figure" sx={{ my: 2 }}>
                    <ButtonBase
                        onClick={() => openImage({ src: url, alt: alt ?? "", title })}
                        aria-label={`Open image${alt ? `: ${alt}` : ""}`}
                        sx={{
                            display: "block",
                            width: "100%",
                            borderRadius: 2,
                            overflow: "hidden",
                            cursor: "zoom-in",
                            border: "1px solid var(--chip-border)",
                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                            "&:hover": { transform: "translateY(-2px)", boxShadow: "0 6px 16px rgba(0,0,0,0.15)" },
                        }}
                    >
                        <Box component="img" src={url} alt={alt ?? ""} loading="lazy" sx={{ width: "100%", display: "block" }} />
                    </ButtonBase>
                    {title && (
                        <Typography component="figcaption" sx={{ fontSize: "0.8rem", color: "var(--muted)", textAlign: "center", mt: 1 }}>
                            {title}
                        </Typography>
                    )}
                </Box>
            );
        },
        h3: ({ children }) => (
            <Typography component="h4" sx={{ fontWeight: "bold", fontSize: "1.05rem", color: "var(--title)", mt: 2, mb: 1 }}>
                {children}
            </Typography>
        ),
        ol: ({ children }) => <Box component="ol" sx={listStyle}>{children}</Box>,
        ul: ({ children }) => <Box component="ul" sx={listStyle}>{children}</Box>,
        a: ({ href, children }) => (
            <Box component="a" href={href} target="_blank" rel="noopener noreferrer" sx={{ color: bartBlue, fontWeight: "bold" }}>
                {children}
            </Box>
        ),
    };
}

// ---------- Pieces ----------

function Stripe() {
    return (
        <Box aria-hidden sx={{ display: "flex", width: 120, height: 5, borderRadius: 3, overflow: "hidden", my: 1.5 }}>
            {STRIPE.map((c) => <Box key={c} sx={{ flex: 1, backgroundColor: c }} />)}
        </Box>
    );
}

/** "On this page": sections drawn as stops on a transit line; the current one lights up. */
function RouteNav({ sections, updates, active, onJump }: {
    sections: DevLogSection[];
    updates: DevLogSection[];
    active: string | null;
    onJump: (id: string) => void;
}) {
    const stop = (s: DevLogSection, label: string) => {
        const isActive = active === s.id;
        return (
            <Box component="li" key={s.id} sx={{ position: "relative", listStyle: "none" }}>
                <ButtonBase
                    onClick={() => onJump(s.id)}
                    aria-current={isActive ? "location" : undefined}
                    sx={{
                        width: "100%",
                        justifyContent: "flex-start",
                        textAlign: "left",
                        gap: 1.25,
                        py: 0.6,
                        pl: 0.25,
                        borderRadius: 1,
                        color: isActive ? "var(--text-heading)" : "var(--muted)",
                        fontWeight: isActive ? 700 : 500,
                        fontSize: "0.86rem",
                        lineHeight: 1.35,
                        "&:hover": { color: bartBlue },
                    }}
                >
                    <Box
                        aria-hidden
                        sx={{
                            flexShrink: 0,
                            width: 14,
                            height: 14,
                            borderRadius: "50%",
                            border: `3px solid ${bartBlue}`,
                            bgcolor: isActive ? bartBlue : "var(--card)",
                            zIndex: 1,
                            transition: "background-color 0.2s ease",
                        }}
                    />
                    <span>{label}</span>
                </ButtonBase>
            </Box>
        );
    };

    return (
        <Box component="nav" aria-label="On this page">
            <Typography sx={{ ...eyebrow, mb: 1 }}>ON THIS PAGE</Typography>
            <Box sx={{ position: "relative" }}>
                {/* the line the stops sit on */}
                <Box aria-hidden sx={{ position: "absolute", left: 7.5, top: 12, bottom: 12, width: 3, borderRadius: 2, bgcolor: bartBlue, opacity: 0.35 }} />
                <Box component="ul" sx={{ m: 0, p: 0 }}>
                    {sections.map((s) => stop(s, s.heading))}
                </Box>
            </Box>
            {updates.length > 0 && (
                <>
                    <Typography sx={{ ...eyebrow, mt: 2, mb: 1 }}>UPDATES</Typography>
                    <Box sx={{ position: "relative" }}>
                        <Box aria-hidden sx={{ position: "absolute", left: 7.5, top: 12, bottom: 12, width: 3, borderRadius: 2, bgcolor: bartBlue, opacity: 0.35 }} />
                        <Box component="ul" sx={{ m: 0, p: 0 }}>
                            {updates.map((u) => stop(u, `${u.date} · ${u.heading}`))}
                        </Box>
                    </Box>
                </>
            )}
        </Box>
    );
}

/** One collapsible section card; its "###" sub-topics show inline when open. */
function SectionCard({ section, label, open, onToggle, md }: {
    section: DevLogSection;
    label: ReactNode;
    open: boolean;
    onToggle: () => void;
    md: Components;
}) {
    const panelId = `${section.id}-panel`;
    return (
        <Box id={section.id} data-section-id={section.id} sx={{ ...card, scrollMarginTop: "88px", overflow: "hidden" }}>
            <ButtonBase
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={panelId}
                sx={{
                    width: "100%",
                    justifyContent: "flex-start",
                    alignItems: "flex-start",
                    textAlign: "left",
                    gap: 2,
                    p: { xs: 2, md: 2.5 },
                    "&:hover .devlogChevron": { color: bartBlue },
                }}
            >
                {label}
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography component="h2" sx={{ fontWeight: 800, fontSize: { xs: "1.15rem", md: "1.3rem" }, color: "var(--text-heading)", lineHeight: 1.3 }}>
                        {section.heading}
                    </Typography>
                    {/* One-line preview while collapsed */}
                    <Collapse in={!open} timeout={200}>
                        {section.teaser && (
                            <Typography sx={{ mt: 0.5, fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.5 }}>
                                {section.teaser}
                            </Typography>
                        )}
                    </Collapse>
                </Box>
                {/* Open/close arrow in a soft circle so it reads as the control */}
                <Box
                    className="devlogChevron"
                    sx={{
                        flexShrink: 0,
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        bgcolor: "var(--chip-bg)",
                        color: "var(--muted)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "color 0.2s ease",
                    }}
                >
                    <ExpandMoreIcon sx={{ fontSize: 32, transition: "transform 0.25s ease", transform: open ? "rotate(180deg)" : "none" }} />
                </Box>
            </ButtonBase>

            <Collapse in={open} timeout={250}>
                <Box id={panelId} sx={{ px: { xs: 2, md: 3 }, pb: { xs: 2, md: 3 }, pt: 0.5 }}>
                    {section.intro && <Markdown components={md}>{section.intro}</Markdown>}

                    {/* "###" sub-topics show inline under small headings: one click opens the whole section */}
                    {section.subsections.map((sub) => (
                        <Box key={sub.id} id={sub.id} sx={{ scrollMarginTop: "88px" }}>
                            <Typography
                                component="h3"
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "1.02rem",
                                    color: "var(--title)",
                                    mb: 0.75,
                                    pl: 1.25,
                                    borderLeft: `3px solid ${bartBlue}`,
                                }}
                            >
                                {sub.heading}
                            </Typography>
                            <Markdown components={md}>{sub.body}</Markdown>
                        </Box>
                    ))}
                </Box>
            </Collapse>
        </Box>
    );
}

// Numbered "stop" badge for main sections
function StopNumber({ n }: { n: number }) {
    return (
        <Box
            aria-hidden
            sx={{
                flexShrink: 0,
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: `3px solid ${bartBlue}`,
                color: bartBlue,
                fontWeight: 800,
                fontSize: "0.85rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "var(--card)",
            }}
        >
            {String(n).padStart(2, "0")}
        </Box>
    );
}

function DateBadge({ date }: { date?: string }) {
    return (
        <Box sx={{ flexShrink: 0, px: 1.25, py: 0.5, borderRadius: 999, bgcolor: bartBlue, color: "white", fontWeight: 700, fontSize: "0.78rem", mt: 0.25 }}>
            {date}
        </Box>
    );
}

// ---------- Page ----------

export default function DevLogPage({ log, otherLogs = [] }: { log: DevLog; otherLogs?: DevLogLink[] }) {
    const mainSections = useMemo(() => log.sections.filter((s) => s.kind === "section"), [log.sections]);
    const updates = useMemo(() => log.sections.filter((s) => s.kind === "update"), [log.sections]);
    const sectionIds = useMemo(() => log.sections.map((s) => s.id), [log.sections]);
    // Every linkable id (sections and their sub-topics), for #deep-links
    const allIds = useMemo(
        () => log.sections.flatMap((s) => [s.id, ...s.subsections.map((sub) => sub.id)]),
        [log.sections],
    );
    // Which section/sub-topic panels are open. The first section starts open.
    const [open, setOpen] = useState<Set<string>>(() => new Set(mainSections[0] ? [mainSections[0].id] : []));
    const [active, setActive] = useState<string | null>(mainSections[0]?.id ?? null);
    const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

    const md = useMemo(() => makeMarkdownComponents(setLightbox), []);

    const toggle = useCallback((id: string) => {
        setOpen((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }, []);

    // Open a section (and its parent, for a sub-topic), then scroll to it
    const jumpTo = useCallback((id: string) => {
        const parent = log.sections.find((s) => s.subsections.some((sub) => sub.id === id));
        setOpen((prev) => new Set([...prev, id, ...(parent ? [parent.id] : [])]));
        setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", `#${id}`);
        }, 60);
    }, [log.sections]);

    // Deep links: /devlog/busable#early-design opens and scrolls to that section (on load and on hash change)
    useEffect(() => {
        const openFromHash = () => {
            const id = decodeURIComponent(window.location.hash.slice(1));
            if (id && allIds.includes(id)) jumpTo(id);
        };
        const t = setTimeout(openFromHash, 0);
        window.addEventListener("hashchange", openFromHash);
        return () => {
            clearTimeout(t);
            window.removeEventListener("hashchange", openFromHash);
        };
    }, [allIds, jumpTo]);

    // Light up the section currently being read in "On this page"
    useEffect(() => {
        const els = [...document.querySelectorAll<HTMLElement>("[data-section-id]")];
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive((visible[0].target as HTMLElement).dataset.sectionId ?? null);
            },
            { rootMargin: "-90px 0px -55% 0px" },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [log.sections]);

    const allOpen = sectionIds.every((id) => open.has(id));
    const routeNav = <RouteNav sections={mainSections} updates={updates} active={active} onJump={jumpTo} />;
    const facts = [
        log.status && { label: "STATUS", value: log.status },
        log.role && { label: "ROLE", value: log.role },
        log.timeline && { label: "TIMELINE", value: log.timeline },
        log.published && { label: "PUBLISHED", value: log.published },
    ].filter(Boolean) as { label: string; value: string }[];

    return (
        <Box sx={{ minHeight: "100vh", background: "var(--page-bg)", color: "var(--text)" }}>
            <Navbar />

            {/* ---------- Header ---------- */}
            <Container maxWidth="md" sx={{ pt: 12, pb: 2 }}>
                <Button
                    sx={{ color: bartBlue, fontWeight: "bold", textTransform: "none", mb: 2 }}
                    startIcon={<ArrowBackIcon />}
                    component="a"
                    href="/#projects"
                >
                    Back to projects
                </Button>

                {/* Outer box hosts the cat (the card itself clips its rounded corners) */}
                <Box className={catHost}>
                    <CatPeek pose="head" side="right" />
                    <Box sx={{ ...card, overflow: "hidden" }}>
                        {log.coverImage && (
                            <ButtonBase
                                onClick={() => setLightbox({ src: log.coverImage!, alt: log.title })}
                                aria-label={`Open cover image: ${log.title}`}
                                sx={{ display: "block", width: "100%", cursor: "zoom-in" }}
                            >
                                <Box component="img" src={log.coverImage} alt={log.title} sx={{ display: "block", width: "100%", aspectRatio: "16 / 6", objectFit: "cover" }} />
                            </ButtonBase>
                        )}
                        <Box sx={{ p: { xs: 2.5, md: 4 } }}>
                            <Typography sx={eyebrow}>DEV LOG</Typography>
                            <Typography component="h1" sx={{ fontWeight: 800, fontSize: { xs: "2.2rem", md: "3rem" }, lineHeight: 1.1, color: "var(--text-heading)", mt: 0.5 }}>
                                {log.title}
                            </Typography>
                            <Stripe />
                            <Typography sx={{ ...bodyText, color: "var(--muted)", fontSize: { xs: "1rem", md: "1.1rem" } }}>{log.summary}</Typography>

                            {/* Quick facts (only the ones set in the frontmatter) */}
                            {facts.length > 0 && (
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: { xs: 2, md: 4 }, mb: 2.5 }}>
                                    {facts.map((f) => (
                                        <Box key={f.label}>
                                            <Typography sx={eyebrow}>{f.label}</Typography>
                                            <Typography sx={{ fontWeight: 600, color: "var(--text-strong)", fontSize: "0.95rem" }}>{f.value}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            )}

                            {/* Highlights (optional): short results as stat cards */}
                            {log.highlights && log.highlights.length > 0 && (
                                <Box sx={{ display: "grid", gap: 1.5, mb: 2.5, gridTemplateColumns: { xs: "1fr", sm: `repeat(${Math.min(log.highlights.length, 3)}, 1fr)` } }}>
                                    {log.highlights.map((h) => (
                                        <Box key={h} sx={{ p: 1.5, borderRadius: 2, bgcolor: "var(--chip-bg)", border: "1px solid var(--chip-border)", borderLeft: `4px solid ${bartBlue}` }}>
                                            <Typography sx={{ fontWeight: 600, color: "var(--text-strong)", fontSize: "0.92rem" }}>{h}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            )}

                            {log.techStack && (
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
                                    {log.techStack.map((tech) => <Chip key={tech} label={tech} size="small" sx={chip} />)}
                                </Box>
                            )}

                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                                {log.liveUrl && (
                                    <Button variant="contained" startIcon={<LaunchIcon />} href={log.liveUrl} target="_blank" rel="noopener noreferrer"
                                        sx={{ bgcolor: bartBlue, textTransform: "none", fontWeight: "bold", "&:hover": { bgcolor: "#007fb4" } }}>
                                        Live site
                                    </Button>
                                )}
                                {log.githubLinks.map((g) => (
                                    <Button key={g.url} variant="outlined" startIcon={<GitHubIcon />} href={g.url} target="_blank" rel="noopener noreferrer"
                                        sx={{ color: bartBlue, borderColor: bartBlue, textTransform: "none", fontWeight: "bold" }}>
                                        {/* One repo: "GitHub"; several: "GitHub: UI", "GitHub: API" */}
                                        {log.githubLinks.length > 1 ? `GitHub: ${g.label}` : "GitHub"}
                                    </Button>
                                ))}
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>

            <SectionDivider scene="hills" from="transparent" to={BODY_BG} />

            {/* ---------- Body ---------- */}
            <Box sx={{ bgcolor: BODY_BG, pb: 4 }}>
                <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
                    <Box sx={{ display: "grid", gap: { xs: 3, md: 5 }, gridTemplateColumns: { xs: "1fr", md: "230px minmax(0, 1fr)" }, alignItems: "start" }}>
                        {/* On this page: sticky sidebar on desktop, a compact card on phones */}
                        <Box sx={{ position: { md: "sticky" }, top: { md: 96 }, ...card, p: 2, bgcolor: { xs: "var(--card)", md: "transparent" }, boxShadow: { xs: "var(--card-shadow)", md: "none" } }}>
                            {routeNav}
                        </Box>

                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
                                <Typography sx={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                                    {mainSections.length} sections
                                </Typography>
                                <Button
                                    size="small"
                                    startIcon={allOpen ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
                                    onClick={() => setOpen(allOpen ? new Set() : new Set(sectionIds))}
                                    sx={{ color: bartBlue, textTransform: "none", fontWeight: "bold" }}
                                >
                                    {allOpen ? "Collapse all" : "Expand all"}
                                </Button>
                            </Box>

                            {mainSections.map((s, i) => (
                                <SectionCard
                                    key={s.id}
                                    section={s}
                                    label={<StopNumber n={i + 1} />}
                                    open={open.has(s.id)}
                                    onToggle={() => toggle(s.id)}
                                    md={md}
                                />
                            ))}

                            {updates.length > 0 && (
                                <>
                                    <Typography className="subSectionTitle" sx={{ mt: 2, mb: 0, fontSize: { xs: "1rem", md: "1.15rem" }, fontWeight: 600 }}>
                                        UPDATES
                                    </Typography>
                                    {updates.map((u) => (
                                        <SectionCard
                                            key={u.id}
                                            section={u}
                                            label={<DateBadge date={u.date} />}
                                            open={open.has(u.id)}
                                            onToggle={() => toggle(u.id)}
                                            md={md}
                                        />
                                    ))}
                                </>
                            )}

                            {/* End of log */}
                            <Box sx={{ ...card, mt: 2, p: { xs: 2.5, md: 3 }, display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: "center", gap: { xs: 1.5, sm: 3 }, textAlign: { xs: "center", sm: "left" } }}>
                                <Box component="img" src="/cat-poses/cat-stretch.svg" alt="" aria-hidden sx={{ height: 72, width: "auto", flexShrink: 0 }} />
                                <Box sx={{ flexGrow: 1 }}>
                                    <Typography sx={{ fontWeight: 800, fontSize: "1.2rem", color: "var(--text-heading)" }}>Thanks for reading!</Typography>
                                    <Typography sx={{ color: "var(--muted)", fontSize: "0.92rem", mt: 0.5 }}>
                                        Questions about {log.title}? I&apos;m happy to talk through it.
                                    </Typography>
                                </Box>
                                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center" }}>
                                    <Button href="#contact" variant="contained" sx={{ bgcolor: bartBlue, textTransform: "none", fontWeight: "bold", "&:hover": { bgcolor: "#007fb4" } }}>
                                        Get in touch
                                    </Button>
                                    <Button href="/#projects" sx={{ color: bartBlue, textTransform: "none", fontWeight: "bold" }}>
                                        More projects
                                    </Button>
                                </Box>
                            </Box>

                            {/* Other dev logs (appears once there's more than one) */}
                            {otherLogs.length > 0 && (
                                <Box sx={{ mt: 1 }}>
                                    <Typography sx={{ ...eyebrow, mb: 1 }}>MORE DEV LOGS</Typography>
                                    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
                                        {otherLogs.map((o) => (
                                            <ButtonBase key={o.slug} component="a" href={`/devlog/${o.slug}`}
                                                sx={{ ...card, p: 2, display: "block", textAlign: "left", transition: "transform 0.2s ease", "&:hover": { transform: "translateY(-4px)" } }}>
                                                <Typography sx={{ fontWeight: 800, color: "var(--text-heading)" }}>{o.title}</Typography>
                                                <Typography sx={{ color: "var(--muted)", fontSize: "0.88rem", mt: 0.5 }}>{o.summary}</Typography>
                                            </ButtonBase>
                                        ))}
                                    </Box>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Footer from={BODY_BG} />

            {/* Full-size image viewer */}
            <Dialog
                open={!!lightbox}
                onClose={() => setLightbox(null)}
                maxWidth="lg"
                aria-label={lightbox?.alt || "Image"}
                slotProps={{ paper: { sx: { bgcolor: "var(--card)", borderRadius: 3, m: 2 } } }}
            >
                {lightbox && (
                    <Box sx={{ position: "relative", p: 1.5 }}>
                        <IconButton
                            onClick={() => setLightbox(null)}
                            aria-label="Close image"
                            sx={{ position: "absolute", top: 12, right: 12, bgcolor: "rgba(0,0,0,0.55)", color: "white", "&:hover": { bgcolor: "rgba(0,0,0,0.75)" } }}
                        >
                            <CloseIcon />
                        </IconButton>
                        <Box component="img" src={lightbox.src} alt={lightbox.alt} sx={{ display: "block", maxWidth: "100%", maxHeight: "80vh", borderRadius: 2, mx: "auto" }} />
                        {(lightbox.title || lightbox.alt) && (
                            <Typography sx={{ textAlign: "center", color: "var(--muted)", fontSize: "0.9rem", mt: 1 }}>
                                {lightbox.title || lightbox.alt}
                            </Typography>
                        )}
                    </Box>
                )}
            </Dialog>
        </Box>
    );
}
