import GitHubIcon from '@mui/icons-material/GitHub';
import ArticleIcon from '@mui/icons-material/Article';
import ImageIcon from '@mui/icons-material/Image';
import LaunchIcon from '@mui/icons-material/Launch';

import { Container, Box, Typography, Button } from "@mui/material";
import CatPeek, { catHost, type CatPose } from "./CatPeek";

const bartBlue = "#0099D8";

type Project = {
    name: string;
    summary: string;
    // One or more repos; with several, each button is labelled ("GitHub: UI", "GitHub: API")
    github: { label: string; url: string }[];
    // Optional until the project has them
    liveUrl?: string;
    imageUrl?: string;
    devLogUrl?: string;
    // Shows the walking cat and a "Coming soon" badge instead of an image
    comingSoon?: boolean;
};

const projects: Project[] = [
    {
        name: "Busable",
        summary: "Build an application to find interesting places that are accessible by bus near you!",
        github: [
            { label: "API", url: "https://github.com/FranzKieviet/busable" },
            { label: "UI", url: "https://github.com/FranzKieviet/busable-ui" },
        ],
        liveUrl: "https://franzkieviet.com/busable",
        imageUrl: "/devlogs/busable/cover.png",
        devLogUrl: "/devlog/busable",
    },
    {
        name: "Photo Highlight Project",
        summary: "A new project in the works. Details are coming soon!",
        // Placeholder links: these pages don't exist yet, so they all land on the 404 page.
        // Swap in the real URLs when the project launches (and drop comingSoon).
        github: [{ label: "GitHub", url: "/photo-highlight/github" }],
        liveUrl: "/photo-highlight",
        devLogUrl: "/devlog/photo-highlight",
        comingSoon: true,
    },
];

// External links open in a new tab; links within the site (like the placeholders) open in place
const linkTarget = (url: string) =>
    /^https?:\/\//.test(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};

// Which cat part pops out of each project card on hover (cycled)
const PROJECT_CAT_POSES: CatPose[] = ["head", "paw", "tail"];

// Lifts on hover (with the cat) and fills the grid cell
const projectWrapper = {
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.22s ease",
    "&:hover": {
        transform: "translateY(-8px)",
    },
};

const projectCard = {
    backgroundColor: "var(--card)",
    borderRadius: 2,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    textAlign: "left",
    // smooth hover transitions
    transition: "box-shadow 0.22s ease",
    "&:hover": {
        boxShadow: "0 10px 20px rgba(0,0,0,0.12), 0 6px 6px rgba(0,0,0,0.08)",
    }
};

const projectImage = {
    width: "100%",
    aspectRatio: "16 / 9",
    objectFit: "cover",
    display: "block",
};

const imagePlaceholder = {
    ...projectImage,
    bgcolor: "var(--band)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const linkButton = {
    color: bartBlue,
    fontWeight: "bold",
    textTransform: "none",
};

export default function Projects() {
    return (
        <Box id="projects" sx={{ width: "100%", bgcolor: "var(--section-projects)", pt: 1, pb: 2 }}>
            <Container maxWidth="md" sx={{ borderRadius: 2, p: 3 }}>
                <Typography className="sectionTitle" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: '800' }}>
                    <span className="sectionTitleUnderline">Projects:</span>
                </Typography>

                <Box sx={{
                    py: 3,
                    display: "grid",
                    gap: 3,
                    // 1 column on xs, 2 columns on sm+
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                }}>
                    {projects.map((project, i) => (
                        // Outer wrapper: lifts on hover and hosts the cat (the card itself clips overflow)
                        <Box key={project.name} className={catHost} sx={projectWrapper}>
                        <CatPeek pose={PROJECT_CAT_POSES[i % PROJECT_CAT_POSES.length]} side="right" />
                        <Box sx={projectCard}>
                            {project.comingSoon ? (
                                <Box sx={{ ...imagePlaceholder, position: "relative", alignItems: "flex-end", pb: 3 }}>
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            top: 14,
                                            left: 14,
                                            px: 1.25,
                                            py: 0.4,
                                            borderRadius: 999,
                                            bgcolor: bartBlue,
                                            color: "white",
                                            fontWeight: 700,
                                            fontSize: "0.75rem",
                                            letterSpacing: "0.04em",
                                        }}
                                    >
                                        COMING SOON
                                    </Box>
                                    <Box component="img" src="/cat-poses/cat-walk.svg" alt="My Ragdoll cat, on her way" sx={{ height: "58%", width: "auto" }} />
                                </Box>
                            ) : project.imageUrl ? (
                                <Box component="img" src={project.imageUrl} alt={project.name} sx={projectImage} />
                            ) : (
                                <Box sx={imagePlaceholder}>
                                    <ImageIcon sx={{ fontSize: 48, color: bartBlue, opacity: 0.5 }} />
                                </Box>
                            )}

                            <Box sx={{ p: 2, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                                <Typography sx={{ fontWeight: "bold", fontSize: "1.25rem", color: "var(--text-heading)" }}>
                                    {project.name}
                                </Typography>
                                <Typography sx={{ fontSize: "0.9rem", color: "var(--muted)", py: 1, flexGrow: 1 }}>
                                    {project.summary}
                                </Typography>

                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                                    {project.liveUrl && (
                                        <Button
                                            sx={linkButton}
                                            startIcon={<LaunchIcon />}
                                            component="a"
                                            href={project.liveUrl}
                                            {...linkTarget(project.liveUrl)}
                                        >
                                            Live Site
                                        </Button>
                                    )}
                                    {project.github.map((g) => (
                                        <Button
                                            key={g.url}
                                            sx={linkButton}
                                            startIcon={<GitHubIcon />}
                                            component="a"
                                            href={g.url}
                                            {...linkTarget(g.url)}
                                        >
                                            {/* One repo: "GitHub"; several: "GitHub: UI", "GitHub: API" */}
                                            {project.github.length > 1 ? `GitHub: ${g.label}` : "GitHub"}
                                        </Button>
                                    ))}
                                    {project.devLogUrl ? (
                                        <Button
                                            sx={linkButton}
                                            startIcon={<ArticleIcon />}
                                            component="a"
                                            href={project.devLogUrl}
                                        >
                                            Dev Log
                                        </Button>
                                    ) : (
                                        <Button sx={linkButton} startIcon={<ArticleIcon />} disabled>
                                            Dev Log (coming soon)
                                        </Button>
                                    )}
                                </Box>
                            </Box>
                        </Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}
