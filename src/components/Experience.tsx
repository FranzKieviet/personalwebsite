import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container, Box, Typography } from "@mui/material";

const bartBlue = "#0099D8";

// ---------- Content ----------

type Role = { title: string; dates: string };

type Job = {
    company: string;
    location: string;
    // Put the logo file in /public/logos/. Until it exists, the company's initials are shown instead.
    logo: string;
    // Newest role first. Multiple roles show as "stops" on a line (promotions).
    roles: Role[];
    highlights: ReactNode[];
    tech: string[];
};

const jobs: Job[] = [
    {
        company: "Pacific Life",
        location: "Newport Beach, CA",
        logo: "/logos/pacific-life.png",
        roles: [
            { title: "Software Engineer II", dates: "Mar 2026 – Present" },
            { title: "Software Engineer I (Contractor)", dates: "Aug 2024 – Mar 2026" },
        ],
        highlights: [
            <>
                Cut data sync latency by <strong>90%</strong> (10 min to under 60 s) by architecting a
                zero-downtime, pointer-based staging strategy for a .NET API and DocumentDB.
            </>,
            <>
                Built an API middleware layer that automated end-to-end data processing, removing{" "}
                <strong>4+ hours/month</strong> of manual fixes and making the system fully autonomous
                for the first time in years.
            </>,
            <>
                Engineered an extensible data generation pipeline running <strong>5,000+</strong> weekly
                calculations for thousands of financial professionals.
            </>,
            <>
                Found and fixed a critical data privacy vulnerability, and retired a legacy Oracle
                component to fully automate rate releases and cut licensing costs.
            </>,
            <>
                Mentored a new engineer who reached full production autonomy <strong>50% faster</strong>{" "}
                than the team&apos;s historical benchmark.
            </>,
        ],
        tech: ["C#", ".NET", "DocumentDB", "REST APIs", "Data pipelines"],
    },
    {
        company: "Cargoful",
        location: "Remote",
        logo: "/logos/cargoful.png",
        roles: [{ title: "Software Engineer Intern", dates: "Jan 2023 – Jul 2023" }],
        highlights: [
            <>Built full-stack features for a shipping logistics web app with Django and JavaScript.</>,
            <>
                Made complex data easier to explore by integrating AG-Grid and Selectize for richer
                tables and filtering.
            </>,
            <>Integrated and validated REST endpoints between back-end services and the web client.</>,
        ],
        tech: ["Python", "Django", "JavaScript", "AG-Grid", "REST APIs"],
    },
];

// ---------- Styles ----------

const card = {
    backgroundColor: "var(--card)",
    borderRadius: 3,
    p: { xs: 2.5, md: 3 },
    boxShadow: "var(--card-shadow)",
    textAlign: "left",
};

const chip = {
    display: "inline-flex",
    alignItems: "center",
    px: 1.25,
    py: 0.5,
    borderRadius: 999,
    backgroundColor: "var(--chip-bg)",
    border: "1px solid var(--chip-border)",
    fontSize: "0.8rem",
    color: "var(--text-strong)",
};

// ---------- Pieces ----------

function CompanyLogo({ src, name }: { src: string; name: string }) {
    const [failed, setFailed] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);
    // If the image already failed before React hydrated, onError never fired: check on mount.
    useEffect(() => {
        const img = imgRef.current;
        if (img && img.complete && img.naturalWidth === 0) setFailed(true);
    }, []);
    const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

    return (
        <Box
            sx={{
                flexShrink: 0,
                width: 56,
                height: 56,
                borderRadius: 2,
                border: "1px solid #e3eef3",
                bgcolor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
            }}
        >
            {failed ? (
                <Typography sx={{ fontWeight: 800, color: bartBlue, fontSize: "1.1rem" }}>{initials}</Typography>
            ) : (
                <Box
                    component="img"
                    ref={imgRef}
                    src={src}
                    alt={`${name} logo`}
                    onError={() => setFailed(true)}
                    sx={{ width: "80%", height: "80%", objectFit: "contain" }}
                />
            )}
        </Box>
    );
}

// Roles drawn as stops on a transit line: newest at the top, filled dot = current.
function RoleLine({ roles }: { roles: Role[] }) {
    return (
        <Box sx={{ position: "relative", mt: 2, pl: 3 }}>
            {roles.length > 1 && (
                <Box
                    aria-hidden
                    sx={{
                        position: "absolute",
                        left: 7,
                        top: 10,
                        bottom: 10,
                        width: 4,
                        borderRadius: 2,
                        bgcolor: bartBlue,
                    }}
                />
            )}
            {roles.map((role, i) => (
                <Box key={role.title} sx={{ position: "relative", mb: i < roles.length - 1 ? 1.5 : 0 }}>
                    <Box
                        aria-hidden
                        sx={{
                            position: "absolute",
                            left: -24,
                            top: 4,
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            bgcolor: i === 0 ? bartBlue : "var(--card)",
                            border: `4px solid ${bartBlue}`,
                            boxSizing: "border-box",
                        }}
                    />
                    <Typography sx={{ fontWeight: 700, color: "var(--text-strong)", lineHeight: 1.3 }}>{role.title}</Typography>
                    <Typography sx={{ fontSize: "0.8rem", color: "var(--muted)" }}>{role.dates}</Typography>
                </Box>
            ))}
        </Box>
    );
}

// ---------- Component ----------

export default function Experience() {
    return (
        <Box id="experience" sx={{ width: "100%", bgcolor: "var(--section-experience)", py: 4 }}>
            <Container maxWidth="md" sx={{ p: 3 }}>
                <Typography className="sectionTitle" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: '800', mb: 3 }}>
                    <span className="sectionTitleUnderline">Experience:</span>
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    {jobs.map((job) => (
                        <Box key={job.company} sx={{ ...card, position: "relative" }}>
                            {/* The cat loafs on top of the current job's card (any role dated "Present") */}
                            {job.roles.some((r) => /present/i.test(r.dates)) && (
                                <Box
                                    component="img"
                                    src="/cat-poses/cat-loaf.svg"
                                    alt=""
                                    aria-hidden
                                    sx={{
                                        position: "absolute",
                                        right: { xs: 20, md: 36 },
                                        bottom: "calc(100% - 4px)", // tucked slightly into the edge so it sits on it
                                        height: { xs: 40, md: 48 },
                                        width: "auto",
                                        pointerEvents: "none",
                                    }}
                                />
                            )}
                            {/* Header: logo, company, location */}
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                <CompanyLogo src={job.logo} name={job.company} />
                                <Box>
                                    <Typography sx={{ fontWeight: 800, fontSize: "1.3rem", color: "var(--text-heading)", lineHeight: 1.2 }}>
                                        {job.company}
                                    </Typography>
                                    <Typography sx={{ fontSize: "0.85rem", color: "var(--muted)" }}>{job.location}</Typography>
                                </Box>
                            </Box>

                            <RoleLine roles={job.roles} />

                            {/* Highlights */}
                            <Box component="ul" sx={{ mt: 2, mb: 2, pl: 2.5 }}>
                                {job.highlights.map((h, i) => (
                                    <Typography
                                        component="li"
                                        key={i}
                                        sx={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-strong)", mb: 0.75 }}
                                    >
                                        {h}
                                    </Typography>
                                ))}
                            </Box>

                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                                {job.tech.map((t) => (
                                    <Box key={t} sx={chip}>{t}</Box>
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}
