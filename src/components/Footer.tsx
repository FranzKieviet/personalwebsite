"use client";

import { useState } from "react";
import { Box, Button, Container, IconButton, Typography } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArticleIcon from "@mui/icons-material/Article";
import SectionDivider from "./SectionDivider";
import { CONTACT_EMAIL, LINKEDIN_URL, RESUME_URL, SITE_SOURCE_URL } from "@/lib/links";

const bartBlue = "#0099D8";

const outlineButton = {
    color: "var(--footer-text)",
    borderColor: "rgba(230, 238, 243, 0.45)",
    textTransform: "none",
    fontWeight: "bold",
    "&:hover": { borderColor: bartBlue, color: "#ffffff", backgroundColor: "rgba(0, 153, 216, 0.15)" },
};

// Page footer: the city skyline rises out of the section above, then "Get in touch", then the credit line.
// `from` is the colour of the section directly above the footer.
export default function Footer({ from }: { from: string }) {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard blocked (e.g. insecure context): the mailto button still works
        }
    };

    return (
        <Box component="footer" id="contact">
            <SectionDivider scene="city" from={from} to="var(--footer-bg)" />
            <Box sx={{ bgcolor: "var(--footer-bg)", color: "var(--footer-text)", pt: 2 }}>
                {/* Contact */}
                <Container maxWidth="md" sx={{ px: 3 }}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            alignItems: "center",
                            gap: { xs: 2, sm: 4 },
                            textAlign: { xs: "center", sm: "left" },
                        }}
                    >
                        <Box
                            component="img"
                            src="/cat-poses/cat-wave.svg"
                            alt="My Ragdoll cat waving hello"
                            sx={{ height: { xs: 110, sm: 130 }, width: "auto", flexShrink: 0 }}
                        />
                        <Box>
                            <Typography component="h2" sx={{ fontWeight: 800, fontSize: { xs: "1.6rem", md: "2rem" }, color: "var(--footer-heading)" }}>
                                Get in touch
                            </Typography>
                            <Typography sx={{ mt: 0.5, mb: 2, lineHeight: 1.6 }}>
                                Whether it&apos;s a role, a project, or just to say hi, my inbox is open.
                            </Typography>

                            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, justifyContent: { xs: "center", sm: "flex-start" } }}>
                                <Button
                                    variant="contained"
                                    startIcon={<EmailIcon />}
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    sx={{ bgcolor: bartBlue, textTransform: "none", fontWeight: "bold", "&:hover": { bgcolor: "#007fb4" } }}
                                >
                                    {CONTACT_EMAIL}
                                </Button>
                                <IconButton
                                    onClick={copyEmail}
                                    aria-label={copied ? "Email copied" : "Copy email address"}
                                    title={copied ? "Copied!" : "Copy email address"}
                                    sx={{ color: copied ? "#4DB848" : "var(--footer-text)" }}
                                >
                                    {copied ? <CheckIcon /> : <ContentCopyIcon fontSize="small" />}
                                </IconButton>
                                <Button variant="outlined" startIcon={<LinkedInIcon />} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" sx={outlineButton}>
                                    LinkedIn
                                </Button>
                                <Button variant="outlined" startIcon={<ArticleIcon />} href={RESUME_URL} target="_blank" rel="noopener noreferrer" sx={outlineButton}>
                                    Resume
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Container>

                {/* Credit line */}
                <Box
                    sx={{
                        mt: 4,
                        pt: 2,
                        borderTop: "1px solid rgba(230, 238, 243, 0.15)",
                        textAlign: "center",
                        // Room for the train track pinned to the bottom of the screen
                        pb: "56px",
                    }}
                >
                    <Typography sx={{ fontSize: "0.9rem" }}>
                        Website made by Franz Kieviet &copy;{" "}
                        {/* Server and browser could disagree only right at New Year */}
                        <span suppressHydrationWarning>{new Date().getFullYear()}</span>
                        {" · "}
                        <Box
                            component="a"
                            href={SITE_SOURCE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                color: "inherit",
                                fontWeight: 600,
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                                textDecorationColor: "rgba(230, 238, 243, 0.4)",
                                "&:hover": { color: "#ffffff", textDecorationColor: bartBlue },
                            }}
                        >
                            View source on GitHub
                        </Box>
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}
