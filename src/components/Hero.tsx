import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArticleIcon from '@mui/icons-material/Article';
import { RESUME_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/links";

import { Container, Stack, Button, Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const buttonHoverStyle = {
  color: "var(--icon)",
  transition: "all 0.3s ease",
  "&:hover": {
    color: "#0099D8",
    backgroundColor: "transparent",
  },
};

// Cycled in order. Each starts with a consonant sound so "I am a ___" reads correctly.
const WORDS = [
    "full-stack software engineer",
    "backend & cloud engineer",
    "computer vision enthusiast",
    "product-minded builder",
    "UC Berkeley EECS grad",
    "Python developer",
    "public transportation enthusiast",
]

export default function Hero() {

    //We create a set of variables, and then the setter method, and then we initialize the const
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const [word, setWord] = useState(WORDS[0]);

    useEffect(() => {
    //If we are deleting, we want to type faster, otherwise we want to type slower:
    const speed = deleting ? 80 : 150;
    
    const timer = setTimeout(() => {
        if (!deleting) {
            setText(word.substring(0, index + 1));
            setIndex(index + 1);
            
            //Reached the end of the word, pause here:
            if (index + 1 === word.length) {
                setTimeout(() => setDeleting(true), 1000);
            }
        } 
        else {
            setText(word.substring(0, index - 1));
            setIndex(index - 1);

            //Completely deleted, start typing again:
            if (index - 1 === 0) {
                setTimeout(() => setDeleting(false), 250);
                //Move on to the next word in the list (wraps around):
                const newWord = WORDS[(WORDS.indexOf(word) + 1) % WORDS.length];
                setWord(newWord);
            }
        }
    }, speed);

    return () => clearTimeout(timer);
    }, [index, deleting]);


    return (
        <Container maxWidth="md" sx={{ py: 2 }}>
            {/* Headshot beside the greeting; stacks above it on small screens */}
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 2, sm: 4 }}
                sx={{ alignItems: "center" }}
            >
                <Box
                    component="img"
                    src="/headshot.jpg"
                    alt="Franz Kieviet"
                    sx={{
                        width: { xs: 190, sm: 240 },
                        height: { xs: 190, sm: 240 },
                        borderRadius: "50%",
                        objectFit: "cover",
                        flexShrink: 0,
                    }}
                />

                <Box>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{ fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}
                    >
                        Franz Kieviet
                    </Typography>

                    {/* Thin stripe in BART line colors: a quiet nod to the site's theme. */}
                    <Box
                        aria-hidden
                        sx={{
                            display: "flex",
                            width: 140,
                            height: 6,
                            mx: "auto",
                            mt: 1.5,
                            mb: 1.5,
                            borderRadius: 3,
                            overflow: "hidden",
                        }}
                    >
                        {["#FFE600", "#ED1C24", "#0099D8", "#FAA61A", "#4DB848"].map((c) => (
                            <Box key={c} sx={{ flex: 1, backgroundColor: c }} />
                        ))}
                    </Box>

                    <Typography variant="h5">
                        I am a
                        <span className="blueText"> {text}</span>
                        <span className="cursor" style={{ color: "var(--website-blue-dark)" }}>|</span>
                    </Typography>

                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Software Engineer II at Pacific Life · UC Berkeley EECS
                    </Typography>

                    {/* Button group, centered under the text column */}
                    <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                        {/* Icon with a small label underneath, so each link is clear at a glance */}
                        <Stack direction="row" spacing={2}>
                            {[
                                { label: "Resume", href: RESUME_URL, icon: <ArticleIcon fontSize="large" /> },
                                { label: "GitHub", href: GITHUB_URL, icon: <GitHubIcon fontSize="large" /> },
                                { label: "LinkedIn", href: LINKEDIN_URL, icon: <LinkedInIcon fontSize="large" /> },
                            ].map((link) => (
                                <Button
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={{ ...buttonHoverStyle, flexDirection: "column", gap: 0.25, minWidth: 72, px: 1, textTransform: "none" }}
                                >
                                    {link.icon}
                                    <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 600, lineHeight: 1.2 }}>
                                        {link.label}
                                    </Box>
                                </Button>
                            ))}
                        </Stack>
                    </Box>
                </Box>
            </Stack>

        </Container>


    );
}