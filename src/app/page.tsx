"use client";

import { Container, Box } from "@mui/material";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import BartTrain from "@/components/BartTrain";
import Projects from "@/components/Projects";
import TrainDispatcher from "@/components/TrainDispatcher";
import SectionDivider from "@/components/SectionDivider";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // One train at a time: crosses the bottom of the screen, then pulls into the About scene
    <TrainDispatcher>
    <Box
      sx={{
        minHeight: "100vh",
        background: "var(--page-bg)",
        color: "var(--text)",
      }}
    >
      <Navbar />

      <Container maxWidth="md" sx={{ mt: 10, mb: 2, textAlign: "center" }}>
        <Hero />
      </Container>

      {/* Landscape dividers: the sky matches the section above, the front hill the section below */}
      <SectionDivider scene="hills" from="transparent" to="var(--section-about)" />

      <About />

      <SectionDivider scene="redwoods" from="var(--section-about)" to="var(--section-experience)" />

      <Experience />

      <SectionDivider scene="coast" from="var(--section-experience)" to="var(--section-projects)" />

      <Projects />

      <Footer from="var(--section-projects)" />

      {/* Fixed to the bottom of the screen (see BartTrain.module.css) */}
      <BartTrain />
    </Box>
    </TrainDispatcher>
  );
}