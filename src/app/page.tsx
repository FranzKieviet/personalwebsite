"use client";

import { Container, Box } from "@mui/material";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import BartTrain from "@/components/BartTrain";
import Projects from "@/components/Projects";
import TrainDispatcher from "@/components/TrainDispatcher";

export default function Home() {
  return (
    // One train at a time: crosses the bottom of the screen, then pulls into the About scene
    <TrainDispatcher>
    <Box
      sx={{
        minHeight: "100vh",
        background: "var(--page-bg)",
        color: "var(--text)",
        // Room at the bottom so the fixed train track never covers the end of the page
        pb: "44px",
      }}
    >
      <Navbar />

      {/* mb keeps the gap the train track used to take up between the intro and About */}
      <Container maxWidth="md" sx={{ mt: 10, mb: 7.5, textAlign: "center" }}>
        <Hero />
      </Container>

      <About />

      <Experience />

      <Projects />

      {/* Fixed to the bottom of the screen (see BartTrain.module.css) */}
      <BartTrain />
    </Box>
    </TrainDispatcher>
  );
}