import type { ReactNode } from "react";
import LocationPinIcon from '@mui/icons-material/LocationPin';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import CloudIcon from '@mui/icons-material/Cloud';
import {
    siPython, siSharp, siOpenjdk, siTypescript,
    siReact, siNextdotjs, siDotnet, siDjango, siNodedotjs, siOpencv,
    siTerraform, siDocker, siKubernetes, siMongodb, siGit,
} from 'simple-icons/icons';

import { Container, Box, Typography } from "@mui/material";
import AboutScene from "./AboutScene";
import CatPeek, { catHost, type CatPose } from "./CatPeek";

// Which cat part pops out of each skills box on hover (cycled), so they don't all match
const SKILL_CATS: { pose: CatPose; side: "left" | "center" | "right" }[] = [
    { pose: "paw", side: "right" },
    { pose: "head", side: "center" },
    { pose: "tail", side: "left" },
];

const bartBlue = "#0099D8";
const location = "Orange County, CA";
const jobTitle = "Full Stack Software Engineer II";
const company = "Pacific Life";

// ---------- Content ----------

// Bio paragraphs. Edit freely; each string is one paragraph.
const bio: ReactNode[] = [
    <>
        I&apos;m a full-stack software engineer at <strong>{company}</strong>, where I work across
        the stack, from user-facing interfaces to back-end services and the cloud infrastructure
        they run on.
    </>,
    <>
        I studied Electrical Engineering &amp; Computer Science at <strong>UC Berkeley</strong>.
        Outside of work I like to build things end to end. Most recently that&apos;s{" "}
        <strong>Busable</strong>, an app that shows you the nearest bus stops, what they serve, and
        where they can take you. I designed its architecture, data pipeline, and hosting myself,
        with a focus on keeping it fast and cheap to run.
    </>,
    <>
        I&apos;m especially interested in computer vision. I&apos;m also a big public transit fan.
    </>,
];

type Fact = { label: string; value: string; icon: ReactNode };

const facts: Fact[] = [
    { label: "ROLE", value: `${jobTitle}, ${company}`, icon: <WorkIcon /> },
    { label: "EDUCATION", value: "B.S. EECS, UC Berkeley", icon: <SchoolIcon /> },
    { label: "BASED IN", value: location, icon: <LocationPinIcon /> },
    { label: "INTERESTS", value: "Computer vision, full-stack systems", icon: <RocketLaunchIcon /> },
];

// A skill's icon is either a simple-icons SVG string or a React element (for logos simple-icons lacks).
type Skill = { name: string; svg?: string; icon?: ReactNode };
type SkillGroup = { title: string; skills: Skill[] };

const skillGroups: SkillGroup[] = [
    {
        title: "Languages",
        skills: [
            { name: "Python", svg: siPython.svg },
            { name: "C#", svg: siSharp.svg },
            { name: "Java", svg: siOpenjdk.svg },
            { name: "TypeScript", svg: siTypescript.svg },
        ],
    },
    {
        title: "Frameworks & Libraries",
        skills: [
            { name: ".NET", svg: siDotnet.svg },
            { name: "React", svg: siReact.svg },
            { name: "Next.js", svg: siNextdotjs.svg },
            { name: "Django", svg: siDjango.svg },
            { name: "Node.js", svg: siNodedotjs.svg },
            { name: "OpenCV", svg: siOpencv.svg },
        ],
    },
    {
        title: "Cloud, DevOps & Data",
        skills: [
            { name: "AWS", icon: <CloudIcon sx={{ fontSize: 18 }} /> },
            { name: "Terraform", svg: siTerraform.svg },
            { name: "Docker", svg: siDocker.svg },
            { name: "Kubernetes", svg: siKubernetes.svg },
            { name: "MongoDB", svg: siMongodb.svg },
            { name: "Git", svg: siGit.svg },
        ],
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

const factLabel = {
    fontWeight: "bold",
    fontSize: "0.65rem",
    letterSpacing: "0.08em",
    color: "var(--muted)",
};

const skillChip = {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    px: 1.25,
    py: 0.5,
    borderRadius: 999,
    backgroundColor: "var(--chip-bg)",
    border: "1px solid var(--chip-border)",
    fontSize: "0.85rem",
    color: "var(--text-strong)",
    "& .skillIcon": {
        display: "inline-flex",
        color: bartBlue,
    },
    "& .skillIcon svg": {
        width: 16,
        height: 16,
        fill: bartBlue,
    },
};

// ---------- Component ----------

export default function About() {
    return (
        <Box id="about" sx={{ width: "100%", bgcolor: "var(--section-about)", py: 4 }}>
            <Container maxWidth="md" sx={{ p: 3 }}>
                <Typography className="sectionTitle" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: '800', mb: 3 }}>
                    <span className="sectionTitleUnderline">About Me:</span>
                </Typography>

                {/* Bio (full width) */}
                <Box sx={card}>
                    {bio.map((paragraph, i) => (
                        <Typography
                            key={i}
                            sx={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--text-strong)", mb: i < bio.length - 1 ? 2 : 0 }}
                        >
                            {paragraph}
                        </Typography>
                    ))}
                </Box>

                {/* Quick facts + Bay Area scene side by side (stacked on small screens) */}
                <Box
                    sx={{
                        mt: 3,
                        display: "grid",
                        gap: 3,
                        gridTemplateColumns: { xs: "1fr", md: "2fr 3fr" },
                        alignItems: "stretch",
                    }}
                >
                    <Box sx={{ ...card, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 2 }}>
                        {facts.map((fact) => (
                            <Box key={fact.label} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                <Box
                                    sx={{
                                        flexShrink: 0,
                                        width: 40,
                                        height: 40,
                                        borderRadius: "50%",
                                        bgcolor: "var(--chip-bg)",
                                        color: bartBlue,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    {fact.icon}
                                </Box>
                                <Box>
                                    <Typography sx={factLabel}>{fact.label}</Typography>
                                    <Typography sx={{ fontSize: "0.9rem", color: "var(--text-heading)" }}>{fact.value}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>

                    {/* Day 7 AM – 6 PM visitor local time, night otherwise. Fills the row's height. */}
                    <AboutScene fill />
                </Box>

                {/* Skills */}
                <Typography className="subSectionTitle" sx={{ pt: 4, pb: 2, fontSize: { xs: '1rem', md: '1.25rem' }, fontWeight: '500' }}>
                    SKILLS
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gap: 3,
                        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
                    }}
                >
                    {skillGroups.map((group, i) => (
                        <Box key={group.title} className={catHost} sx={card}>
                            <CatPeek {...SKILL_CATS[i % SKILL_CATS.length]} />
                            <Typography sx={{ ...factLabel, mb: 1.5 }}>{group.title.toUpperCase()}</Typography>
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                                {group.skills.map((skill) => (
                                    <Box key={skill.name} sx={skillChip}>
                                        {skill.svg ? (
                                            <Box
                                                component="span"
                                                className="skillIcon"
                                                aria-hidden
                                                dangerouslySetInnerHTML={{ __html: skill.svg }}
                                            />
                                        ) : (
                                            <Box component="span" className="skillIcon" aria-hidden>
                                                {skill.icon}
                                            </Box>
                                        )}
                                        {skill.name}
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}
