/* eslint-disable @next/next/no-img-element -- decorative SVGs; next/image adds nothing here */
import { useEffect, useRef, useState } from "react";
import styles from "./AboutScene.module.css";
import { useTrains } from "./TrainDispatcher";

const ASSETS = "/about-me-scene";

// Daytime is 7:00 AM up to (not including) 6:00 PM in the visitor's local time.
const DAY_START_HOUR = 7;
const NIGHT_START_HOUR = 18;

function isDaytime(date = new Date()) {
    const h = date.getHours();
    return h >= DAY_START_HOUR && h < NIGHT_START_HOUR;
}

// fill: stretch to the height of the parent (e.g. a grid row) instead of using the scene's own height.
export default function AboutScene({ fill = false }: { fill?: boolean }) {
    // null until mounted: the server can't know the visitor's local time, so we wait for the browser.
    const [day, setDay] = useState<boolean | null>(null);
    const trains = useTrains();
    const setSceneVisible = trains?.setSceneVisible;
    const figureRef = useRef<HTMLElement>(null);

    // Tell the dispatcher whether the scene is on screen, so the train only stops here when someone can see it.
    useEffect(() => {
        const el = figureRef.current;
        if (!el || !setSceneVisible) return;
        const io = new IntersectionObserver(([entry]) => setSceneVisible(entry.isIntersecting), { threshold: 0.6 });
        io.observe(el);
        return () => {
            io.disconnect();
            setSceneVisible(false);
        };
    }, [setSceneVisible]);

    useEffect(() => {
        const update = () => setDay(isDaytime());
        update();
        // Re-check every minute so the scene flips if someone has the page open at 7 AM / 6 PM.
        const id = setInterval(update, 60_000);
        return () => clearInterval(id);
    }, []);

    const classes = [
        styles.bay,
        fill ? styles.fill : "",
        day === false ? styles.dark : "",
        day === null ? styles.pending : "",
    ].join(" ");

    return (
        <figure ref={figureRef} className={classes}>
            <div className={styles.scene}>
                <svg className={styles.hills} viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 110L90 70L190 96L310 40L430 92L560 58L690 84L820 22L930 64L1000 44V200H0Z" style={{ fill: "var(--hill1)" }} />
                    <path d="M0 150L130 116L270 146L420 122L600 150L760 96L890 118L1000 88V200H0Z" style={{ fill: "var(--hill2)" }} />
                </svg>
                <svg className={styles.ground} viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 5H1000V100H0Z" style={{ fill: "var(--water)" }} />
                    <path d="M660 100L715 8L770 0H1000V100Z" style={{ fill: "var(--land)" }} />
                </svg>
                <img className={styles.bridge} src={`${ASSETS}/golden-gate-bridge.svg`} alt="Golden Gate Bridge" />
                <svg className={styles.fog} viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
                    <g style={{ fill: "var(--fog)" }}>
                        <rect x="-40" y="34" width="330" height="13" rx="6.5" />
                        <rect x="60" y="46" width="420" height="12" rx="6" />
                        <rect x="390" y="30" width="250" height="12" rx="6" />
                        <rect x="520" y="44" width="230" height="11" rx="5.5" />
                    </g>
                </svg>
                <img className={styles.tower} src={`${ASSETS}/berkeley-campanile.svg`} alt="Berkeley Campanile" />
                <div className={styles.bed} />
                {/* The same train that just crossed the bottom of the screen pulls into the station */}
                {trains && trains.reducedMotion && (
                    <img className={`${styles.train} ${styles.parked}`} src={trains.trip.href} alt="" />
                )}
                {trains && !trains.reducedMotion && trains.phase === "station" && (
                    <img
                        key={trains.trip.id}
                        className={`${styles.train} ${trains.trip.direction === "right" ? styles.stationRight : styles.stationLeft}`}
                        src={trains.trip.href}
                        alt=""
                        onAnimationEnd={trains.stationDone}
                    />
                )}
                <div className={styles.platform} />
                <img className={styles.cat} src={`${ASSETS}/ragdoll-cat.svg`} alt="My Ragdoll cat" />
            </div>
        </figure>
    );
}
