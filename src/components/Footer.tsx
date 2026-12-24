import { Box, Typography } from "@mui/material";
import SectionDivider from "./SectionDivider";

// Page footer: the city skyline rises out of the section above, then the credit line.
// `from` is the colour of the section directly above the footer.
export default function Footer({ from }: { from: string }) {
    return (
        <Box component="footer">
            <SectionDivider scene="city" from={from} to="var(--footer-bg)" />
            <Box
                sx={{
                    bgcolor: "var(--footer-bg)",
                    color: "var(--footer-text)",
                    textAlign: "center",
                    pt: 1,
                    // Room for the train track pinned to the bottom of the screen
                    pb: "56px",
                }}
            >
                <Typography sx={{ fontSize: "0.95rem" }}>
                    Website made by Franz Kieviet &copy;{" "}
                    {/* Server and browser could disagree only right at New Year */}
                    <span suppressHydrationWarning>{new Date().getFullYear()}</span>
                </Typography>
            </Box>
        </Box>
    );
}
