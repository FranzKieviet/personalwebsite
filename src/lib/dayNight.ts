"use client";

import { useEffect, useSyncExternalStore } from "react";
import { DAY_START_HOUR, NIGHT_START_HOUR, OVERRIDE_KEY } from "./dayNightConfig";

/*
 * Site-wide day/night mode, stored as <html data-theme="day|night">.
 *
 * - By default it follows the visitor's local time: day 7:00 AM up to 6:00 PM.
 * - The navbar toggle overrides that for the rest of the visit (sessionStorage).
 * - DAY_NIGHT_INIT_SCRIPT (dayNightConfig.ts) runs in <head> before paint, so there's no flash.
 * - CSS colours live in globals.css (:root and :root[data-theme="night"]).
 */

export type Mode = "day" | "night";

export function modeForTime(date = new Date()): Mode {
    const h = date.getHours();
    return h >= DAY_START_HOUR && h < NIGHT_START_HOUR ? "day" : "night";
}

function readMode(): Mode {
    return document.documentElement.dataset.theme === "night" ? "night" : "day";
}

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
}

/** Current mode; null during server render / before hydration. */
export function useDayNight(): Mode | null {
    return useSyncExternalStore<Mode | null>(subscribe, readMode, () => null);
}

/** Switch mode and remember the choice for the rest of the visit. */
export function setMode(mode: Mode) {
    document.documentElement.dataset.theme = mode;
    try {
        sessionStorage.setItem(OVERRIDE_KEY, mode);
    } catch {
        // storage unavailable (private mode etc.): the switch still works for this page
    }
}

/** While there's no manual choice, flip automatically at 7 AM / 6 PM if the page is left open. */
export function useAutoDayNight() {
    useEffect(() => {
        const tick = () => {
            let override: string | null = null;
            try {
                override = sessionStorage.getItem(OVERRIDE_KEY);
            } catch {}
            if (override !== "day" && override !== "night") {
                document.documentElement.dataset.theme = modeForTime();
            }
        };
        tick();
        const id = setInterval(tick, 60_000);
        return () => clearInterval(id);
    }, []);
}
