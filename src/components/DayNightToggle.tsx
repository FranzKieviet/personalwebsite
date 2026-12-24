"use client";

import { IconButton } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { setMode, useAutoDayNight, useDayNight } from "@/lib/dayNight";

// Sun in day mode, moon in night mode; click to switch the whole site.
export default function DayNightToggle() {
    useAutoDayNight();
    const mode = useDayNight();
    const next = mode === "night" ? "day" : "night";

    return (
        <IconButton
            onClick={() => setMode(next)}
            aria-label={`Switch to ${next} mode`}
            title={`Switch to ${next} mode`}
            size="small"
            sx={{
                mr: 1,
                color: "var(--nav-text)",
                transition: "color 0.3s ease, transform 0.4s ease",
                "&:hover": { color: "#0099D8", backgroundColor: "transparent", transform: "rotate(20deg)" },
                // Until the mode is known (first paint), keep the space but don't show a possibly-wrong icon
                visibility: mode === null ? "hidden" : "visible",
            }}
        >
            {mode === "night" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
    );
}
