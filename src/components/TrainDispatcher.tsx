"use client";

import {
    createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore,
    type ReactNode,
} from "react";
import { FIRST_TRIP, nextTrip, type Trip } from "@/lib/trains";

/*
 * Runs one train at a time across the page:
 *
 *   bottom  ─► (scene on screen?) ─► handoff ─► station ─► idle ─► next trip: bottom …
 *                       └── no ──────────────────────────► idle ┘
 *
 * bottom:  BartTrain crosses the bottom of the screen (~10.5s), then calls bottomDone().
 * handoff: short pause, as if travelling to the next stop.
 * station: AboutScene pulls the same train into its station, dwells, departs, then calls stationDone().
 * idle:    wait so a new train starts about every CYCLE_MS.
 */

export type Phase = "bottom" | "handoff" | "station" | "idle";

const CYCLE_MS = 40_000; // one train roughly every 40s
const MIN_IDLE_MS = 4_000; // always at least this much quiet between trains
const HANDOFF_MS = 1_500; // gap between leaving the screen edge and entering the scene

interface TrainState {
    trip: Trip;
    phase: Phase;
    reducedMotion: boolean;
    bottomDone: () => void;
    stationDone: () => void;
    setSceneVisible: (visible: boolean) => void;
}

const TrainContext = createContext<TrainState | null>(null);

/** Returns null when rendered outside <TrainDispatcher>, so components can degrade gracefully. */
export function useTrains() {
    return useContext(TrainContext);
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
    const mq = window.matchMedia(REDUCED_QUERY);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
}

export default function TrainDispatcher({ children }: { children: ReactNode }) {
    const [trip, setTrip] = useState<Trip>(FIRST_TRIP);
    const [phase, setPhase] = useState<Phase>("bottom");
    const sceneVisible = useRef(false);
    const cycleStart = useRef(0);

    const reducedMotion = useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );

    useEffect(() => {
        cycleStart.current = performance.now();
    }, []);

    const bottomDone = useCallback(() => {
        setPhase(sceneVisible.current ? "handoff" : "idle");
    }, []);

    const stationDone = useCallback(() => setPhase("idle"), []);

    const setSceneVisible = useCallback((visible: boolean) => {
        sceneVisible.current = visible;
    }, []);

    useEffect(() => {
        if (phase === "handoff") {
            const t = setTimeout(() => setPhase("station"), HANDOFF_MS);
            return () => clearTimeout(t);
        }
        if (phase === "idle") {
            const elapsed = performance.now() - cycleStart.current;
            const wait = Math.max(MIN_IDLE_MS, CYCLE_MS - elapsed);
            const t = setTimeout(() => {
                cycleStart.current = performance.now();
                setTrip(nextTrip);
                setPhase("bottom");
            }, wait);
            return () => clearTimeout(t);
        }
    }, [phase]);

    const value = useMemo(
        () => ({ trip, phase, reducedMotion, bottomDone, stationDone, setSceneVisible }),
        [trip, phase, reducedMotion, bottomDone, stationDone, setSceneVisible],
    );

    return <TrainContext.Provider value={value}>{children}</TrainContext.Provider>;
}
