import type { Metadata } from "next";
import { Box, Button, Container, Typography } from "@mui/material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Shown for any URL that doesn't exist (and for the "coming soon" project's placeholder links)
export const metadata: Metadata = {
    title: "Page not found | Franz Kieviet",
};

export default function NotFound() {
    return (
        <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--page-bg)", color: "var(--text)" }}>
            <Navbar />

            <Container maxWidth="sm" sx={{ flexGrow: 1, pt: { xs: 14, md: 18 }, pb: 6, textAlign: "center" }}>
                <Box
                    component="img"
                    src="/cat-poses/cat-back.svg"
                    alt="My Ragdoll cat, turning her back"
                    sx={{ height: { xs: 120, md: 150 }, width: "auto", mb: 2 }}
                />
                <Typography sx={{ fontWeight: "bold", fontSize: "0.8rem", letterSpacing: "0.12em", color: "var(--muted)" }}>
                    404
                </Typography>
                <Typography component="h1" sx={{ fontWeight: 800, fontSize: { xs: "2rem", md: "2.6rem" }, color: "var(--text-heading)", lineHeight: 1.15, mt: 0.5 }}>
                    This page wandered off
                </Typography>
                <Typography sx={{ mt: 1.5, mb: 3, color: "var(--muted)", lineHeight: 1.6 }}>
                    It doesn&apos;t exist, or it isn&apos;t ready yet. Some projects are still coming soon.
                </Typography>
                <Box sx={{ display: "flex", gap: 1, justifyContent: "center", flexWrap: "wrap" }}>
                    <Button
                        href="/"
                        variant="contained"
                        sx={{ bgcolor: "#0099D8", textTransform: "none", fontWeight: "bold", "&:hover": { bgcolor: "#007fb4" } }}
                    >
                        Back to home
                    </Button>
                    <Button href="/#projects" sx={{ color: "#0099D8", textTransform: "none", fontWeight: "bold" }}>
                        See projects
                    </Button>
                </Box>
            </Container>

            <Footer from="transparent" />
        </Box>
    );
}
